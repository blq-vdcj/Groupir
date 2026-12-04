(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { showToast } = root.dom;

  const folderActionMethods = {
    async cycleFolderSortMode() {
      const order = ['manual', 'alpha-asc', 'alpha-desc'];
      const cur = this.settings.folderSortMode || 'manual';
      const next = order[(order.indexOf(cur) + 1) % order.length];
      const updated = await root.settings.save({ folderSortMode: next });
      this.updateSettings(updated);
      const labels = {
        manual: 'Manual order (drag to reorder)',
        'alpha-asc': 'Alphabetical (A → Z)',
        'alpha-desc': 'Alphabetical (Z → A)',
      };
      showToast(`Folder sort: ${labels[next]}.`, 'info', 2400);
    },

    async reorderFolder(folderId, targetFolderId, position = 'before') {
      if (!this.store.reorderFolder(folderId, targetFolderId, position)) return false;
      if (this.settings.folderSortMode !== 'manual') {
        const updated = await root.settings.save({ folderSortMode: 'manual' });
        this.settings = { ...this.settings, ...updated };
      }
      await this.store.save();
      this.syncUI();
      return true;
    },

    async moveFolderStep(folderId, delta) {
      if (!this.store.moveFolderStep(folderId, delta)) return false;
      if (this.settings.folderSortMode !== 'manual') {
        const updated = await root.settings.save({ folderSortMode: 'manual' });
        this.settings = { ...this.settings, ...updated };
      }
      await this.store.save();
      this.syncUI();
      return true;
    },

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
    },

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
    },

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
    },

    async onConversationsDeleted(deletedIds) {
      if (this.store.removeConversations(deletedIds) > 0) {
        await this.store.save();
        this.scheduleSync();
      }
    },

    async restoreTrashedFolder(folderObj) {
      const ok = this.store.restoreFolder(folderObj);
      if (!ok) return false;
      await this.store.save();
      this.syncUI();
      return true;
    },

    async restoreConversationToFolder(convObj, folderId) {
      const count = this.store.assignConversations([convObj], folderId);
      if (count === 0) return false;
      await this.store.save();
      this.syncUI();
      return true;
    },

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
    },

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
          `Moved "${folder.name}" to Trash (${
            policy === 'manual' ? 'manual purge' : `auto-purge: ${trashApi.getPolicyLabel()}`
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
    },
  };

  root.folders = Object.assign(root.folders || {}, { folderActionMethods });
})();
