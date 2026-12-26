(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, showToast } = root.dom;
  const sel = root.selectors;

  const trashActionMethods = {
    async moveToTrash({ conversations = [], folders = [] }) {
      const res = this.store.addItems({ conversations, folders });
      if (res.addedFolders > 0 || res.addedConvs > 0) {
        await this.store.save();
        this.syncUI();
        root.features?.folders?.scheduleSync?.();
        root.features?.bulkDelete?.scheduleSync?.();
      }
      return res;
    },

    async restoreFolder(folderId, silent = false) {
      const folderObj = this.store.takeFolder(folderId);
      if (!folderObj) return false;

      const foldersApi = root.features?.folders;
      if (foldersApi && typeof foldersApi.restoreTrashedFolder === 'function') {
        await foldersApi.restoreTrashedFolder(folderObj);
      }

      await this.store.save();
      this.syncUI();
      if (this.modal.isOpen()) this.modal.render();
      if (!silent) showToast(`Restored folder "${folderObj.name}".`, 'success');
      return true;
    },

    async restoreConversation(key, silent = false) {
      const convObj = this.store.takeConversation(key);
      if (!convObj) return false;

      await this.store.save();

      const live = sel.findConversationById(convObj.id, {
        includeHiddenByFolders: true,
        includeTrashed: true,
      });
      if (live && live.rowEl) {
        live.rowEl.classList.remove('rgi-row-in-trash-hidden');
      }

      const foldersApi = root.features?.folders;
      let restoredIntoFolderName = null;
      if (convObj.originalFolderId && foldersApi?.getFolderById?.(convObj.originalFolderId)) {
        await foldersApi.restoreConversationToFolder(convObj, convObj.originalFolderId);
        restoredIntoFolderName = foldersApi.getFolderById(convObj.originalFolderId)?.name || null;
      }

      this.syncUI();
      foldersApi?.scheduleSync?.();
      root.features?.bulkDelete?.scheduleSync?.();
      if (this.modal.isOpen()) this.modal.render();

      if (!silent) {
        showToast(
          restoredIntoFolderName
            ? `Restored "${convObj.title}" to "${restoredIntoFolderName}".`
            : `Restored "${convObj.title}" to Recent.`,
          'success'
        );
      }
      return true;
    },

    async restoreAll() {
      if (this.isPurging) return;
      const st = this.store.state;
      const folderCount = st.folders.length;
      const convCount = st.conversations.length;
      if (folderCount === 0 && convCount === 0) return;

      const foldersApi = root.features?.folders;
      const foldersStore = foldersApi?.store;
      let foldersMutated = false;

      for (const f of this.store.getFoldersTopDown()) {
        const folderObj = this.store.takeFolder(f.id);
        if (folderObj && foldersStore?.restoreFolder) {
          if (foldersStore.restoreFolder(folderObj)) foldersMutated = true;
        }
      }

      const restoredConvs = [];
      for (const c of st.conversations.slice()) {
        const convObj = this.store.takeConversation(c.key);
        if (!convObj) continue;
        restoredConvs.push(convObj);
        if (convObj.originalFolderId && foldersStore?.getFolderById?.(convObj.originalFolderId)) {
          foldersStore.assignConversations([convObj], convObj.originalFolderId);
          foldersMutated = true;
        }
      }

      if (foldersMutated && foldersStore?.save) {
        await foldersStore.save();
      }
      await this.store.save();

      if (restoredConvs.length > 0) {
        const keySet = new Set(restoredConvs.map((c) => canonicalKey(c.key || c.id)));
        const allLive = sel.getConversations({
          excludePinned: false,
          includeHiddenByFolders: true,
          includeTrashed: true,
        });
        for (const live of allLive) {
          if (keySet.has(canonicalKey(live.id)) && live.rowEl) {
            live.rowEl.classList.remove('rgi-row-in-trash-hidden');
          }
        }
      }

      this.syncUI();
      foldersApi?.scheduleSync?.();
      root.features?.bulkDelete?.scheduleSync?.();
      if (this.modal.isOpen()) this.modal.render();

      const parts = [];
      if (folderCount > 0) parts.push(`${folderCount} folder${folderCount > 1 ? 's' : ''}`);
      if (convCount > 0) parts.push(`${convCount} conversation${convCount > 1 ? 's' : ''}`);
      showToast(`Restored ${parts.join(' and ')}.`, 'success');
    },

    async removeConversationEntryOnly(key) {
      const normKey = canonicalKey(key);
      if (!normKey) return;
      const removed = this.store.removeConversations(new Set([normKey]));
      if (removed > 0) {
        await this.store.save();
        this.syncUI();
        if (this.modal.isOpen()) this.modal.render();
        showToast('Removed entry from Trash.', 'info');
      }
    },
  };

  root.trash = Object.assign(root.trash || {}, { trashActionMethods });
})();
