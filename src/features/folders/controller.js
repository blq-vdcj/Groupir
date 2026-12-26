(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { hasExternalMutations, syncTheme, log } = root.dom;
  const sel = root.selectors;
  const {
    FoldersStore,
    buildFolderBadge,
    FolderNewChatManager,
    FoldersTreeView,
    buildFolderEditorModal,
    buildMoveModal,
    openFiledConversation,
    folderSelectionMethods,
    folderActionMethods,
  } = root.folders;

  class FoldersFeature {
    constructor() {
      this.settings = { ...root.settings.DEFAULTS };
      this.store = new FoldersStore();
      this.newChat = new FolderNewChatManager(this);
      this.treeView = new FoldersTreeView(this);

      this.mounted = false;
      this.modalEl = null;
      this.selectedFolderIds = new Set();

      this.syncTimer = null;
      this.observer = null;
      this.resizeObserver = null;
      this.observedSidebar = null;

      this._onMutations = this._onMutations.bind(this);
      this._onKeyDown = this._onKeyDown.bind(this);
    }

    isEnabled() {
      return Boolean(this.settings.enableFolders);
    }

    getFolders() {
      return this.store.state.folders.slice();
    }

    getFolderById(folderId) {
      return this.store.getFolderById(folderId);
    }

    getFolderPathLabel(folderId) {
      return this.store.getFolderPathLabel(folderId);
    }

    buildFolderBadge(folder, depth = 0, size = 'sm') {
      return buildFolderBadge(folder, depth, size);
    }

    getFolderInfoForConversation(convId) {
      return this.store.getFolderInfoForConversation(convId);
    }

    getItemsInSelectedFolders(folderIds) {
      return this.store.getItemsInFolders(folderIds);
    }

    getStateSnapshot() {
      const st = this.store.state;
      return {
        foldersEnabled: this.isEnabled(),
        folderCount: st.folders.length,
        topFolderCount: st.folders.filter((f) => !f.parentId).length,
        filedCount: Object.keys(st.items).length,
      };
    }

    async init(initialSettings) {
      if (this.mounted) return;
      this.mounted = true;
      this.settings = { ...this.settings, ...initialSettings };

      await this.store.load();
      this.store.listenToChanges(() => this.scheduleSync());

      this.treeView.initDragListeners();
      document.addEventListener('keydown', this._onKeyDown, true);

      this.observer = new MutationObserver(this._onMutations);
      if (document.body) {
        this.observer.observe(document.body, { childList: true, subtree: true });
      }

      await this.newChat.init();
      syncTheme();
      this.syncUI();
      log('debug', 'FoldersFeature initialized');
    }

    updateSettings(nextSettings) {
      const wasEnabled = this.isEnabled();
      this.settings = { ...this.settings, ...nextSettings };
      const nowEnabled = this.isEnabled();

      if (wasEnabled && !nowEnabled) {
        this.clearFolderSelection();
        this.newChat.cancel();
        this.closeModal();
        this.teardownUI();
      } else {
        this.syncUI();
      }

      root.features?.bulkDelete?.scheduleSync?.();
    }

    _onMutations(mutations) {
      if (!this.isEnabled() || root.isBulkOperationActive) return;
      if (hasExternalMutations(mutations, sel.isOwnedByExtension, { ignoreMainChat: true })) {
        this.scheduleSync();
      }
    }

    scheduleSync() {
      if (this.syncTimer !== null) return;
      this.syncTimer = setTimeout(() => {
        this.syncTimer = null;
        syncTheme();
        this.syncUI();
      }, 130);
    }

    onRouteChange() {
      if (!this.isEnabled()) return;
      this.newChat.checkCapture();
      this.scheduleSync();
    }

    teardownUI() {
      if (this.resizeObserver) {
        this.resizeObserver.disconnect();
        this.resizeObserver = null;
        this.observedSidebar = null;
      }
      this.treeView.teardown();
      this.newChat.removePill();
    }

    renderSection() {
      if (this.treeView.sectionEl && this.treeView.sectionEl.isConnected) {
        this.treeView.render();
      }
    }

    syncUI() {
      if (!sel.isGeminiAppPage()) return;
      if (!this.isEnabled()) {
        this.teardownUI();
        return;
      }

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
        if (this.treeView.sectionEl && this.treeView.sectionEl.isConnected) {
          this.treeView.sectionEl.remove();
        }
        return;
      }

      sel.preserveSidebarScroll(sidebar, () => {
        this.treeView.syncRecentRows(sidebar);
        if (this.treeView.ensureMounted(sidebar)) {
          this.treeView.render();
        }
      });
      this.newChat.renderPill();
    }

    startNewChatInFolder(folderId) {
      return this.newChat.startInFolder(folderId);
    }

    openFiledConversation(item, event = null) {
      return openFiledConversation(this, item, event);
    }

    closeModal(silent = false) {
      const wasOpen = Boolean(this.modalEl && this.modalEl.isConnected);
      if (wasOpen) this.modalEl.remove();
      this.modalEl = null;
      if (wasOpen && !silent) this.renderSection();
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (event.key === 'Escape' && this.modalEl && this.modalEl.isConnected) {
        event.preventDefault();
        this.closeModal();
      }
    }

    openFolderEditorModal(folder = null, defaultParentId = null, onSaved = null) {
      this.closeModal(true);
      const { backdrop, focusInitial } = buildFolderEditorModal(this, {
        folder,
        defaultParentId,
        onSaved,
      });
      this.modalEl = backdrop;
      document.body.appendChild(backdrop);
      this.renderSection();
      focusInitial();
    }

    openMoveModal(conversations, onDone = null) {
      if (!Array.isArray(conversations) || conversations.length === 0) return;
      this.closeModal(true);
      const { backdrop, focusInitial } = buildMoveModal(this, conversations, onDone);
      this.modalEl = backdrop;
      document.body.appendChild(backdrop);
      this.renderSection();
      focusInitial();
    }
  }

  Object.assign(FoldersFeature.prototype, folderSelectionMethods, folderActionMethods);

  root.features = root.features || {};
  root.features.folders = new FoldersFeature();
})();
