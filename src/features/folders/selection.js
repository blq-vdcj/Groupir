(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});

  const folderSelectionMethods = {
    getSelectedFolderIds() {
      const existing = new Set(this.store.state.folders.map((f) => f.id));
      for (const id of Array.from(this.selectedFolderIds)) {
        if (!existing.has(id)) this.selectedFolderIds.delete(id);
      }
      return Array.from(this.selectedFolderIds);
    },

    getSelectedFolders() {
      const ids = new Set(this.getSelectedFolderIds());
      return this.store
        .getFlattenedTree()
        .filter(({ folder }) => ids.has(folder.id))
        .map(({ folder, depth }) => ({ folder, depth }));
    },

    toggleFolderSelection(folderId) {
      if (!this.store.getFolderById(folderId)) return;
      if (this.selectedFolderIds.has(folderId)) {
        this.selectedFolderIds.delete(folderId);
      } else {
        this.selectedFolderIds.add(folderId);
      }
      this.renderSection();
      root.features?.bulkDelete?.renderToolbarContent?.();
    },

    selectAllFolders() {
      for (const f of this.store.state.folders) {
        this.selectedFolderIds.add(f.id);
      }
      this.renderSection();
      root.features?.bulkDelete?.renderToolbarContent?.();
    },

    clearFolderSelection() {
      if (this.selectedFolderIds.size === 0) return;
      this.selectedFolderIds.clear();
      this.renderSection();
      root.features?.bulkDelete?.renderToolbarContent?.();
    },
  };

  root.folders = Object.assign(root.folders || {}, { folderSelectionMethods });
})();
