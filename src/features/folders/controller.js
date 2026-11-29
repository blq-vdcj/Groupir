(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { hasExternalMutations, syncTheme, showToast, log } = root.dom;
  const sel = root.selectors;
  const {
    FoldersStore,
    buildFolderBadge,
    FolderNewChatManager,
    FoldersTreeView,
    buildFolderEditorModal,
    buildMoveModal,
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

    getStateSnapshot() {
      const st = this.store.state;
      return {
        foldersEnabled: this.isEnabled(),
        folderCount: st.folders.length,
        topFolderCount: st.folders.filter((f) => !f.parentId).length,
        filedCount: Object.keys(st.items).length,
      };
    }

    // ---- Bulk Selection Helpers ----

    getSelectedFolderIds() {
      const existing = new Set(this.store.state.folders.map((f) => f.id));
      for (const id of Array.from(this.selectedFolderIds)) {
        if (!existing.has(id)) this.selectedFolderIds.delete(id);
      }
      return Array.from(this.selectedFolderIds);
    }

    getSelectedFolders() {
      const ids = new Set(this.getSelectedFolderIds());
      return this.store
        .getFlattenedTree()
        .filter(({ folder }) => ids.has(folder.id))
        .map(({ folder, depth }) => ({ folder, depth }));
    }

    toggleFolderSelection(folderId) {
      if (!this.store.getFolderById(folderId)) return;
      if (this.selectedFolderIds.has(folderId)) {
        this.selectedFolderIds.delete(folderId);
      } else {
        this.selectedFolderIds.add(folderId);
      }
      this.renderSection();
      root.features?.bulkDelete?.renderToolbarContent?.();
    }

    selectAllFolders() {
      for (const f of this.store.state.folders) {
        this.selectedFolderIds.add(f.id);
      }
      this.renderSection();
      root.features?.bulkDelete?.renderToolbarContent?.();
    }

    clearFolderSelection() {
      if (this.selectedFolderIds.size === 0) return;
      this.selectedFolderIds.clear();
      this.renderSection();
      root.features?.bulkDelete?.renderToolbarContent?.();
    }

    getFolderInfoForConversation(convId) {
      return this.store.getFolderInfoForConversation(convId);
    }

    getItemsInSelectedFolders(folderIds) {
      return this.store.getItemsInFolders(folderIds);
    }

    // ---- Lifecycle ----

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
      if (!this.isEnabled()) return;
      if (hasExternalMutations(mutations, sel.isOwnedByExtension)) {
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

      this.treeView.syncRecentRows(sidebar);
      if (this.treeView.ensureMounted(sidebar)) {
        this.treeView.render();
      }
      this.newChat.renderPill();
    }

    // ---- Folder & Conversation Workflows ----

    startNewChatInFolder(folderId) {
      return this.newChat.startInFolder(folderId);
    }

    openFiledConversation(item) {
      this.newChat.cancel();
      const live = sel.findConversationById(item.id, { includeHiddenByFolders: true });
      if (live && live.linkEl && live.linkEl.isConnected) {
        live.linkEl.click();
        return;
      }
      window.location.assign(sel.buildConversationUrl(item.rawId || item.key));
    }

    async moveFolderToParent(folderId, newParentId) {
      if (!this.store.canMoveFolderUnder(folderId, newParentId)) return false;
      const folder = this.store.getFolderById(folderId);
      if (!folder) return false;

      folder.parentId = newParentId || null;
      folder.updatedAt = Date.now();
      if (newParentId) this.store.expandAncestors(newParentId);
      await this.store.save();
      this.syncUI();

      if (newParentId) {
        const parent = this.store.getFolderById(newParentId);
        showToast(`Moved "${folder.name}" into "${parent?.name || 'folder'}".`, 'success');
      } else {
        showToast(`Moved "${folder.name}" to top-level folders.`, 'success');
      }
      return true;
    }

    async assignConversationsToFolder(conversations, folderId) {
      const count = this.store.assignConversations(conversations, folderId);
      if (count > 0) {
        await this.store.save();
        this.syncUI();
        root.features?.bulkDelete?.scheduleSync?.();
        const label = this.store.getFolderPathLabel(folderId);
        showToast(
          count === 1 ? `Moved to "${label}".` : `Moved ${count} conversations to "${label}".`,
          'success'
        );
      }
      return count;
    }

    async unfileConversations(keysOrIds) {
      const removed = this.store.removeConversations(keysOrIds);
      if (removed > 0) {
        await this.store.save();
        this.syncUI();
        root.features?.bulkDelete?.scheduleSync?.();
        showToast(
          removed === 1
            ? 'Returned conversation to Recent.'
            : `Returned ${removed} conversations to Recent.`,
          'info'
        );
      }
      return removed;
    }

    async onConversationsDeleted(deletedIds) {
      if (this.store.removeConversations(deletedIds) > 0) {
        await this.store.save();
        this.scheduleSync();
      }
    }

    async restoreTrashedFolder(folderObj) {
      const ok = this.store.restoreFolder(folderObj);
      if (!ok) return false;
      await this.store.save();
      this.syncUI();
      return true;
    }

    async restoreConversationToFolder(convObj, folderId) {
      const count = this.store.assignConversations([convObj], folderId);
      if (count === 0) return false;
      await this.store.save();
      this.syncUI();
      return true;
    }

    async bulkDeleteFolders(folderIds) {
      const res = this.store.deleteFolders(folderIds);
      if (res.deletedFolders === 0) {
        return { deletedFolders: 0, returnedChats: 0, promotedSubs: 0, deletedSnapshots: [] };
      }

      if (this.newChat.activeFolderId && res.toDelete.has(this.newChat.activeFolderId)) {
        this.newChat.cancel();
      }
      for (const id of res.toDelete) {
        this.selectedFolderIds.delete(id);
      }

      await this.store.save();
      this.syncUI();
      root.features?.bulkDelete?.scheduleSync?.();

      return {
        deletedFolders: res.deletedFolders,
        returnedChats: res.returnedChats,
        promotedSubs: res.promotedSubs,
        deletedSnapshots: res.deletedSnapshots,
      };
    }

    async deleteFolder(folderId) {
      const folder = this.store.getFolderById(folderId);
      if (!folder) return;

      const trashApi = root.features?.trash;
      const res = await this.bulkDeleteFolders([folderId]);

      if (trashApi?.isEnabled() && res.deletedSnapshots.length > 0) {
        await trashApi.moveToTrash({ folders: res.deletedSnapshots });
        const policy = trashApi.getPolicy();
        const extra =
          res.returnedChats > 0
            ? ` · ${res.returnedChats} chat${res.returnedChats > 1 ? 's' : ''} returned to Recent`
            : '';
        showToast(
          `Moved "${folder.name}" to Trash (${policy === 'manual' ? 'manual purge' : `auto-purge: ${trashApi.getPolicyLabel()}`
          }${extra}).`,
          'info'
        );
        return;
      }

      const details = [];
      if (res.returnedChats > 0) {
        details.push(`${res.returnedChats} chat${res.returnedChats > 1 ? 's' : ''} returned to Recent`);
      }
      if (res.promotedSubs > 0) {
        details.push(`${res.promotedSubs} subfolder${res.promotedSubs > 1 ? 's' : ''} moved up`);
      }
      showToast(
        details.length > 0
          ? `Deleted "${folder.name}" (${details.join(', ')}).`
          : `Deleted "${folder.name}".`,
        'info'
      );
    }

    // ---- Modals ----

    closeModal(silent = false) {
      const wasOpen = Boolean(this.modalEl && this.modalEl.isConnected);
      if (wasOpen) {
        this.modalEl.remove();
      }
      this.modalEl = null;
      if (wasOpen && !silent) {
        this.renderSection();
      }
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

  root.features = root.features || {};
  root.features.folders = new FoldersFeature();
})();
