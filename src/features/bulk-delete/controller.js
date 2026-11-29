(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { sleep, waitFor, syncTheme, showToast, log } = root.dom;
  const sel = root.selectors;
  const {
    BulkDeleteRowSelection,
    BulkDeleteToolbar,
    buildConfirmDeleteModal,
    executeTrashSoftDelete,
    executePermanentDelete,
  } = root.bulkDelete;

  class BulkDeleteFeature {
    constructor() {
      this.settings = { ...root.settings.DEFAULTS };
      this.selection = new BulkDeleteRowSelection(this);
      this.toolbar = new BulkDeleteToolbar(this);

      this.selectionMode = false;
      this.isDeleting = false;
      this.abortRequested = false;
      this.isLoadingMore = false;

      this.modalEl = null;
      this.syncTimer = null;
      this.observer = null;
      this.resizeObserver = null;
      this.observedSidebar = null;
      this.mounted = false;

      this.progressState = { completed: 0, total: 0, succeeded: 0, failed: 0 };

      this._onDocumentClickCapture = this._onDocumentClickCapture.bind(this);
      this._onDocumentMouseDownCapture = this._onDocumentMouseDownCapture.bind(this);
      this._onDocumentDragStartCapture = this._onDocumentDragStartCapture.bind(this);
      this._onKeyDown = this._onKeyDown.bind(this);
      this._onMutations = this._onMutations.bind(this);
    }

    get selectedIds() {
      return this.selection.selectedIds;
    }

    init(initialSettings) {
      if (this.mounted) return;
      this.mounted = true;
      this.settings = { ...this.settings, ...initialSettings };

      document.addEventListener('click', this._onDocumentClickCapture, true);
      document.addEventListener('mousedown', this._onDocumentMouseDownCapture, true);
      document.addEventListener('dragstart', this._onDocumentDragStartCapture, true);
      document.addEventListener('keydown', this._onKeyDown, true);

      this.observer = new MutationObserver(this._onMutations);
      if (document.body) {
        this.observer.observe(document.body, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['class', 'data-theme'],
        });
      }

      syncTheme();
      this.syncUI();
      log('debug', 'BulkDeleteFeature initialized');
    }

    updateSettings(nextSettings) {
      const prevExcludePinned = this.settings.excludePinned;
      this.settings = { ...this.settings, ...nextSettings };
      if (!prevExcludePinned && this.settings.excludePinned) {
        this.selection.prunePinned();
      }
      this.syncUI();
    }

    getStateSnapshot() {
      const eligible = this.getEligibleConversations();
      return {
        selectionMode: this.selectionMode,
        isDeleting: this.isDeleting,
        selectedCount: eligible.filter((c) => this.selectedIds.has(c.id)).length,
        eligibleCount: eligible.length,
        diagnostics: sel.getDiagnostics(),
      };
    }

    _onMutations(mutations) {
      let relevant = false;
      for (const m of mutations) {
        if (sel.isOwnedByExtension(m.target)) continue;
        if (m.type === 'attributes') {
          if (m.target === document.body || m.target === document.documentElement) {
            relevant = true;
            break;
          }
          continue;
        }
        if (m.type === 'childList') {
          const touched = [...m.addedNodes, ...m.removedNodes];
          if (touched.length > 0 && touched.every((n) => n instanceof Element && sel.isOwnedByExtension(n))) {
            continue;
          }
        }
        relevant = true;
        break;
      }
      if (relevant) this.scheduleSync();
    }

    scheduleSync() {
      if (this.syncTimer !== null) return;
      this.syncTimer = setTimeout(() => {
        this.syncTimer = null;
        syncTheme();
        this.syncUI();
      }, 120);
    }

    getAllConversations() {
      return sel.getConversations({ excludePinned: false });
    }

    getEligibleConversations() {
      return sel.getConversations({ excludePinned: this.settings.excludePinned });
    }

    renderToolbarContent() {
      this.toolbar.render();
    }

    selectAll() {
      this.selection.selectAll();
    }

    selectNone() {
      this.selection.selectNone();
    }

    invertSelection() {
      this.selection.invertSelection();
    }

    toggleConversation(convId, shiftKey = false) {
      this.selection.toggleConversation(convId, shiftKey);
    }

    toggleSelectionMode(forceState) {
      if (this.isDeleting) {
        showToast('Deletion in progress — click "Stop" first.', 'info');
        return this.selectionMode;
      }
      const next = typeof forceState === 'boolean' ? forceState : !this.selectionMode;
      if (next === this.selectionMode) return this.selectionMode;

      this.selectionMode = next;
      if (!next) {
        this.closeConfirmModal();
        this.selection.reset();
        this.toolbar.removeToolbar();
        root.features?.folders?.clearFolderSelection?.();
      }

      document.documentElement.classList.toggle('rgi-selection-active', this.selectionMode);
      this.syncUI();
      root.features?.folders?.syncUI?.();

      if (this.selectionMode) {
        const eligible = this.getEligibleConversations();
        const folderCount = root.features?.folders?.isEnabled()
          ? root.features.folders.getFolders().length
          : 0;
        if (eligible.length === 0 && folderCount === 0) {
          showToast(
            'No conversations or folders detected. Open the Gemini sidebar if it is collapsed.',
            'info'
          );
        }
      }

      return this.selectionMode;
    }

    syncUI() {
      if (!sel.isGeminiAppPage()) return;
      const sidebar = sel.findSidebarRoot();
      if (!sidebar) return;

      if (typeof ResizeObserver !== 'undefined' && this.observedSidebar !== sidebar) {
        if (this.resizeObserver) this.resizeObserver.disconnect();
        this.observedSidebar = sidebar;
        this.resizeObserver = new ResizeObserver(() => this.scheduleSync());
        this.resizeObserver.observe(sidebar);
      }

      const sidebarWidth = sidebar.getBoundingClientRect().width;
      if (sidebarWidth > 0 && sidebarWidth < 150) {
        this.toolbar.removeSidebarTrigger();
        this.toolbar.removeToolbar();
        return;
      }

      this.toolbar.ensureSidebarTrigger(sidebar);

      if (this.selectionMode) {
        this.toolbar.ensureToolbar(sidebar);
        this.selection.syncCheckboxes(sidebar);
        this.toolbar.render();
      } else {
        this.toolbar.removeToolbar();
        this.selection.cleanupRowDecorations();
      }
    }

    // ---- Input Capture & Shortcuts ----

    _onDocumentMouseDownCapture(event) {
      if (!event.isTrusted || !this.selectionMode || this.isDeleting || event.button !== 0) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (
        target.closest(
          '.rgi-toolbar, .rgi-trigger-btn, .rgi-modal-backdrop, .rgi-toast, .rgi-folders-section, .rgi-trash-section, .rgi-pending-pill'
        )
      ) {
        return;
      }
      if (event.shiftKey && target.closest('.rgi-row-selectable[data-rgi-conv-id]')) {
        event.preventDefault();
      }
    }

    _onDocumentDragStartCapture(event) {
      if (!event.isTrusted || !this.selectionMode || this.isDeleting) return;
      const target = event.target;
      if (target instanceof Element && target.closest('.rgi-row-selectable[data-rgi-conv-id]')) {
        event.preventDefault();
      }
    }

    _onDocumentClickCapture(event) {
      if (!this.selectionMode) return;
      if (this.isDeleting && !event.isTrusted) return;
      if (!event.isTrusted) return;

      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('.rgi-toolbar, .rgi-trigger-btn, .rgi-modal-backdrop, .rgi-toast')) return;

      const row = target.closest('.rgi-row-selectable[data-rgi-conv-id]');
      if (!row) return;

      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();

      if (!this.isDeleting && row.dataset.rgiConvId) {
        this.toggleConversation(row.dataset.rgiConvId, Boolean(event.shiftKey));
      }
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (event.key === 'Escape') {
        if (this.modalEl && this.modalEl.isConnected) {
          event.preventDefault();
          this.closeConfirmModal();
          return;
        }
        if (this.selectionMode && !this.isDeleting) {
          event.preventDefault();
          this.toggleSelectionMode(false);
          return;
        }
      }

      if (event.altKey && event.shiftKey && !event.ctrlKey && !event.metaKey && event.key.toLowerCase() === 's') {
        const active = document.activeElement;
        const isTyping =
          active &&
          (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable);
        if (!isTyping && sel.isGeminiAppPage()) {
          event.preventDefault();
          this.toggleSelectionMode();
        }
      }
    }

    async loadMoreRecent() {
      if (this.isLoadingMore || this.isDeleting) return;
      const sidebar = sel.findSidebarRoot();
      if (!sidebar) return;

      this.isLoadingMore = true;
      this.toolbar.render();

      const beforeCount = this.getAllConversations().length;
      try {
        const loadBtn = sel.findLoadMoreButton(sidebar);
        if (loadBtn) loadBtn.click();

        const scroller = sel.findScrollableHistoryContainer(sidebar);
        if (scroller) {
          scroller.scrollTop = scroller.scrollHeight;
          scroller.dispatchEvent(new Event('scroll', { bubbles: true }));
        }

        const loaded = await waitFor(() => this.getAllConversations().length > beforeCount, {
          timeoutMs: 2500,
          intervalMs: 120,
        });

        await sleep(150);
        const added = Math.max(0, this.getAllConversations().length - beforeCount);
        if (loaded && added > 0) {
          showToast(`Loaded ${added} more conversation${added > 1 ? 's' : ''}.`, 'success');
        } else {
          showToast('No additional conversations loaded (end of list or already all visible).', 'info');
        }
      } finally {
        this.isLoadingMore = false;
        this.syncUI();
      }
    }

    // ---- Confirm Modal & Execution ----

    openConfirmModal() {
      if (this.isDeleting) return;
      const foldersApi = root.features?.folders;
      const targetConvs = this.getEligibleConversations().filter((c) => this.selectedIds.has(c.id));
      const targetFolders = foldersApi?.isEnabled() ? foldersApi.getSelectedFolders() : [];
      if (targetConvs.length === 0 && targetFolders.length === 0) return;

      this.closeConfirmModal();
      const { backdrop, focusInitial } = buildConfirmDeleteModal(this, { targetConvs, targetFolders });
      this.modalEl = backdrop;
      document.body.appendChild(backdrop);
      focusInitial();
    }

    closeConfirmModal() {
      if (this.modalEl && this.modalEl.isConnected) this.modalEl.remove();
      this.modalEl = null;
    }

    async startBulkDelete({ convs = [], folderIds = [], folderItemsToDelete = [] }) {
      if (this.isDeleting) return;
      if (root.features?.trash?.isEnabled()) {
        await executeTrashSoftDelete(this, { convs, folderIds, folderItemsToDelete });
      } else {
        await executePermanentDelete(this, { convs, folderIds, folderItemsToDelete });
      }
    }
  }

  root.features = root.features || {};
  root.features.bulkDelete = new BulkDeleteFeature();
})();
