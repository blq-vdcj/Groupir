(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey } = root.dom;
  const { MAX_DEPTH } = root.schema;

  const storeHierarchyMethods = {
    getFolderById(folderId) {
      if (!folderId) return null;
      return this.state.folders.find((f) => f.id === folderId) || null;
    },

    getChildFolders(parentId = null, sortMode = 'manual') {
      const targetParent = parentId || null;
      const list = this.state.folders.filter((f) => (f.parentId || null) === targetParent);
      if (sortMode === 'alpha-asc') {
        return list.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base', numeric: true }));
      }
      if (sortMode === 'alpha-desc') {
        return list.sort((a, b) => b.name.localeCompare(a.name, undefined, { sensitivity: 'base', numeric: true }));
      }
      return list.sort(
        (a, b) =>
          (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0) ||
          (a.createdAt || 0) - (b.createdAt || 0) ||
          a.id.localeCompare(b.id)
      );
    },

    getFolderDepth(folderId) {
      let depth = 0;
      let cur = this.getFolderById(folderId);
      const seen = new Set();
      while (cur && cur.parentId && !seen.has(cur.id)) {
        seen.add(cur.id);
        depth += 1;
        cur = this.getFolderById(cur.parentId);
      }
      return depth;
    },

    getMaxSubtreeHeight(folderId) {
      const children = this.getChildFolders(folderId);
      if (children.length === 0) return 0;
      let maxChild = 0;
      for (const child of children) {
        const h = 1 + this.getMaxSubtreeHeight(child.id);
        if (h > maxChild) maxChild = h;
      }
      return maxChild;
    },

    isDescendant(candidateId, ancestorId) {
      if (!candidateId || !ancestorId) return false;
      if (candidateId === ancestorId) return true;
      let cur = this.getFolderById(candidateId);
      const seen = new Set();
      while (cur && cur.parentId && !seen.has(cur.id)) {
        seen.add(cur.id);
        if (cur.parentId === ancestorId) return true;
        cur = this.getFolderById(cur.parentId);
      }
      return false;
    },

    canMoveFolderUnder(folderId, newParentId) {
      const folder = this.getFolderById(folderId);
      if (!folder) return false;
      const normalizedParent = newParentId || null;
      if (normalizedParent === (folder.parentId || null)) return false;
      if (normalizedParent === null) return true;
      if (this.isDescendant(normalizedParent, folderId)) return false;
      const targetDepth = this.getFolderDepth(normalizedParent) + 1;
      return targetDepth + this.getMaxSubtreeHeight(folderId) <= MAX_DEPTH;
    },

    canReorderFolderRelativeTo(folderId, targetFolderId) {
      if (!folderId || !targetFolderId || folderId === targetFolderId) return false;
      const folder = this.getFolderById(folderId);
      const target = this.getFolderById(targetFolderId);
      if (!folder || !target) return false;
      const destParent = target.parentId || null;
      if (destParent === (folder.parentId || null)) return true;
      return this.canMoveFolderUnder(folderId, destParent);
    },

    getFolderPathLabel(folderId) {
      const parts = [];
      let cur = this.getFolderById(folderId);
      const seen = new Set();
      while (cur && !seen.has(cur.id)) {
        seen.add(cur.id);
        parts.unshift(cur.name);
        cur = this.getFolderById(cur.parentId);
      }
      return parts.join(' / ');
    },

    getEffectiveInstructions(folderId) {
      let cur = this.getFolderById(folderId);
      const seen = new Set();
      while (cur && !seen.has(cur.id)) {
        seen.add(cur.id);
        if (cur.instructions && cur.instructions.trim()) {
          return { text: cur.instructions.trim(), sourceFolder: cur };
        }
        cur = this.getFolderById(cur.parentId);
      }
      return { text: '', sourceFolder: null };
    },

    getDirectItemsInFolder(folderId) {
      return Object.values(this.state.items)
        .filter((item) => item.folderId === folderId)
        .sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
    },

    getRecursiveItemCount(folderId) {
      let total = this.getDirectItemsInFolder(folderId).length;
      for (const child of this.getChildFolders(folderId)) {
        total += this.getRecursiveItemCount(child.id);
      }
      return total;
    },

    getFlattenedTree(parentId = null, depth = 0, out = [], sortMode = 'manual') {
      for (const folder of this.getChildFolders(parentId, sortMode)) {
        out.push({ folder, depth });
        this.getFlattenedTree(folder.id, depth + 1, out, sortMode);
      }
      return out;
    },

    expandAncestors(folderId) {
      let cur = this.getFolderById(folderId);
      const seen = new Set();
      while (cur && !seen.has(cur.id)) {
        seen.add(cur.id);
        cur.collapsed = false;
        cur = this.getFolderById(cur.parentId);
      }
      this.state.sectionCollapsed = false;
    },

    getFolderInfoForConversation(convId) {
      const key = canonicalKey(convId);
      const item = key ? this.state.items[key] : null;
      if (!item || !item.folderId) return null;
      const folder = this.getFolderById(item.folderId);
      if (!folder) return null;
      return {
        folderId: folder.id,
        folderName: this.getFolderPathLabel(folder.id),
      };
    },

    getItemsInFolders(folderIds) {
      const idSet = new Set(folderIds);
      return Object.values(this.state.items)
        .filter((item) => idSet.has(item.folderId))
        .map((item) => ({
          ...item,
          originalFolderId: item.folderId,
          originalFolderName: this.getFolderPathLabel(item.folderId),
        }))
        .sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
    },
  };

  root.folders = Object.assign(root.folders || {}, { storeHierarchyMethods });
})();
