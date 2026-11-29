(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { canonicalKey, isSafeKey, createSafeMap, log } = root.dom;
  const {
    FOLDER_COLORS,
    sanitizeHexColor,
    sanitizeBadgeStyle,
    sanitizeIconValue,
  } = root.icons;
  const sel = root.selectors;

  const FOLDERS_STORAGE_KEY = 'regroupini_folders_v1';
  const MAX_DEPTH = 2; // 0 = Folder, 1 = Subfolder, 2 = Sub-subfolder
  const TOMBSTONE_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

  function generateFolderId() {
    return `fld_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function emptyAccountState() {
    return {
      sectionCollapsed: false,
      folders: [],
      items: createSafeMap(),
      tombstones: {
        folders: createSafeMap(),
        items: createSafeMap(),
      },
    };
  }

  function sanitizeTombstoneMap(raw, keyValidator) {
    const out = createSafeMap();
    if (!raw || typeof raw !== 'object') return out;
    const cutoff = Date.now() - TOMBSTONE_TTL_MS;
    for (const [k, ts] of Object.entries(raw)) {
      const safeKey = keyValidator(k);
      const num = Number(ts);
      if (safeKey && Number.isFinite(num) && num > cutoff) {
        out[safeKey] = num;
      }
    }
    return out;
  }

  function sanitizeAccountState(raw, accKey = 'default') {
    const base = emptyAccountState();
    if (!raw || typeof raw !== 'object') return base;
    base.sectionCollapsed = Boolean(raw.sectionCollapsed);

    const byId = new Map();

    if (Array.isArray(raw.folders)) {
      for (const f of raw.folders) {
        if (!f || typeof f !== 'object' || !f.id || !f.name) continue;
        const id = String(f.id);
        if (!isSafeKey(id) || byId.has(id)) continue;
        const createdAt = Number(f.createdAt) || Date.now();
        const folder = {
          id,
          parentId: f.parentId ? String(f.parentId) : null,
          name: String(f.name).trim().slice(0, 60),
          icon: typeof f.icon === 'string' ? sanitizeIconValue(f.icon) : '',
          badgeStyle: sanitizeBadgeStyle(f.badgeStyle, 'filled'),
          color: sanitizeHexColor(f.color, FOLDER_COLORS[0].hex),
          instructions: typeof f.instructions === 'string' ? f.instructions.slice(0, 4000) : '',
          collapsed: Boolean(f.collapsed),
          createdAt,
          updatedAt: Number(f.updatedAt) || createdAt,
        };
        byId.set(id, folder);
        base.folders.push(folder);
      }
    }

    // Drop invalid or cyclic parent pointers and enforce MAX_DEPTH
    for (const folder of base.folders) {
      if (folder.parentId && (!byId.has(folder.parentId) || folder.parentId === folder.id)) {
        folder.parentId = null;
      }
    }
    for (const folder of base.folders) {
      const seen = new Set([folder.id]);
      let depth = 0;
      let cur = folder.parentId;
      while (cur) {
        if (seen.has(cur) || depth >= MAX_DEPTH) {
          folder.parentId = null;
          break;
        }
        seen.add(cur);
        depth += 1;
        cur = byId.get(cur)?.parentId || null;
      }
    }

    if (raw.items && typeof raw.items === 'object') {
      for (const [k, item] of Object.entries(raw.items)) {
        if (!item || typeof item !== 'object' || !byId.has(item.folderId)) continue;
        const key = canonicalKey(k);
        if (!key) continue;
        const rawId = String(item.rawId || key).replace(/^c_/, '');
        const addedAt = Number(item.addedAt) || Date.now();
        base.items[key] = {
          key,
          id: String(item.id || `href:${rawId}`),
          rawId,
          folderId: String(item.folderId),
          title: String(item.title || 'Untitled conversation').trim() || 'Untitled conversation',
          url: sel.buildConversationUrl(rawId, accKey),
          addedAt,
          updatedAt: Number(item.updatedAt) || addedAt,
        };
      }
    }

    if (raw.tombstones && typeof raw.tombstones === 'object') {
      base.tombstones.folders = sanitizeTombstoneMap(
        raw.tombstones.folders,
        (k) => (isSafeKey(k) ? k : '')
      );
      base.tombstones.items = sanitizeTombstoneMap(raw.tombstones.items, canonicalKey);
    }

    return base;
  }

  class FoldersStore {
    constructor() {
      this.allAccountsData = createSafeMap();
    }

    get accountKey() {
      return sel.getAccountKey();
    }

    get state() {
      const key = this.accountKey;
      if (!this.allAccountsData[key]) {
        this.allAccountsData[key] = emptyAccountState();
      }
      return this.allAccountsData[key];
    }

    // ---- Persistence ----

    async load() {
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.local) {
        const init = createSafeMap();
        init[this.accountKey] = emptyAccountState();
        this.allAccountsData = init;
        return;
      }
      try {
        const res = await api.storage.local.get(FOLDERS_STORAGE_KEY);
        const raw = res ? res[FOLDERS_STORAGE_KEY] : null;
        const accounts = raw && typeof raw === 'object' && raw.accounts ? raw.accounts : {};
        const next = createSafeMap();
        for (const [accKey, accState] of Object.entries(accounts)) {
          if (!isSafeKey(accKey)) continue;
          next[accKey] = sanitizeAccountState(accState, accKey);
        }
        this.allAccountsData = next;
      } catch (err) {
        log('warn', 'Failed to load folders store:', err);
        this.allAccountsData = createSafeMap();
      }
    }

    async save(options = {}) {
      const { sync = true } = options;
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.local) return;
      try {
        await api.storage.local.set({
          [FOLDERS_STORAGE_KEY]: { accounts: this.allAccountsData },
        });
      } catch (err) {
        log('warn', 'Failed to save folders store:', err);
      }
      if (sync && root.syncEngine && typeof root.syncEngine.schedulePush === 'function') {
        root.syncEngine.schedulePush();
      }
    }

    listenToChanges(onChange) {
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.onChanged) return;
      api.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== 'local') return;
        if (!Object.prototype.hasOwnProperty.call(changes, FOLDERS_STORAGE_KEY)) return;
        const raw = changes[FOLDERS_STORAGE_KEY].newValue;
        const accounts = raw && typeof raw === 'object' && raw.accounts ? raw.accounts : {};
        const next = createSafeMap();
        for (const [accKey, accState] of Object.entries(accounts)) {
          if (!isSafeKey(accKey)) continue;
          next[accKey] = sanitizeAccountState(accState, accKey);
        }
        this.allAccountsData = next;
        if (typeof onChange === 'function') onChange();
      });
    }

    // ---- Tree Queries ----

    getFolderById(folderId) {
      if (!folderId) return null;
      return this.state.folders.find((f) => f.id === folderId) || null;
    }

    getChildFolders(parentId = null) {
      return this.state.folders.filter((f) => (f.parentId || null) === (parentId || null));
    }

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
    }

    getMaxSubtreeHeight(folderId) {
      const children = this.getChildFolders(folderId);
      if (children.length === 0) return 0;
      let maxChild = 0;
      for (const child of children) {
        const h = 1 + this.getMaxSubtreeHeight(child.id);
        if (h > maxChild) maxChild = h;
      }
      return maxChild;
    }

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
    }

    canMoveFolderUnder(folderId, newParentId) {
      const folder = this.getFolderById(folderId);
      if (!folder) return false;
      const normalizedParent = newParentId || null;
      if (normalizedParent === (folder.parentId || null)) return false;
      if (normalizedParent === null) return true;
      if (this.isDescendant(normalizedParent, folderId)) return false;
      const targetDepth = this.getFolderDepth(normalizedParent) + 1;
      return targetDepth + this.getMaxSubtreeHeight(folderId) <= MAX_DEPTH;
    }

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
    }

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
    }

    getDirectItemsInFolder(folderId) {
      return Object.values(this.state.items)
        .filter((item) => item.folderId === folderId)
        .sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
    }

    getRecursiveItemCount(folderId) {
      let total = this.getDirectItemsInFolder(folderId).length;
      for (const child of this.getChildFolders(folderId)) {
        total += this.getRecursiveItemCount(child.id);
      }
      return total;
    }

    getFlattenedTree(parentId = null, depth = 0, out = []) {
      for (const folder of this.getChildFolders(parentId)) {
        out.push({ folder, depth });
        this.getFlattenedTree(folder.id, depth + 1, out);
      }
      return out;
    }

    expandAncestors(folderId) {
      let cur = this.getFolderById(folderId);
      const seen = new Set();
      while (cur && !seen.has(cur.id)) {
        seen.add(cur.id);
        cur.collapsed = false;
        cur = this.getFolderById(cur.parentId);
      }
      this.state.sectionCollapsed = false;
    }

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
    }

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
    }

    // ---- State Mutations ----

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
        savedFolder = {
          id: generateFolderId(),
          parentId,
          name: safeName,
          icon: trimmedIcon,
          badgeStyle: safeBadgeStyle,
          color: safeColor,
          instructions: safeInst,
          collapsed: false,
          createdAt: now,
          updatedAt: now,
        };
        this.state.folders.push(savedFolder);
      }

      delete this.state.tombstones.folders[savedFolder.id];
      if (savedFolder.parentId) this.expandAncestors(savedFolder.parentId);
      this.state.sectionCollapsed = false;
      return savedFolder;
    }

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
      this.state.folders.push({
        id,
        parentId,
        name: String(folderObj.name || 'Folder').trim().slice(0, 60),
        icon: sanitizeIconValue(folderObj.icon || ''),
        badgeStyle: sanitizeBadgeStyle(folderObj.badgeStyle, 'filled'),
        color: sanitizeHexColor(folderObj.color, FOLDER_COLORS[0].hex),
        instructions: typeof folderObj.instructions === 'string' ? folderObj.instructions.slice(0, 4000) : '',
        collapsed: false,
        createdAt: Number(folderObj.createdAt) || now,
        updatedAt: now,
      });
      delete this.state.tombstones.folders[id];
      this.state.sectionCollapsed = false;
      if (parentId) this.expandAncestors(parentId);
      return true;
    }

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
    }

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
    }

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

      // Promote unselected subfolders up to their nearest surviving ancestor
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
    }
  }

  root.folders = Object.assign(root.folders || {}, {
    MAX_DEPTH,
    sanitizeIconValue,
    FoldersStore,
  });
})();
