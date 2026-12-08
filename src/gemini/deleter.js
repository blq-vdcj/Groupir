(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { sleep, waitFor, isVisible } = root.dom;
  const sel = root.selectors;
  const {
    enableStealthMode,
    disableStealthMode,
    dismissStrayOverlays,
    deleteSingleConversation,
  } = root.deleterStealth;

  function findSidebarToggleButton() {
    const direct = document.querySelector(
      'button[data-test-id="side-nav-menu-button"], button[aria-label*="main menu" i], button[aria-label*="menu principal" i], button[aria-label*="toggle navigation" i]'
    );
    if (direct && !sel.isOwnedByExtension(direct) && isVisible(direct)) return direct;
    for (const btn of document.querySelectorAll('button')) {
      if (sel.isOwnedByExtension(btn) || !isVisible(btn)) continue;
      const icon = btn.querySelector('mat-icon, [fonticon], [data-mat-icon-name]');
      if (icon && sel.getMatIconName(icon) === 'menu') return btn;
    }
    return null;
  }

  async function ensureSidebarExpanded() {
    const isExpanded = () => {
      const sb = sel.findSidebarRoot();
      if (!sb) return false;
      const r = sb.getBoundingClientRect();
      return r.width >= 150 && r.right > 50;
    };
    if (isExpanded()) return { openedByUs: false, toggleBtn: null };

    const toggleBtn = findSidebarToggleButton();
    if (!toggleBtn) return { openedByUs: false, toggleBtn: null };
    toggleBtn.click();
    await waitFor(isExpanded, { timeoutMs: 900, intervalMs: 50 });
    await sleep(140);
    return { openedByUs: true, toggleBtn };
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

  async function deleteConversations(targets, options = {}) {
    const {
      delayMs = 450,
      onProgress = () => {},
      shouldAbort = () => false,
      isPaused = () => false,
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

    const sidebarGuard = await ensureSidebarExpanded();
    enableStealthMode();
    let activeElapsedMs = 0;

    try {
      for (let i = 0; i < total; i += 1) {
        while (isPaused() && !shouldAbort()) {
          await sleep(80);
        }
        if (shouldAbort()) {
          summary.cancelled = true;
          break;
        }

        const target = targets[i];
        const avgMs = i > 0 ? activeElapsedMs / i : 0;
        const etaBefore = i > 0 ? Math.round(avgMs * (total - i)) : null;

        onProgress({
          index: i,
          total,
          current: target,
          succeeded: summary.succeeded,
          failed: summary.failed,
          etaMs: etaBefore,
          status: 'deleting',
        });

        const itemStart = Date.now();
        const result = await deleteSingleConversation(target, { shouldAbort });
        activeElapsedMs += Date.now() - itemStart;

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

        const completed = i + 1;
        const remaining = total - completed;
        const avgWithDelay = activeElapsedMs / completed + (remaining > 0 ? delayMs : 0);
        const etaAfter = remaining > 0 ? Math.round(avgWithDelay * remaining) : 0;

        onProgress({
          index: completed,
          total,
          current: target,
          succeeded: summary.succeeded,
          failed: summary.failed,
          etaMs: etaAfter,
          status: result.ok ? 'deleted' : 'failed',
        });

        if (i < total - 1) {
          const keepGoing = await sleepAbortable(delayMs, shouldAbort);
          if (!keepGoing) {
            summary.cancelled = true;
            break;
          }
          await sleep(0);
        }
      }

      await dismissStrayOverlays();
      await sleep(120);
    } finally {
      disableStealthMode();
      if (sidebarGuard.openedByUs && sidebarGuard.toggleBtn?.isConnected) {
        try {
          sidebarGuard.toggleBtn.click();
        } catch {
          // Ignore restore failure
        }
      }
    }

    return summary;
  }

  root.deleter = {
    deleteSingleConversation,
    deleteConversations,
    dismissStrayOverlays,
  };
})();
