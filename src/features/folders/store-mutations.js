(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, isSafeKey } = root.dom;
  const {
    FOLDER_COLORS,
    sanitizeHexColor,
    sanitizeBadgeStyle,
    sanitizeIconValue,
  } = root.icons;
  const { MAX_DEPTH } = root.schema;
  const sel = root.selectors;

  function generateFolderId() {
    return `fld_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  const storeMutationMethods = {
    reorderFolder(folderId, targetFolderId, position = 'before') {
      if (!this.canReorderFolderRelativeTo(folderId, targetFolderId)) return false;
      const folder = this.getFolderById(folderId);
      const target = this.getFolderById(targetFolderId);
      if (!folder || !target) return false;

      const destParent = target.parentId || null;
      const siblings = this.getChildFolders(destParent, 'manual').filter((f) => f.id !== folder.id);
      const targetIdx = siblings.findIndex((f) => f.id === target.id);
      if (targetIdx === -1) return false;

      const insertIdx = position === 'after' ? targetIdx + 1 : targetIdx;
      siblings.splice(insertIdx, 0, folder);

      const now = Date.now();
      folder.parentId = destParent;
      siblings.forEach((f, idx) => {
        const nextOrder = idx * 10;
        if (f.sortOrder !== nextOrder || f.id === folder.id) {
          f.sortOrder = nextOrder;
          f.updatedAt = now;
        }
      });
      return true;
    },

    moveFolderStep(folderId, delta) {
      const folder = this.getFolderById(folderId);
      if (!folder) return false;
      const siblings = this.getChildFolders(folder.parentId || null, 'manual');
      const idx = siblings.findIndex((f) => f.id === folder.id);
      const nextIdx = idx + (delta < 0 ? -1 : 1);
      if (idx === -1 || nextIdx < 0 || nextIdx >= siblings.length) return false;

      siblings.splice(idx, 1);
      siblings.splice(nextIdx, 0, folder);

      const now = Date.now();
      siblings.forEach((f, i) => {
        const nextOrder = i * 10;
        if (f.sortOrder !== nextOrder) {
          f.sortOrder = nextOrder;
          f.updatedAt = now;
        }
      });
      return true;
    },

    upsertFolder(existingFolder, { name, icon, badgeStyle, color, instructions, parentId }) {
      const now = Date.now();
      const trimmedIcon = sanitizeIconValue(icon);
      const safeBadgeStyle = sanitizeBadgeStyle(badgeStyle, 'filled');
      const safeColor = sanitizeHexColor(color, FOLDER_COLORS[0].hex);
      const safeName = String(name || '').trim().slice(0, 60);
      const safeInst = String(instructions || '').slice(0, 4000);
      let savedFolder;

      if (existingFolder) {
        existingFolder.name = safeName;
        existingFolder.icon = trimmedIcon;
        existingFolder.badgeStyle = safeBadgeStyle;
        existingFolder.color = safeColor;
        existingFolder.instructions = safeInst;
        existingFolder.updatedAt = now;
        if (parentId !== (existingFolder.parentId || null) && this.canMoveFolderUnder(existingFolder.id, parentId)) {
          existingFolder.parentId = parentId;
        }
        savedFolder = existingFolder;
      } else {
        const siblings = this.getChildFolders(parentId || null, 'manual');
        const maxOrder = siblings.reduce((m, f) => Math.max(m, Number(f.sortOrder) || 0), -10);
        savedFolder = {
          id: generateFolderId(),
          parentId,
          name: safeName,
          icon: trimmedIcon,
          badgeStyle: safeBadgeStyle,
          color: safeColor,
          instructions: safeInst,
          collapsed: false,
          sortOrder: maxOrder + 10,
          createdAt: now,
          updatedAt: now,
        };
        this.state.folders.push(savedFolder);
      }

      delete this.state.tombstones.folders[savedFolder.id];
      if (savedFolder.parentId) this.expandAncestors(savedFolder.parentId);
      this.state.sectionCollapsed = false;
      return savedFolder;
    },

    restoreFolder(folderObj) {
      if (!folderObj || !folderObj.id || !isSafeKey(String(folderObj.id))) return false;
      if (this.getFolderById(folderObj.id)) return true;

      let parentId = folderObj.parentId || null;
      if (parentId) {
        const parentExists = Boolean(this.getFolderById(parentId));
        const depth = parentExists ? this.getFolderDepth(parentId) + 1 : 0;
        if (!parentExists || depth > MAX_DEPTH) parentId = null;
      }

      const now = Date.now();
      const id = String(folderObj.id);
      const siblings = this.getChildFolders(parentId, 'manual');
      const maxOrder = siblings.reduce((m, f) => Math.max(m, Number(f.sortOrder) || 0), -10);
      this.state.folders.push({
        id,
        parentId,
        name: String(folderObj.name || 'Folder').trim().slice(0, 60),
        icon: sanitizeIconValue(folderObj.icon || ''),
        badgeStyle: sanitizeBadgeStyle(folderObj.badgeStyle, 'filled'),
        color: sanitizeHexColor(folderObj.color, FOLDER_COLORS[0].hex),
        instructions: typeof folderObj.instructions === 'string' ? folderObj.instructions.slice(0, 4000) : '',
        collapsed: false,
        sortOrder: Number.isFinite(Number(folderObj.sortOrder)) ? Number(folderObj.sortOrder) : maxOrder + 10,
        createdAt: Number(folderObj.createdAt) || now,
        updatedAt: now,
      });
      delete this.state.tombstones.folders[id];
      this.state.sectionCollapsed = false;
      if (parentId) this.expandAncestors(parentId);
      return true;
    },

    assignConversations(conversations, folderId) {
      const folder = this.getFolderById(folderId);
      if (!folder || !Array.isArray(conversations) || conversations.length === 0) return 0;

      let count = 0;
      const now = Date.now();
      for (const conv of conversations) {
        const key = canonicalKey(conv.key || conv.id || conv.rawId);
        if (!key) continue;
        const rawId = String(conv.rawId || key).replace(/^c_/, '');
        this.state.items[key] = {
          key,
          id: conv.id || `href:${rawId}`,
          rawId,
          folderId: folder.id,
          title: (conv.title && conv.title.trim()) || 'Untitled conversation',
          url: sel.buildConversationUrl(rawId, this.accountKey),
          addedAt: now + count,
          updatedAt: now + count,
        };
        delete this.state.tombstones.items[key];
        count += 1;
      }
      if (count > 0) this.expandAncestors(folder.id);
      return count;
    },

    removeConversations(keysOrIds) {
      if (!Array.isArray(keysOrIds) || keysOrIds.length === 0) return 0;
      const now = Date.now();
      let removed = 0;
      for (const id of keysOrIds) {
        const key = canonicalKey(id);
        if (key && this.state.items[key]) {
          delete this.state.items[key];
          this.state.tombstones.items[key] = now;
          removed += 1;
        }
      }
      return removed;
    },

    deleteFolders(folderIds) {
      const toDelete = new Set(
        (Array.isArray(folderIds) ? folderIds : []).filter((id) => Boolean(this.getFolderById(id)))
      );
      if (toDelete.size === 0) {
        return { deletedFolders: 0, returnedChats: 0, promotedSubs: 0, deletedSnapshots: [], toDelete };
      }

      const now = Date.now();
      const deletedSnapshots = this.state.folders
        .filter((f) => toDelete.has(f.id))
        .map((f) => ({ ...f }));

      let promotedSubs = 0;
      for (const folder of this.state.folders) {
        if (toDelete.has(folder.id)) continue;
        if (folder.parentId && toDelete.has(folder.parentId)) {
          let ancestorId = folder.parentId;
          const seen = new Set();
          while (ancestorId && toDelete.has(ancestorId) && !seen.has(ancestorId)) {
            seen.add(ancestorId);
            ancestorId = this.getFolderById(ancestorId)?.parentId || null;
          }
          folder.parentId = ancestorId || null;
          folder.updatedAt = now;
          promotedSubs += 1;
        }
      }

      this.state.folders = this.state.folders.filter((f) => !toDelete.has(f.id));
      for (const id of toDelete) {
        this.state.tombstones.folders[id] = now;
      }

      let returnedChats = 0;
      for (const [key, item] of Object.entries(this.state.items)) {
        if (toDelete.has(item.folderId)) {
          delete this.state.items[key];
          this.state.tombstones.items[key] = now;
          returnedChats += 1;
        }
      }

      return {
        deletedFolders: toDelete.size,
        returnedChats,
        promotedSubs,
        deletedSnapshots,
        toDelete,
      };
    },
  };

  root.folders = Object.assign(root.folders || {}, { storeMutationMethods });
})();
