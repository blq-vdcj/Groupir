(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { sleep, waitFor, simulateHover, robustClick, log } = root.dom;
  const sel = root.selectors;

  let snackbarSuppressTimer = null;

  function enableStealthMode() {
    if (snackbarSuppressTimer) {
      clearTimeout(snackbarSuppressTimer);
      snackbarSuppressTimer = null;
    }
    document.documentElement.classList.add('rgi-stealth-deleting');
    document.documentElement.classList.add('rgi-suppress-gemini-snackbars');
  }

  function disableStealthMode() {
    document.documentElement.classList.remove('rgi-stealth-deleting');
    // Keep suppressing Gemini's trailing "Chat deleted" snackbars briefly after finishing
    if (snackbarSuppressTimer) {
      clearTimeout(snackbarSuppressTimer);
    }
    snackbarSuppressTimer = setTimeout(() => {
      document.documentElement.classList.remove('rgi-suppress-gemini-snackbars');
      snackbarSuppressTimer = null;
    }, 3000);
  }

  async function sleepAbortable(ms, shouldAbort) {
    const step = 50;
    let remaining = ms;
    while (remaining > 0) {
      if (shouldAbort && shouldAbort()) return false;
      await sleep(Math.min(step, remaining));
      remaining -= step;
    }
    return !(shouldAbort && shouldAbort());
  }

  async function dismissStrayOverlays() {
    const hasOverlay =
      sel.getOpenOverlayMenus().length > 0 || sel.getOpenGeminiDialogs().length > 0;
    if (!hasOverlay) return;

    document.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true })
    );
    document.dispatchEvent(
      new KeyboardEvent('keyup', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true })
    );

    const backdrop = document.querySelector(
      '.cdk-overlay-backdrop.cdk-overlay-backdrop-showing'
    );
    if (backdrop && !sel.isOwnedByExtension(backdrop)) {
      backdrop.click();
    }

    await waitFor(
      () => sel.getOpenOverlayMenus().length === 0 && sel.getOpenGeminiDialogs().length === 0,
      { timeoutMs: 1000, intervalMs: 50 }
    );
  }

  function resolveLiveConversation(target) {
    // 1. Prefer live lookup by stable ID (safe across Angular list re-renders and hidden states)
    const byId = sel.findConversationById(target.id, {
      includeHiddenByFolders: true,
      includeTrashed: true,
    });
    if (byId) return byId;

    // 2. Fallback to the original connected DOM node if its title still matches
    if (target.rowEl && target.rowEl.isConnected) {
      const all = sel.getConversations({
        excludePinned: false,
        includeHiddenByFolders: true,
        includeTrashed: true,
      });
      const matchingRow = all.find((c) => c.rowEl === target.rowEl);
      if (matchingRow && matchingRow.title === target.title) {
        return matchingRow;
      }
    }

    return null;
  }

  async function deleteSingleConversation(target, options = {}) {
    const { shouldAbort = () => false } = options;

    if (shouldAbort()) {
      return { ok: false, cancelled: true, reason: 'Cancelled by user' };
    }

    await dismissStrayOverlays();

    const live = resolveLiveConversation(target);
    if (!live) {
      return {
        ok: false,
        reason: 'Conversation not found in sidebar (already deleted or unloaded).',
      };
    }

    const { rowEl, linkEl } = live;
    const scroller = sel.findScrollableHistoryContainer();
    const savedScrollTop = scroller ? scroller.scrollTop : null;
    let didScroll = false;

    try {
      rowEl.classList.add('rgi-force-actions');

      // First try revealing the actions menu button without scrolling to avoid visual sidebar jumps
      simulateHover([rowEl, linkEl]);
      let actionsBtn = await waitFor(
        () => {
          simulateHover([rowEl, linkEl]);
          return sel.findActionsMenuButton(rowEl, linkEl);
        },
        { timeoutMs: 500, intervalMs: 70, shouldAbort }
      );

      // Only scroll into view as a fallback if the button is lazily mounted off-screen
      if (!actionsBtn && !shouldAbort()) {
        didScroll = true;
        rowEl.scrollIntoView({ block: 'center', behavior: 'instant' });
        await sleep(60);
        simulateHover([rowEl, linkEl]);
        actionsBtn = await waitFor(
          () => {
            simulateHover([rowEl, linkEl]);
            return sel.findActionsMenuButton(rowEl, linkEl);
          },
          { timeoutMs: 1400, intervalMs: 80, shouldAbort }
        );
      }

      if (shouldAbort()) {
        return { ok: false, cancelled: true, reason: 'Cancelled by user' };
      }

      if (!actionsBtn) {
        return {
          ok: false,
          reason: 'Options menu button ("…") not found for this conversation.',
        };
      }

      // Open the hidden context menu and locate the Delete option
      robustClick(actionsBtn);

      let deleteItem = await waitFor(() => sel.findDeleteMenuItem(), {
        timeoutMs: 1200,
        intervalMs: 50,
        shouldAbort,
      });

      // Retry once if the first click only focused the row or button
      if (!deleteItem && !shouldAbort() && actionsBtn.isConnected) {
        log('debug', 'Retrying actions menu click for:', live.title);
        simulateHover([rowEl, linkEl, actionsBtn]);
        robustClick(actionsBtn);
        deleteItem = await waitFor(() => sel.findDeleteMenuItem(), {
          timeoutMs: 2200,
          intervalMs: 50,
          shouldAbort,
        });
      }

      if (shouldAbort()) {
        await dismissStrayOverlays();
        return { ok: false, cancelled: true, reason: 'Cancelled by user' };
      }

      if (!deleteItem) {
        await dismissStrayOverlays();
        return {
          ok: false,
          reason: '"Delete" option not found in context menu.',
        };
      }

      const dialogsBeforeClick = new Set(sel.getOpenGeminiDialogs());
      robustClick(deleteItem);

      // Wait for either a newly opened delete confirmation dialog OR immediate deletion
      const confirmOrGone = await waitFor(
        () => {
          const confirmBtn = sel.findConfirmDeleteButton({ ignoredDialogs: dialogsBeforeClick });
          if (confirmBtn) return { type: 'confirm', btn: confirmBtn };
          if (
            !rowEl.isConnected &&
            !sel.findConversationById(live.id, { includeHiddenByFolders: true, includeTrashed: true })
          ) {
            return { type: 'gone' };
          }
          return null;
        },
        { timeoutMs: 3000, intervalMs: 50, shouldAbort }
      );

      if (shouldAbort()) {
        await dismissStrayOverlays();
        return { ok: false, cancelled: true, reason: 'Cancelled by user' };
      }

      if (!confirmOrGone) {
        await dismissStrayOverlays();
        return {
          ok: false,
          reason: 'Delete confirmation dialog not found.',
        };
      }

      if (confirmOrGone.type === 'confirm') {
        robustClick(confirmOrGone.btn);

        // Wait for dialog to close and conversation to disappear from the sidebar
        const removed = await waitFor(
          () => {
            const dialogsClosed = sel.getOpenGeminiDialogs().length === 0;
            const stillPresent = Boolean(
              sel.findConversationById(live.id, { includeHiddenByFolders: true, includeTrashed: true })
            );
            return dialogsClosed && !stillPresent;
          },
          { timeoutMs: 4500, intervalMs: 70, shouldAbort }
        );

        if (!removed && !shouldAbort()) {
          const stillThere = Boolean(
            sel.findConversationById(live.id, { includeHiddenByFolders: true, includeTrashed: true })
          );
          if (stillThere) {
            await dismissStrayOverlays();
            return {
              ok: false,
              reason: 'Conversation still present after confirmation.',
            };
          }
        }
      }

      return { ok: true };
    } catch (err) {
      log('error', 'Error deleting conversation:', err?.message || 'Unexpected error');
      log('debug', 'Failed conversation target:', live.id, err);
      await dismissStrayOverlays();
      return {
        ok: false,
        reason: err?.message || 'Unexpected error while deleting.',
      };
    } finally {
      if (rowEl && rowEl.isConnected) {
        rowEl.classList.remove('rgi-force-actions');
      }
      if (didScroll && scroller && savedScrollTop !== null && scroller.isConnected) {
        scroller.scrollTop = savedScrollTop;
      }
    }
  }

  async function deleteConversations(targets, options = {}) {
    const {
      delayMs = 450,
      onProgress = () => { },
      shouldAbort = () => false,
    } = options;

    const total = targets.length;
    const summary = {
      total,
      succeeded: 0,
      failed: 0,
      cancelled: false,
      deletedIds: [],
      errors: [],
    };

    enableStealthMode();

    try {
      for (let i = 0; i < total; i += 1) {
        if (shouldAbort()) {
          summary.cancelled = true;
          break;
        }

        const target = targets[i];
        onProgress({
          index: i,
          total,
          current: target,
          succeeded: summary.succeeded,
          failed: summary.failed,
          status: 'deleting',
        });

        const result = await deleteSingleConversation(target, { shouldAbort });

        if (result.cancelled) {
          summary.cancelled = true;
          break;
        }

        if (result.ok) {
          summary.succeeded += 1;
          summary.deletedIds.push(target.id);
        } else {
          summary.failed += 1;
          summary.errors.push({
            id: target.id,
            title: target.title,
            reason: result.reason || 'Unknown error',
          });
        }

        onProgress({
          index: i + 1,
          total,
          current: target,
          succeeded: summary.succeeded,
          failed: summary.failed,
          status: result.ok ? 'deleted' : 'failed',
        });

        if (i < total - 1) {
          const keepGoing = await sleepAbortable(delayMs, shouldAbort);
          if (!keepGoing) {
            summary.cancelled = true;
            break;
          }
        }
      }

      await dismissStrayOverlays();
      // Give any closing CDK overlay animation a brief moment before unhiding overlay container
      await sleep(180);
    } finally {
      disableStealthMode();
    }

    return summary;
  }

  root.deleter = {
    deleteSingleConversation,
    deleteConversations,
    dismissStrayOverlays,
  };
})();
