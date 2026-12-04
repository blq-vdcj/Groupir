(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { sleep, waitFor, showToast } = root.dom;
  const sel = root.selectors;

  async function loadMoreRecentConversations(ctrl) {
    if (ctrl.isLoadingMore || ctrl.isDeleting) return;
    const sidebar = sel.findSidebarRoot();
    if (!sidebar) return;

    ctrl.isLoadingMore = true;
    ctrl.toolbar.render();

    const beforeCount = ctrl.getAllConversations().length;
    try {
      const loadBtn = sel.findLoadMoreButton(sidebar);
      if (loadBtn) loadBtn.click();

      const scroller = sel.findScrollableHistoryContainer(sidebar);
      if (scroller) {
        scroller.scrollTop = scroller.scrollHeight;
        scroller.dispatchEvent(new Event('scroll', { bubbles: true }));
      }

      const loaded = await waitFor(() => ctrl.getAllConversations().length > beforeCount, {
        timeoutMs: 2500,
        intervalMs: 120,
      });

      await sleep(150);
      const added = Math.max(0, ctrl.getAllConversations().length - beforeCount);
      if (loaded && added > 0) {
        showToast(`Loaded ${added} more conversation${added > 1 ? 's' : ''}.`, 'success');
      } else {
        showToast('No additional conversations loaded (end of list or already all visible).', 'info');
      }
    } finally {
      ctrl.isLoadingMore = false;
      ctrl.syncUI();
    }
  }

  root.bulkDelete = Object.assign(root.bulkDelete || {}, { loadMoreRecentConversations });
})();
