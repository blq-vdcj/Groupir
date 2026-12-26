(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { hasExternalMutations, syncTheme, log } = root.dom;
  const sel = root.selectors;
  const {
    POLICY_LABELS,
    TrashStore,
    TrashPurgeRunner,
    TrashModal,
    TrashSidebarEntry,
    trashActionMethods,
  } = root.trash;

  class TrashFeature {
    constructor() {
      this.settings = { ...root.settings.DEFAULTS };
      this.store = new TrashStore();
      this.purgeRunner = new TrashPurgeRunner(this);
      this.modal = new TrashModal(this);
      this.sidebarEntry = new TrashSidebarEntry(this);

      this.mounted = false;
      this.syncTimer = null;
      this.observer = null;

      this._onMutations = this._onMutations.bind(this);
    }

    get isPurging() {
      return this.purgeRunner.isPurging;
    }

    get abortPurge() {
      return this.purgeRunner.abortPurge;
    }

    set abortPurge(val) {
      this.purgeRunner.abortPurge = Boolean(val);
    }

    get purgeProgress() {
      return this.purgeRunner.progress;
    }

    isEnabled() {
      return Boolean(this.settings.enableTrash);
    }

    getPolicy() {
      return this.settings.trashAutoPurge || '1h';
    }

    getPolicyLabel(policy = this.getPolicy()) {
      return POLICY_LABELS[policy] || '1 hour';
    }

    getTotalCount() {
      return this.store.getTotalCount();
    }

    getStateSnapshot() {
      const st = this.store.state;
      return {
        trashEnabled: this.isEnabled(),
        trashAutoPurge: this.getPolicy(),
        trashCount: st.folders.length + st.conversations.length,
        trashFolderCount: st.folders.length,
        trashConversationCount: st.conversations.length,
        isPurgingTrash: this.isPurging,
      };
    }

    openModal() {
      this.modal.open();
    }

    closeModal() {
      this.modal.close();
    }

    purgeItems(opts) {
      return this.purgeRunner.purgeItems(opts);
    }

    checkAutoPurge() {
      return this.purgeRunner.checkAutoPurge();
    }

    renderSidebarEntry() {
      this.sidebarEntry.render();
    }

    async init(initialSettings) {
      if (this.mounted) return;
      this.mounted = true;
      this.settings = { ...this.settings, ...initialSettings };

      await this.store.load();
      this.store.listenToChanges(() => {
        this.scheduleSync();
        if (this.modal.isOpen()) this.modal.render();
      });

      this.observer = new MutationObserver(this._onMutations);
      if (document.body) {
        this.observer.observe(document.body, { childList: true, subtree: true });
      }

      this.sidebarEntry.initDragListeners();
      this.syncUI();
      this.purgeRunner.startAutoScheduler();
      log('debug', 'TrashFeature initialized');
    }

    updateSettings(nextSettings) {
      const prevPolicy = this.settings.trashAutoPurge;
      const wasEnabled = this.isEnabled();
      this.settings = { ...this.settings, ...nextSettings };
      const nowEnabled = this.isEnabled();

      if (wasEnabled && !nowEnabled) {
        this.closeModal();
        this.sidebarEntry.teardown();
      } else {
        this.syncUI();
      }

      if (this.modal.isOpen()) this.modal.render();
      if (nowEnabled && prevPolicy !== this.settings.trashAutoPurge) {
        this.checkAutoPurge();
      }

      root.features?.bulkDelete?.scheduleSync?.();
    }

    _onMutations(mutations) {
      if (root.isBulkOperationActive) return;
      if (!this.isEnabled() && this.getTotalCount() === 0) return;
      if (hasExternalMutations(mutations, sel.isOwnedByExtension, { ignoreMainChat: true })) {
        this.scheduleSync();
      }
    }

    scheduleSync() {
      if (this.syncTimer !== null) return;
      this.syncTimer = setTimeout(() => {
        this.syncTimer = null;
        this.syncUI();
      }, 130);
    }

    syncUI() {
      if (!sel.isGeminiAppPage()) return;
      syncTheme();

      const sidebar = sel.findSidebarRoot();
      if (!sidebar) return;

      if (!this.isEnabled()) {
        this.sidebarEntry.teardown();
        return;
      }

      sel.preserveSidebarScroll(sidebar, () => {
        this.sidebarEntry.syncTrashedRows(sidebar);

        const sidebarWidth = sidebar.getBoundingClientRect().width;
        if (sidebarWidth > 0 && sidebarWidth < 150) {
          if (this.sidebarEntry.rowWrapEl && this.sidebarEntry.rowWrapEl.isConnected) {
            this.sidebarEntry.rowWrapEl.remove();
          }
          return;
        }

        if (this.sidebarEntry.ensureMounted(sidebar)) {
          this.sidebarEntry.render();
        }
      });
    }
  }

  Object.assign(TrashFeature.prototype, trashActionMethods);

  root.features = root.features || {};
  root.features.trash = new TrashFeature();
})();
