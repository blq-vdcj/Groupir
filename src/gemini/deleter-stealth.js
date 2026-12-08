(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { sleep, waitFor, simulateHover, robustClick, log } = root.dom;
  const sel = root.selectors;

  let snackbarSuppressTimer = null;

  function enableStealthMode() {
    if (snackbarSuppressTimer) {
      clearTimeout(snackbarSuppressTimer);
      snackbarSuppressTimer = null;
    }
    root.isBulkOperationActive = true;
    document.documentElement.classList.add('rgi-stealth-deleting');
    document.documentElement.classList.add('rgi-suppress-gemini-snackbars');
  }

  function disableStealthMode() {
    root.isBulkOperationActive = false;
    document.documentElement.classList.remove('rgi-stealth-deleting');
    if (snackbarSuppressTimer) {
      clearTimeout(snackbarSuppressTimer);
    }
    snackbarSuppressTimer = setTimeout(() => {
      document.documentElement.classList.remove('rgi-suppress-gemini-snackbars');
      snackbarSuppressTimer = null;
    }, 3000);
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
    const byId = sel.findConversationById(target.id, {
      includeHiddenByFolders: true,
      includeTrashed: true,
    });
    if (byId) return byId;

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
      await sleep(50);

      let actionsBtn = sel.findActionsMenuButton(rowEl, linkEl);

      if (!actionsBtn) {
        simulateHover([rowEl, linkEl]);
        actionsBtn = await waitFor(
          () => {
            simulateHover([rowEl, linkEl]);
            return sel.findActionsMenuButton(rowEl, linkEl);
          },
          { timeoutMs: 240, intervalMs: 35, shouldAbort }
        );
      }

      if (!actionsBtn && !shouldAbort()) {
        didScroll = true;
        rowEl.scrollIntoView({ block: 'center', behavior: 'instant' });
        await sleep(40);
        simulateHover([rowEl, linkEl]);
        actionsBtn = await waitFor(
          () => {
            simulateHover([rowEl, linkEl]);
            return sel.findActionsMenuButton(rowEl, linkEl);
          },
          { timeoutMs: 1100, intervalMs: 45, shouldAbort }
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

      robustClick(actionsBtn);

      let deleteItem = await waitFor(() => sel.findDeleteMenuItem(), {
        timeoutMs: 900,
        intervalMs: 35,
        shouldAbort,
      });

      if (!deleteItem && !shouldAbort() && actionsBtn.isConnected) {
        log('debug', 'Retrying actions menu click for:', live.title);
        didScroll = true;
        rowEl.scrollIntoView({ block: 'center', behavior: 'instant' });
        await sleep(60);
        simulateHover([rowEl, linkEl, actionsBtn]);
        actionsBtn.focus?.({ preventScroll: true });
        actionsBtn.click();
        deleteItem = await waitFor(() => sel.findDeleteMenuItem(), {
          timeoutMs: 1600,
          intervalMs: 40,
          shouldAbort,
        });
      }

      if (shouldAbort()) {
        await dismissStrayOverlays();
        return { ok: false, cancelled: true, reason: 'Cancelled by user' };
      }

      if (!deleteItem) {
        const openCount = sel.getOpenOverlayMenus().length;
        await dismissStrayOverlays();
        return {
          ok: false,
          reason:
            openCount > 0
              ? '"Delete" option not found in open menu.'
              : 'Options menu ("…") did not open.',
        };
      }

      const dialogsBeforeClick = new Set(sel.getOpenGeminiDialogs());
      robustClick(deleteItem);

      const confirmOrGone = await waitFor(
        () => {
          const confirmBtn = sel.findConfirmDeleteButton({ ignoredDialogs: dialogsBeforeClick });
          if (confirmBtn) return { type: 'confirm', btn: confirmBtn };
          if (!rowEl.isConnected) return { type: 'gone' };
          return null;
        },
        { timeoutMs: 2500, intervalMs: 35, shouldAbort }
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

        const removed = await waitFor(
          () => {
            if (sel.getOpenGeminiDialogs().length > 0) return false;
            return !rowEl.isConnected;
          },
          { timeoutMs: 4000, intervalMs: 40, shouldAbort }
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

  root.deleterStealth = {
    enableStealthMode,
    disableStealthMode,
    dismissStrayOverlays,
    deleteSingleConversation,
  };
})();
