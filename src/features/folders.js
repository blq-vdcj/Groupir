(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { el, svgIcon, waitFor, sleep, detectDarkTheme, showToast, log } = root.dom;
  const sel = root.selectors;

  const FOLDERS_STORAGE_KEY = 'regroupini_folders_v1';
  const PENDING_SESSION_KEY = 'rgi_pending_folder_v1';
  const PENDING_MAX_AGE_MS = 30 * 60 * 1000;
  const MAX_DEPTH = 2; // 0 = Folder, 1 = Subfolder, 2 = Sub-subfolder

  const FOLDER_COLORS = [
    // Row 1 — Vibrant
    { name: 'Blue', hex: '#2e75cc' },
    { name: 'Indigo', hex: '#4f46e5' },
    { name: 'Violet', hex: '#8957e5' },
    { name: 'Pink', hex: '#db2777' },
    { name: 'Rose', hex: '#e11d48' },
    { name: 'Red', hex: '#dc2626' },
    { name: 'Orange', hex: '#ea580c' },
    { name: 'Amber', hex: '#d97706' },
    // Row 2 — Natural & Cool
    { name: 'Gold', hex: '#ca8a04' },
    { name: 'Lime', hex: '#65a30d' },
    { name: 'Green', hex: '#2e8540' },
    { name: 'Emerald', hex: '#059669' },
    { name: 'Teal', hex: '#0d9488' },
    { name: 'Cyan', hex: '#0891b2' },
    { name: 'Slate', hex: '#64748b' },
    { name: 'Charcoal', hex: '#475569' },
  ];

  const BADGE_STYLES = [
    { id: 'filled', label: 'Filled' },
    { id: 'soft', label: 'Soft' },
    { id: 'outline', label: 'Outline' },
  ];

  const QUICK_EMOJIS = [
    '📁', '🚀', '💻', '🧠', '📚', '💼', '⚡', '🎨',
    '🔬', '📝', '🎯', '🌍', '💡', '🛠️', '📊', '🔥',
    '⭐', '❤️', '🎵', '📷', '🏠', '✈️', '🎮', '🔒',
  ];

  // Curated vector icon library (24x24 Material paths) for crisp custom folder badges
  const VECTOR_ICONS = [
    { id: 'folder', label: 'Folder', path: 'M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z' },
    { id: 'code', label: 'Code', path: 'M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0 4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z' },
    { id: 'terminal', label: 'Terminal', path: 'M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 14H4V8h16v10zm-2-1h-6v-2h6v2zM7.5 17l-1.41-1.41L8.67 13l-2.59-2.59L7.5 9l4 4-4 4z' },
    { id: 'spark', label: 'Spark', path: 'M12 2 14.4 9.6 22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2z' },
    { id: 'rocket', label: 'Rocket', path: 'M12 2c3.5 2 5 5.5 5 10l2 2v3l-4-1-3 3-3-3-4 1v-3l2-2c0-4.5 1.5-8 5-10zm0 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z' },
    { id: 'briefcase', label: 'Work', path: 'M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z' },
    { id: 'book', label: 'Book', path: 'M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z' },
    { id: 'bulb', label: 'Ideas', path: 'M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z' },
    { id: 'star', label: 'Star', path: 'M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z' },
    { id: 'heart', label: 'Favorite', path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z' },
    { id: 'bolt', label: 'Fast', path: 'M7 2v11h3v9l7-12h-4l4-8z' },
    { id: 'globe', label: 'Web', path: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z' },
    { id: 'chart', label: 'Analytics', path: 'M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z' },
    { id: 'palette', label: 'Design', path: 'M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z' },
    { id: 'wrench', label: 'Tools', path: 'M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z' },
    { id: 'lock', label: 'Private', path: 'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z' },
    { id: 'bookmark', label: 'Saved', path: 'M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z' },
    { id: 'school', label: 'Study', path: 'M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3 1 9l11 6 9-4.91V17h2V9L12 3z' },
    { id: 'music', label: 'Media', path: 'M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z' },
    { id: 'home', label: 'Home', path: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z' },
  ];

  const VECTOR_ICON_MAP = new Map(VECTOR_ICONS.map((v) => [v.id, v.path]));

  const ICONS = {
    chevronRight: 'M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
    chevronDown: 'M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z',
    plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
    newFolder: 'M20 6h-8l-2-2H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-1 8h-3v3h-2v-3h-3v-2h3V9h2v3h3v2z',
    more: 'M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
    close: 'M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
    folder: VECTOR_ICON_MAP.get('folder'),
    note: 'M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z',
    chat: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10H7v-2h10v2zm-4 4H7v-2h6v2zm4-8H7V7h10v2z',
    trash: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
    unfile: 'M20 6h-8l-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-2 9H6v-2h12v2z',
    check: 'M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
    minus: 'M5 11h14v2H5z',
    pipette: 'M20.71 5.63l-2.34-2.34a1 1 0 0 0-1.41 0l-3.12 3.12-1.93-1.91-1.41 1.41 1.42 1.42L3 16.25V21h4.75l8.92-8.92 1.42 1.42 1.41-1.41-1.92-1.92 3.12-3.12c.4-.4.4-1.03.01-1.42zM6.92 19 5 17.08l8.06-8.06 1.92 1.92L6.92 19z',
  };

  function canonicalKey(convIdOrRaw) {
    if (!convIdOrRaw) return '';
    const str = String(convIdOrRaw).trim();
    if (str.startsWith('dom:')) return str;
    return str.replace(/^(href:|jslog:c_|jslog:|attr:)/, '').replace(/^c_/, '');
  }

  function generateFolderId() {
    return `fld_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function sanitizeIconValue(str) {
    const trimmed = String(str || '').trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('svg:')) {
      const key = trimmed.slice(4);
      return VECTOR_ICON_MAP.has(key) ? `svg:${key}` : '';
    }
    const chars = Array.from(trimmed);
    return chars.slice(0, 2).join('');
  }

  function folderInitial(name) {
    const trimmed = String(name || '').trim();
    if (!trimmed) return 'F';
    const first = Array.from(trimmed)[0] || 'F';
    return first.toUpperCase();
  }

  function emptyAccountState() {
    return {
      sectionCollapsed: false,
      folders: [],
      items: {},
    };
  }

  function sanitizeAccountState(raw) {
    const base = emptyAccountState();
    if (!raw || typeof raw !== 'object') return base;
    base.sectionCollapsed = Boolean(raw.sectionCollapsed);

    const validBadgeStyles = new Set(BADGE_STYLES.map((b) => b.id));
    const byId = new Map();
    if (Array.isArray(raw.folders)) {
      for (const f of raw.folders) {
        if (!f || typeof f !== 'object' || !f.id || !f.name) continue;
        const id = String(f.id);
        if (byId.has(id)) continue;
        const folder = {
          id,
          parentId: f.parentId ? String(f.parentId) : null,
          name: String(f.name).trim().slice(0, 60),
          icon: typeof f.icon === 'string' ? sanitizeIconValue(f.icon) : '',
          badgeStyle: validBadgeStyles.has(f.badgeStyle) ? f.badgeStyle : 'filled',
          color:
            typeof f.color === 'string' && /^#[0-9a-f]{6}$/i.test(f.color)
              ? f.color
              : FOLDER_COLORS[0].hex,
          instructions: typeof f.instructions === 'string' ? f.instructions.slice(0, 4000) : '',
          collapsed: Boolean(f.collapsed),
          createdAt: Number(f.createdAt) || Date.now(),
        };
        byId.set(id, folder);
        base.folders.push(folder);
      }
    }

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
        if (!item || typeof item !== 'object') continue;
        if (!byId.has(item.folderId)) continue;
        const key = canonicalKey(k);
        if (!key) continue;
        base.items[key] = {
          key,
          id: String(item.id || `href:${key}`),
          rawId: String(item.rawId || key),
          folderId: String(item.folderId),
          title: String(item.title || 'Untitled conversation').trim() || 'Untitled conversation',
          url: typeof item.url === 'string' ? item.url : sel.buildConversationUrl(key),
          addedAt: Number(item.addedAt) || Date.now(),
        };
      }
    }
    return base;
  }

  class FoldersFeature {
    constructor() {
      this.settings = { ...root.settings.DEFAULTS };
      this.allAccountsData = {};
      this.mounted = false;

      this.sectionEl = null;
      this.modalEl = null;
      this.pendingPillEl = null;

      this.selectedFolderIds = new Set();
      this.activeDrag = null;
      this.pendingNewChat = null;
      this.pendingWatcherTimer = null;

      this.syncTimer = null;
      this.observer = null;
      this.resizeObserver = null;
      this.observedSidebar = null;

      this._onMutations = this._onMutations.bind(this);
      this._onDragStart = this._onDragStart.bind(this);
      this._onDragEnd = this._onDragEnd.bind(this);
      this._onDragOverRecent = this._onDragOverRecent.bind(this);
      this._onDropRecent = this._onDropRecent.bind(this);
      this._onKeyDown = this._onKeyDown.bind(this);
      this._onClickExistingRecent = this._onClickExistingRecent.bind(this);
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

    isEnabled() {
      return Boolean(this.settings.enableFolders);
    }

    getFolders() {
      return this.state.folders.slice();
    }

    getStateSnapshot() {
      const st = this.state;
      const topLevelCount = st.folders.filter((f) => !f.parentId).length;
      return {
        foldersEnabled: this.isEnabled(),
        folderCount: st.folders.length,
        topFolderCount: topLevelCount,
        filedCount: Object.keys(st.items).length,
      };
    }

    // ---- Bulk selection helpers for Folders ----

    getSelectedFolderIds() {
      // Prune stale IDs before returning
      const existing = new Set(this.state.folders.map((f) => f.id));
      for (const id of Array.from(this.selectedFolderIds)) {
        if (!existing.has(id)) this.selectedFolderIds.delete(id);
      }
      return Array.from(this.selectedFolderIds);
    }

    getSelectedFolders() {
      const ids = new Set(this.getSelectedFolderIds());
      return this.getFlattenedTree()
        .filter(({ folder }) => ids.has(folder.id))
        .map(({ folder, depth }) => ({ folder, depth }));
    }

    toggleFolderSelection(folderId) {
      if (!this.getFolderById(folderId)) return;
      if (this.selectedFolderIds.has(folderId)) {
        this.selectedFolderIds.delete(folderId);
      } else {
        this.selectedFolderIds.add(folderId);
      }
      this.renderSection();
      root.features?.bulkDelete?.renderToolbarContent?.();
    }

    selectAllFolders() {
      for (const f of this.state.folders) {
        this.selectedFolderIds.add(f.id);
      }
      this.renderSection();
      root.features?.bulkDelete?.renderToolbarContent?.();
    }

    clearFolderSelection() {
      if (this.selectedFolderIds.size === 0) return;
      this.selectedFolderIds.clear();
      if (this.sectionEl && this.sectionEl.isConnected) {
        this.renderSection();
      }
      root.features?.bulkDelete?.renderToolbarContent?.();
    }

    getItemsInSelectedFolders(folderIds) {
      const idSet = new Set(folderIds);
      return Object.values(this.state.items)
        .filter((item) => idSet.has(item.folderId))
        .sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
    }

    async bulkDeleteFolders(folderIds) {
      if (!Array.isArray(folderIds) || folderIds.length === 0) {
        return { deletedFolders: 0, returnedChats: 0, promotedSubs: 0 };
      }

      const toDelete = new Set(folderIds.filter((id) => Boolean(this.getFolderById(id))));
      if (toDelete.size === 0) {
        return { deletedFolders: 0, returnedChats: 0, promotedSubs: 0 };
      }

      if (this.pendingNewChat && toDelete.has(this.pendingNewChat.folderId)) {
        this.cancelPendingNewChat();
      }

      // Promote any unselected subfolder whose parent is being deleted up to the nearest surviving ancestor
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
          promotedSubs += 1;
        }
      }

      this.state.folders = this.state.folders.filter((f) => !toDelete.has(f.id));

      let returnedChats = 0;
      for (const [key, item] of Object.entries(this.state.items)) {
        if (toDelete.has(item.folderId)) {
          delete this.state.items[key];
          returnedChats += 1;
        }
      }

      for (const id of toDelete) {
        this.selectedFolderIds.delete(id);
      }

      await this.saveStore();
      this.syncUI();
      root.features?.bulkDelete?.scheduleSync?.();

      return {
        deletedFolders: toDelete.size,
        returnedChats,
        promotedSubs,
      };
    }

    // ---- Tree helpers ----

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
      const subtreeHeight = this.getMaxSubtreeHeight(folderId);
      return targetDepth + subtreeHeight <= MAX_DEPTH;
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

    // ---- Persistence ----

    async loadStore() {
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.local) {
        this.allAccountsData = { [this.accountKey]: emptyAccountState() };
        return;
      }
      try {
        const res = await api.storage.local.get(FOLDERS_STORAGE_KEY);
        const raw = res ? res[FOLDERS_STORAGE_KEY] : null;
        const accounts = raw && typeof raw === 'object' && raw.accounts ? raw.accounts : {};
        const next = {};
        for (const [accKey, accState] of Object.entries(accounts)) {
          next[accKey] = sanitizeAccountState(accState);
        }
        this.allAccountsData = next;
      } catch (err) {
        log('warn', 'Failed to load folders store:', err);
        this.allAccountsData = {};
      }
    }

    async saveStore() {
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.local) return;
      try {
        await api.storage.local.set({
          [FOLDERS_STORAGE_KEY]: { accounts: this.allAccountsData },
        });
      } catch (err) {
        log('warn', 'Failed to save folders store:', err);
      }
    }

    listenToStorageChanges() {
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.onChanged) return;
      api.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== 'local') return;
        if (!Object.prototype.hasOwnProperty.call(changes, FOLDERS_STORAGE_KEY)) return;
        const raw = changes[FOLDERS_STORAGE_KEY].newValue;
        const accounts = raw && typeof raw === 'object' && raw.accounts ? raw.accounts : {};
        const next = {};
        for (const [accKey, accState] of Object.entries(accounts)) {
          next[accKey] = sanitizeAccountState(accState);
        }
        this.allAccountsData = next;
        this.scheduleSync();
      });
    }

    loadPendingFromSession() {
      try {
        const raw = sessionStorage.getItem(PENDING_SESSION_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || parsed.accountKey !== this.accountKey) return null;
        if (Date.now() - (Number(parsed.startedAt) || 0) > PENDING_MAX_AGE_MS) {
          sessionStorage.removeItem(PENDING_SESSION_KEY);
          return null;
        }
        if (!this.getFolderById(parsed.folderId)) {
          sessionStorage.removeItem(PENDING_SESSION_KEY);
          return null;
        }
        return parsed;
      } catch {
        return null;
      }
    }

    savePendingToSession(pending) {
      this.pendingNewChat = pending;
      try {
        if (pending) {
          sessionStorage.setItem(PENDING_SESSION_KEY, JSON.stringify(pending));
        } else {
          sessionStorage.removeItem(PENDING_SESSION_KEY);
        }
      } catch {
        // Ignore sessionStorage restrictions
      }
    }

    // ---- Lifecycle ----

    async init(initialSettings) {
      if (this.mounted) return;
      this.mounted = true;
      this.settings = { ...this.settings, ...initialSettings };

      await this.loadStore();
      this.listenToStorageChanges();

      document.addEventListener('dragstart', this._onDragStart, false);
      document.addEventListener('dragend', this._onDragEnd, false);
      document.addEventListener('dragover', this._onDragOverRecent, false);
      document.addEventListener('drop', this._onDropRecent, false);
      document.addEventListener('keydown', this._onKeyDown, true);
      document.addEventListener('click', this._onClickExistingRecent, true);

      this.observer = new MutationObserver(this._onMutations);
      if (document.body) {
        this.observer.observe(document.body, {
          childList: true,
          subtree: true,
        });
      }

      if (this.isEnabled()) {
        const restored = this.loadPendingFromSession();
        if (restored) {
          this.pendingNewChat = restored;
          this.startPendingWatcher();
          this.renderPendingPill();
          const effective = this.getEffectiveInstructions(restored.folderId);
          if (effective.text && !restored.instructionsApplied) {
            this.applyFolderInstructionsWhenReady(restored.folderId);
          }
        }
      }

      this.syncTheme();
      this.syncUI();
      log('debug', 'FoldersFeature initialized');
    }

    updateSettings(nextSettings) {
      const wasEnabled = this.isEnabled();
      this.settings = { ...this.settings, ...nextSettings };
      const nowEnabled = this.isEnabled();

      if (wasEnabled && !nowEnabled) {
        this.clearFolderSelection();
        this.cancelPendingNewChat();
        this.closeModal();
        this.teardownUI();
      } else {
        this.syncUI();
      }

      root.features?.bulkDelete?.scheduleSync?.();
    }

    syncTheme() {
      const dark = detectDarkTheme();
      document.documentElement.classList.toggle('rgi-theme-dark', dark);
      document.documentElement.classList.toggle('rgi-theme-light', !dark);
    }

    _onMutations(mutations) {
      if (!this.isEnabled()) return;
      let relevant = false;
      for (const m of mutations) {
        if (sel.isOwnedByExtension(m.target)) continue;
        if (m.type === 'childList') {
          const touched = [...m.addedNodes, ...m.removedNodes];
          const allOwned =
            touched.length > 0 &&
            touched.every((node) => node instanceof Element && sel.isOwnedByExtension(node));
          if (allOwned) continue;
        }
        relevant = true;
        break;
      }
      if (relevant) {
        this.scheduleSync();
      }
    }

    scheduleSync() {
      if (this.syncTimer !== null) return;
      this.syncTimer = setTimeout(() => {
        this.syncTimer = null;
        this.syncTheme();
        this.syncUI();
      }, 130);
    }

    onRouteChange() {
      if (!this.isEnabled()) return;
      this.checkPendingNewChatCapture();
      this.scheduleSync();
    }

    teardownUI() {
      if (this.sectionEl && this.sectionEl.isConnected) {
        this.sectionEl.remove();
      }
      this.removePendingPill();
      document.querySelectorAll('.rgi-row-in-folder-hidden').forEach((node) => {
        node.classList.remove('rgi-row-in-folder-hidden');
      });
      document.querySelectorAll('.rgi-recent-folder-badge[data-rgi-owned="true"]').forEach((node) => {
        node.remove();
      });
      document.querySelectorAll('[data-rgi-drag-conv-id]').forEach((node) => {
        delete node.dataset.rgiDragConvId;
        node.removeAttribute('draggable');
      });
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
        if (this.sectionEl && this.sectionEl.isConnected) {
          this.sectionEl.remove();
        }
        return;
      }

      this.syncRecentRows(sidebar);
      if (this.ensureSectionMounted(sidebar)) {
        this.renderSection();
      }
      this.renderPendingPill();
    }

    syncRecentRows(sidebar) {
      const all = sel.getConversations({
        excludePinned: false,
        includeHiddenByFolders: true,
        sidebarRoot: sidebar,
      });
      const inSelectionMode = Boolean(root.features?.bulkDelete?.selectionMode);
      let titlesUpdated = false;

      for (const conv of all) {
        const key = canonicalKey(conv.id);
        const item = this.state.items[key];
        const folder = item ? this.getFolderById(item.folderId) : null;

        if (item && folder) {
          if (conv.title && conv.title !== 'Untitled conversation' && item.title !== conv.title) {
            item.title = conv.title;
            titlesUpdated = true;
          }
          if (conv.url && item.url !== conv.url) {
            item.url = conv.url;
            titlesUpdated = true;
          }
        }

        if (folder && this.settings.hideFolderedFromRecent) {
          conv.rowEl.classList.add('rgi-row-in-folder-hidden');
          const oldBadge = conv.rowEl.querySelector('.rgi-recent-folder-badge[data-rgi-owned="true"]');
          if (oldBadge) oldBadge.remove();
        } else {
          conv.rowEl.classList.remove('rgi-row-in-folder-hidden');
          let badge = conv.rowEl.querySelector('.rgi-recent-folder-badge[data-rgi-owned="true"]');
          if (folder && !this.settings.hideFolderedFromRecent) {
            if (!badge) {
              badge = el('span', {
                className: 'rgi-recent-folder-badge',
                dataset: { rgiOwned: 'true' },
              });
              const insertTarget = conv.linkEl || conv.rowEl;
              insertTarget.appendChild(badge);
            }
            badge.textContent = '';
            badge.setAttribute('title', `Folder: ${this.getFolderPathLabel(folder.id)}`);
            badge.appendChild(
              el('span', {
                className: 'rgi-ws-mini-dot',
                style: { backgroundColor: folder.color },
              })
            );
            badge.appendChild(el('span', { className: 'rgi-recent-folder-badge-name', text: folder.name }));
          } else if (badge) {
            badge.remove();
          }
        }

        if (!inSelectionMode && !conv.rowEl.classList.contains('rgi-row-in-folder-hidden')) {
          conv.rowEl.dataset.rgiDragConvId = conv.id;
          conv.rowEl.setAttribute('draggable', 'true');
        } else {
          delete conv.rowEl.dataset.rgiDragConvId;
          conv.rowEl.removeAttribute('draggable');
        }
      }

      if (titlesUpdated) {
        this.saveStore();
      }
    }

    // ---- Vertical Sidebar Mounting ----

    isVerticalFlowContainer(container) {
      if (!container || !container.isConnected) return false;
      const style = window.getComputedStyle(container);
      if (style.display === 'flex' || style.display === 'inline-flex') {
        return style.flexDirection === 'column' || style.flexDirection === 'column-reverse';
      }
      if (style.display === 'grid' || style.display === 'inline-grid') {
        return false;
      }
      return true;
    }

    resolveMountPoint(sidebar) {
      const candidates = [];

      const convListTag = sidebar.querySelector('conversations-list');
      if (convListTag && !sel.isOwnedByExtension(convListTag)) {
        candidates.push(convListTag);
      }

      const recentHeader = sel.findRecentHeader(sidebar);
      if (recentHeader) {
        const headerParent = recentHeader.parentElement;
        if (
          headerParent &&
          headerParent !== sidebar &&
          !headerParent.querySelector('[data-test-id="conversation"], .conversation-items-container')
        ) {
          candidates.push(headerParent);
        }
        candidates.push(recentHeader);
      }

      const listContainer = sel.findConversationsListContainer(sidebar);
      if (listContainer && !sel.isOwnedByExtension(listContainer)) {
        candidates.push(listContainer);
      }

      for (const anchor of candidates) {
        let target = anchor;
        let parent = target.parentElement;
        while (parent && sidebar.contains(parent) && !this.isVerticalFlowContainer(parent)) {
          target = parent;
          parent = target.parentElement;
        }
        if (parent && sidebar.contains(parent) && this.isVerticalFlowContainer(parent)) {
          return { parent, beforeNode: target };
        }
      }

      if (listContainer && this.isVerticalFlowContainer(listContainer)) {
        const firstNonOwned =
          Array.from(listContainer.children).find((ch) => !sel.isOwnedByExtension(ch)) || null;
        return { parent: listContainer, beforeNode: firstNonOwned };
      }

      return null;
    }

    ensureSectionMounted(sidebar) {
      if (!this.sectionEl) {
        this.sectionEl = el('section', {
          className: 'rgi-folders-section',
          attrs: { 'aria-label': 'Folders' },
          dataset: { rgiOwned: 'true' },
        });
      }

      const mount = this.resolveMountPoint(sidebar);
      if (!mount) {
        if (this.sectionEl.isConnected) {
          this.sectionEl.remove();
        }
        return false;
      }

      const alreadyInPlace =
        this.sectionEl.isConnected &&
        this.sectionEl.parentElement === mount.parent &&
        (mount.beforeNode
          ? this.sectionEl.nextElementSibling === mount.beforeNode
          : this.sectionEl === mount.parent.firstElementChild);

      if (!alreadyInPlace) {
        mount.parent.insertBefore(this.sectionEl, mount.beforeNode);
      }
      return true;
    }

    // ---- Notion-Style Badge Renderer (supports Filled / Soft / Outline + Auto Initial / Vector SVG / Emoji) ----

    buildFolderBadge(folder, depth = 0, size = 'sm') {
      const iconVal = folder.icon || '';
      const color = folder.color || FOLDER_COLORS[0].hex;
      const styleMode = folder.badgeStyle || 'filled';
      const isLarge = size === 'lg';
      const svgSize = isLarge ? 18 : depth === 0 ? 12 : 12;

      const isSvg = iconVal.startsWith('svg:') && VECTOR_ICON_MAP.has(iconVal.slice(4));
      const isCustomEmoji = Boolean(iconVal && !isSvg);

      // Subfolders with no custom icon and default filled style render as crisp tinted folder icon
      if (depth > 0 && !iconVal && !isLarge) {
        if (styleMode === 'filled') {
          return el(
            'span',
            {
              className: 'rgi-sub-folder-icon',
              style: { color },
              attrs: { 'aria-hidden': 'true' },
            },
            [svgIcon(ICONS.folder, 15)]
          );
        }
      }

      const badgeClass = isLarge ? 'rgi-ws-preview-badge' : 'rgi-ws-badge';
      const inlineStyle = {};
      if (isCustomEmoji) {
        if (styleMode === 'filled') {
          inlineStyle.backgroundColor = `${color}28`;
          inlineStyle.border = `1px solid ${color}55`;
        } else if (styleMode === 'soft') {
          inlineStyle.backgroundColor = `${color}1a`;
          inlineStyle.border = '1px solid transparent';
        } else {
          inlineStyle.backgroundColor = 'transparent';
          inlineStyle.border = `1.5px solid ${color}`;
        }
      } else if (styleMode === 'soft') {
        inlineStyle.backgroundColor = `${color}22`;
        inlineStyle.color = color;
        inlineStyle.border = `1px solid ${color}40`;
      } else if (styleMode === 'outline') {
        inlineStyle.backgroundColor = 'transparent';
        inlineStyle.color = color;
        inlineStyle.border = `1.5px solid ${color}`;
      } else {
        inlineStyle.backgroundColor = color;
        inlineStyle.color = '#ffffff';
        inlineStyle.border = '1px solid transparent';
      }

      const children = [];
      let extraClass = '';
      if (isSvg) {
        children.push(svgIcon(VECTOR_ICON_MAP.get(iconVal.slice(4)), svgSize));
      } else if (isCustomEmoji) {
        extraClass = isLarge ? ' rgi-ws-preview-emoji' : ' rgi-ws-badge-emoji';
        children.push(iconVal);
      } else if (depth > 0) {
        children.push(svgIcon(ICONS.folder, svgSize));
      } else {
        children.push(folderInitial(folder.name));
      }

      return el(
        'span',
        {
          className: `${badgeClass}${extraClass}`,
          style: inlineStyle,
          attrs: { 'aria-hidden': 'true' },
        },
        children
      );
    }

    // ---- Recursive Notion-Inspired Sidebar Tree ----

    renderSection() {
      if (!this.sectionEl) return;
      this.sectionEl.textContent = '';

      const st = this.state;
      const inSelectionMode = Boolean(root.features?.bulkDelete?.selectionMode);
      const isDeleting = Boolean(root.features?.bulkDelete?.isDeleting);
      const currentInfo = sel.getCurrentConversationInfo();
      const activeKey = currentInfo ? canonicalKey(currentInfo.id) : null;
      const rootFolders = this.getChildFolders(null);

      const headerEl = el('div', {
        className: 'rgi-ws-section-header',
        dataset: { rgiOwned: 'true' },
      });

      // Allow dropping a subfolder onto the "Folders" header to promote it to top-level
      headerEl.addEventListener('dragover', (e) => {
        if (!this.activeDrag || this.activeDrag.kind !== 'folder') return;
        if (!this.canMoveFolderUnder(this.activeDrag.folderId, null)) return;
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
        headerEl.classList.add('rgi-drop-target-hover');
      });
      headerEl.addEventListener('dragleave', (e) => {
        if (!headerEl.contains(e.relatedTarget)) {
          headerEl.classList.remove('rgi-drop-target-hover');
        }
      });
      headerEl.addEventListener('drop', (e) => {
        if (!this.activeDrag || this.activeDrag.kind !== 'folder') return;
        e.preventDefault();
        e.stopPropagation();
        headerEl.classList.remove('rgi-drop-target-hover');
        const dragged = this.activeDrag;
        this.activeDrag = null;
        this.clearDragVisuals();
        if (this.canMoveFolderUnder(dragged.folderId, null)) {
          this.moveFolderToParent(dragged.folderId, null);
        }
      });

      const leftGroup = el('div', { className: 'rgi-ws-header-left' });

      // In Selection Mode, show a master folder checkbox right on the Folders header
      if (inSelectionMode && st.folders.length > 0) {
        const selectedCount = this.getSelectedFolderIds().length;
        const allFoldersSelected = selectedCount === st.folders.length;
        const someFoldersSelected = selectedCount > 0 && !allFoldersSelected;
        const ariaState = allFoldersSelected ? 'true' : someFoldersSelected ? 'mixed' : 'false';

        leftGroup.appendChild(
          el(
            'button',
            {
              className: `rgi-checkbox rgi-checkbox-sm${
                allFoldersSelected ? ' rgi-checked' : someFoldersSelected ? ' rgi-mixed' : ''
              }`,
              attrs: {
                type: 'button',
                role: 'checkbox',
                'aria-checked': ariaState,
                'aria-label': allFoldersSelected ? 'Deselect all folders' : 'Select all folders',
                title: allFoldersSelected ? 'Deselect all folders' : 'Select all folders for bulk delete',
                disabled: isDeleting,
              },
              events: {
                click: (e) => {
                  e.stopPropagation();
                  if (allFoldersSelected) {
                    this.clearFolderSelection();
                  } else {
                    this.selectAllFolders();
                  }
                },
              },
            },
            [svgIcon(allFoldersSelected ? ICONS.check : ICONS.minus, 12)]
          )
        );
      }

      leftGroup.appendChild(
        el(
          'button',
          {
            className: 'rgi-ws-section-title-btn',
            attrs: {
              type: 'button',
              'aria-expanded': String(!st.sectionCollapsed),
            },
            events: {
              click: () => {
                st.sectionCollapsed = !st.sectionCollapsed;
                this.saveStore();
                this.renderSection();
              },
            },
          },
          [
            svgIcon(st.sectionCollapsed ? ICONS.chevronRight : ICONS.chevronDown, 14),
            el('span', { className: 'rgi-ws-section-label', text: 'Folders' }),
          ]
        )
      );

      headerEl.appendChild(leftGroup);

      if (!inSelectionMode) {
        headerEl.appendChild(
          el(
            'button',
            {
              className: 'rgi-ws-action-btn rgi-ws-header-add',
              attrs: {
                type: 'button',
                title: 'New folder',
                'aria-label': 'Create new folder',
              },
              events: {
                click: (e) => {
                  e.stopPropagation();
                  this.openFolderEditorModal(null, null);
                },
              },
            },
            [svgIcon(ICONS.plus, 15)]
          )
        );
      } else if (this.getSelectedFolderIds().length > 0) {
        headerEl.appendChild(
          el('span', {
            className: 'rgi-count-pill',
            text: `${this.getSelectedFolderIds().length}/${st.folders.length}`,
          })
        );
      }

      this.sectionEl.appendChild(headerEl);

      if (st.sectionCollapsed) return;

      const body = el('div', { className: 'rgi-ws-tree' });

      if (rootFolders.length === 0) {
        body.appendChild(
          el(
            'button',
            {
              className: 'rgi-ws-empty-btn',
              attrs: { type: 'button' },
              events: { click: () => this.openFolderEditorModal(null, null) },
            },
            [svgIcon(ICONS.plus, 14), el('span', { text: 'New folder' })]
          )
        );
        this.sectionEl.appendChild(body);
        return;
      }

      for (const folder of rootFolders) {
        body.appendChild(this.renderFolderNode(folder, 0, activeKey, inSelectionMode, isDeleting));
      }

      this.sectionEl.appendChild(body);
    }

    renderFolderNode(folder, depth, activeKey, inSelectionMode, isDeleting) {
      const childFolders = this.getChildFolders(folder.id);
      const directItems = this.getDirectItemsInFolder(folder.id);
      const totalCount = this.getRecursiveItemCount(folder.id);
      const isPendingTarget = this.pendingNewChat?.folderId === folder.id;
      const isSelected = inSelectionMode && this.selectedFolderIds.has(folder.id);
      const hasOwnInstructions = Boolean(folder.instructions && folder.instructions.trim());
      const canAddSubfolder = depth < MAX_DEPTH;

      const nodeEl = el('div', {
        className: `rgi-ws-node rgi-ws-depth-${depth}${isPendingTarget ? ' rgi-ws-node-pending' : ''}`,
        dataset: { rgiOwned: 'true', rgiFolderId: folder.id },
      });

      const chevronBtn = el(
        'button',
        {
          className: 'rgi-ws-chevron-btn',
          attrs: {
            type: 'button',
            title: folder.collapsed ? 'Expand folder' : 'Collapse folder',
            'aria-label': folder.collapsed ? `Expand ${folder.name}` : `Collapse ${folder.name}`,
          },
          events: {
            click: (e) => {
              e.stopPropagation();
              folder.collapsed = !folder.collapsed;
              this.saveStore();
              this.renderSection();
            },
          },
        },
        [svgIcon(folder.collapsed ? ICONS.chevronRight : ICONS.chevronDown, 14)]
      );

      const selectCheckBtn = inSelectionMode
        ? el(
            'button',
            {
              className: `rgi-checkbox rgi-checkbox-sm${isSelected ? ' rgi-checked' : ''}`,
              attrs: {
                type: 'button',
                role: 'checkbox',
                'aria-checked': String(isSelected),
                'aria-label': `Select folder "${folder.name}"`,
                disabled: isDeleting,
              },
              events: {
                click: (e) => {
                  e.stopPropagation();
                  if (!isDeleting) this.toggleFolderSelection(folder.id);
                },
              },
            },
            [svgIcon(ICONS.check, 12)]
          )
        : null;

      const rowEl = el(
        'div',
        {
          className: `rgi-ws-row${depth === 0 ? ' rgi-ws-row-root' : ' rgi-ws-row-sub'}${
            isSelected ? ' rgi-ws-row-selected' : ''
          }${inSelectionMode ? ' rgi-ws-row-selecting' : ''}`,
          attrs: {
            role: 'button',
            tabindex: '0',
            draggable: inSelectionMode ? 'false' : 'true',
            'aria-expanded': String(!folder.collapsed),
            title: hasOwnInstructions
              ? `${folder.name} (has default instructions)`
              : folder.name,
          },
          dataset: { rgiOwned: 'true', rgiDragFolderId: folder.id },
          events: {
            click: () => {
              if (inSelectionMode) {
                if (!isDeleting) this.toggleFolderSelection(folder.id);
                return;
              }
              folder.collapsed = !folder.collapsed;
              this.saveStore();
              this.renderSection();
            },
            keydown: (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (inSelectionMode) {
                  if (!isDeleting) this.toggleFolderSelection(folder.id);
                  return;
                }
                folder.collapsed = !folder.collapsed;
                this.saveStore();
                this.renderSection();
              }
            },
          },
        },
        [
          chevronBtn,
          selectCheckBtn,
          this.buildFolderBadge(folder, depth, 'sm'),
          el('span', { className: 'rgi-ws-name', text: folder.name }),
          !inSelectionMode && hasOwnInstructions
            ? el(
                'span',
                {
                  className: 'rgi-ws-inst-dot',
                  attrs: { title: 'Has local default instructions', 'aria-hidden': 'true' },
                },
                [svgIcon(ICONS.note, 11)]
              )
            : null,
          totalCount > 0
            ? el('span', { className: 'rgi-ws-count', text: String(totalCount) })
            : null,
          !inSelectionMode
            ? el('div', { className: 'rgi-ws-actions' }, [
                el(
                  'button',
                  {
                    className: 'rgi-ws-action-btn',
                    attrs: {
                      type: 'button',
                      title: `New chat in "${folder.name}"`,
                      'aria-label': `New chat in ${folder.name}`,
                    },
                    events: {
                      click: (e) => {
                        e.stopPropagation();
                        this.startNewChatInFolder(folder.id);
                      },
                    },
                  },
                  [svgIcon(ICONS.plus, 14)]
                ),
                canAddSubfolder
                  ? el(
                      'button',
                      {
                        className: 'rgi-ws-action-btn',
                        attrs: {
                          type: 'button',
                          title: `New subfolder in "${folder.name}"`,
                          'aria-label': `New subfolder in ${folder.name}`,
                        },
                        events: {
                          click: (e) => {
                            e.stopPropagation();
                            this.openFolderEditorModal(null, folder.id);
                          },
                        },
                      },
                      [svgIcon(ICONS.newFolder, 13)]
                    )
                  : null,
                el(
                  'button',
                  {
                    className: 'rgi-ws-action-btn',
                    attrs: {
                      type: 'button',
                      title: `Edit "${folder.name}"`,
                      'aria-label': `Edit ${folder.name}`,
                    },
                    events: {
                      click: (e) => {
                        e.stopPropagation();
                        this.openFolderEditorModal(folder);
                      },
                    },
                  },
                  [svgIcon(ICONS.more, 14)]
                ),
              ])
            : null,
        ]
      );

      // Drag-over & drop directly on this folder row (accepts both chats AND folders)
      rowEl.addEventListener('dragover', (e) => {
        if (!this.activeDrag || inSelectionMode) return;
        if (this.activeDrag.kind === 'folder' && !this.canMoveFolderUnder(this.activeDrag.folderId, folder.id)) {
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
        rowEl.classList.add('rgi-drop-target-hover');
      });
      rowEl.addEventListener('dragleave', (e) => {
        if (!rowEl.contains(e.relatedTarget)) {
          rowEl.classList.remove('rgi-drop-target-hover');
        }
      });
      rowEl.addEventListener('drop', (e) => {
        if (!this.activeDrag || inSelectionMode) return;
        e.preventDefault();
        e.stopPropagation();
        rowEl.classList.remove('rgi-drop-target-hover');
        const dragged = this.activeDrag;
        this.activeDrag = null;
        this.clearDragVisuals();

        if (dragged.kind === 'folder') {
          if (this.canMoveFolderUnder(dragged.folderId, folder.id)) {
            this.moveFolderToParent(dragged.folderId, folder.id);
          }
          return;
        }
        if (dragged.kind === 'chat') {
          if (dragged.fromFolderId === folder.id) return;
          this.assignConversationsToFolder([dragged], folder.id);
        }
      });

      nodeEl.appendChild(rowEl);

      if (!folder.collapsed) {
        const childrenWrap = el('div', { className: 'rgi-ws-children' });

        for (const sub of childFolders) {
          childrenWrap.appendChild(
            this.renderFolderNode(sub, depth + 1, activeKey, inSelectionMode, isDeleting)
          );
        }

        for (const item of directItems) {
          const isActive = activeKey && activeKey === item.key;
          const chatRow = el(
            'div',
            {
              className: `rgi-ws-chat${isActive ? ' rgi-ws-chat-active' : ''}`,
              attrs: {
                role: 'button',
                tabindex: '0',
                draggable: inSelectionMode ? 'false' : 'true',
                title: item.title,
              },
              dataset: {
                rgiOwned: 'true',
                rgiChatKey: item.key,
                rgiFolderId: folder.id,
              },
              events: {
                click: () => this.openFiledConversation(item),
                keydown: (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.openFiledConversation(item);
                  }
                },
              },
            },
            [
              svgIcon(ICONS.chat, 13),
              el('span', { className: 'rgi-ws-chat-title', text: item.title }),
              !inSelectionMode
                ? el(
                    'button',
                    {
                      className: 'rgi-ws-action-btn rgi-ws-chat-remove',
                      attrs: {
                        type: 'button',
                        title: 'Remove from folder (returns to Recent)',
                        'aria-label': `Remove ${item.title} from ${folder.name}`,
                      },
                      events: {
                        click: (e) => {
                          e.stopPropagation();
                          this.unfileConversations([item.key]);
                        },
                      },
                    },
                    [svgIcon(ICONS.close, 13)]
                  )
                : null,
            ]
          );
          childrenWrap.appendChild(chatRow);
        }

        if (childFolders.length === 0 && directItems.length === 0) {
          childrenWrap.appendChild(
            el('div', {
              className: 'rgi-ws-empty-hint',
              text: 'Drop chats here or click +',
            })
          );
        }

        nodeEl.appendChild(childrenWrap);
      }

      return nodeEl;
    }

    // ---- Folder & Conversation CRUD operations ----

    openFiledConversation(item) {
      this.cancelPendingNewChat();
      const live = sel.findConversationById(item.id, { includeHiddenByFolders: true });
      if (live && live.linkEl && live.linkEl.isConnected) {
        live.linkEl.click();
        return;
      }
      window.location.assign(sel.buildConversationUrl(item.rawId || item.key));
    }

    async moveFolderToParent(folderId, newParentId) {
      if (!this.canMoveFolderUnder(folderId, newParentId)) return false;
      const folder = this.getFolderById(folderId);
      if (!folder) return false;
      folder.parentId = newParentId || null;
      if (newParentId) {
        this.expandAncestors(newParentId);
      }
      await this.saveStore();
      this.syncUI();
      if (newParentId) {
        const parent = this.getFolderById(newParentId);
        showToast(`Moved "${folder.name}" into "${parent?.name || 'folder'}".`, 'success');
      } else {
        showToast(`Moved "${folder.name}" to top-level folders.`, 'success');
      }
      return true;
    }

    async assignConversationsToFolder(conversations, folderId) {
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
          url: conv.url || sel.buildConversationUrl(rawId),
          addedAt: now + count,
        };
        count += 1;
      }

      if (count > 0) {
        this.expandAncestors(folder.id);
        await this.saveStore();
        this.syncUI();
        root.features?.bulkDelete?.scheduleSync?.();
        const label = this.getFolderPathLabel(folder.id);
        showToast(
          count === 1
            ? `Moved to "${label}".`
            : `Moved ${count} conversations to "${label}".`,
          'success'
        );
      }
      return count;
    }

    async unfileConversations(keysOrIds) {
      if (!Array.isArray(keysOrIds) || keysOrIds.length === 0) return 0;
      let removed = 0;
      for (const id of keysOrIds) {
        const key = canonicalKey(id);
        if (this.state.items[key]) {
          delete this.state.items[key];
          removed += 1;
        }
      }
      if (removed > 0) {
        await this.saveStore();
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
      if (!Array.isArray(deletedIds) || deletedIds.length === 0) return;
      let changed = false;
      for (const id of deletedIds) {
        const key = canonicalKey(id);
        if (this.state.items[key]) {
          delete this.state.items[key];
          changed = true;
        }
      }
      if (changed) {
        await this.saveStore();
        this.scheduleSync();
      }
    }

    async deleteFolder(folderId) {
      const folder = this.getFolderById(folderId);
      if (!folder) return;

      const res = await this.bulkDeleteFolders([folderId]);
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

    // ---- Drag & Drop ----

    clearDragVisuals() {
      document.documentElement.classList.remove('rgi-dragging-chat');
      document.querySelectorAll('.rgi-drop-target-hover').forEach((node) => {
        node.classList.remove('rgi-drop-target-hover');
      });
    }

    _onDragStart(event) {
      if (!this.isEnabled()) return;
      if (root.features?.bulkDelete?.selectionMode) return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      const folderChat = target.closest('.rgi-ws-chat[data-rgi-chat-key]');
      if (folderChat) {
        const key = folderChat.dataset.rgiChatKey;
        const item = this.state.items[key];
        if (!item) return;
        this.activeDrag = {
          kind: 'chat',
          key: item.key,
          id: item.id,
          rawId: item.rawId,
          title: item.title,
          url: item.url,
          fromFolderId: item.folderId,
        };
        if (event.dataTransfer) {
          event.dataTransfer.effectAllowed = 'move';
          event.dataTransfer.setData('text/plain', item.title);
        }
        document.documentElement.classList.add('rgi-dragging-chat');
        return;
      }

      const folderRow = target.closest('.rgi-ws-row[data-rgi-drag-folder-id]');
      if (folderRow) {
        const folderId = folderRow.dataset.rgiDragFolderId;
        const folder = this.getFolderById(folderId);
        if (!folder) return;
        this.activeDrag = {
          kind: 'folder',
          folderId: folder.id,
        };
        if (event.dataTransfer) {
          event.dataTransfer.effectAllowed = 'move';
          event.dataTransfer.setData('text/plain', folder.name);
        }
        document.documentElement.classList.add('rgi-dragging-chat');
        return;
      }

      const recentRow = target.closest('[data-rgi-drag-conv-id]');
      if (recentRow) {
        const convId = recentRow.dataset.rgiDragConvId;
        const conv = sel.findConversationById(convId, { includeHiddenByFolders: true });
        if (!conv) return;
        const key = canonicalKey(conv.id);
        const existing = this.state.items[key];
        this.activeDrag = {
          kind: 'chat',
          key,
          id: conv.id,
          rawId: conv.rawId,
          title: conv.title,
          url: conv.url || sel.buildConversationUrl(conv.rawId),
          fromFolderId: existing ? existing.folderId : null,
        };
        if (event.dataTransfer) {
          event.dataTransfer.effectAllowed = 'move';
          event.dataTransfer.setData('text/plain', conv.title);
        }
        document.documentElement.classList.add('rgi-dragging-chat');
      }
    }

    _onDragEnd() {
      this.activeDrag = null;
      this.clearDragVisuals();
    }

    _onDragOverRecent(event) {
      if (!this.activeDrag || this.activeDrag.kind !== 'chat' || !this.activeDrag.fromFolderId) {
        return;
      }
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('.rgi-folders-section')) return;
      const recentZone = target.closest('conversations-list, [data-test-id="all-conversations"], .conversations-container');
      if (!recentZone) return;
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
    }

    _onDropRecent(event) {
      if (!this.activeDrag || this.activeDrag.kind !== 'chat' || !this.activeDrag.fromFolderId) {
        return;
      }
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('.rgi-folders-section')) return;
      const recentZone = target.closest('conversations-list, [data-test-id="all-conversations"], .conversations-container');
      if (!recentZone) return;
      event.preventDefault();
      const dragged = this.activeDrag;
      this.activeDrag = null;
      this.clearDragVisuals();
      this.unfileConversations([dragged.key]);
    }

    // ---- New chat in folder (+) + Local default instructions ----

    async startNewChatInFolder(folderId) {
      const folder = this.getFolderById(folderId);
      if (!folder) return;

      const knownKeys = new Set(Object.keys(this.state.items));
      const allLive = sel.getConversations({ excludePinned: false, includeHiddenByFolders: true });
      for (const c of allLive) {
        knownKeys.add(canonicalKey(c.id));
      }
      const curInfo = sel.getCurrentConversationInfo();
      if (curInfo) {
        knownKeys.add(canonicalKey(curInfo.id));
      }

      const pending = {
        accountKey: this.accountKey,
        folderId: folder.id,
        startedAt: Date.now(),
        knownKeys: Array.from(knownKeys),
        instructionsApplied: false,
      };
      this.savePendingToSession(pending);
      this.startPendingWatcher();
      this.renderSection();
      this.renderPendingPill();

      if (curInfo) {
        const newChatBtn = sel.findNewChatButton();
        if (newChatBtn) {
          newChatBtn.click();
        } else {
          window.location.assign(`${sel.getAccountPrefix()}/app`);
          return;
        }
      }

      const effective = this.getEffectiveInstructions(folder.id);
      if (effective.text) {
        this.applyFolderInstructionsWhenReady(folder.id);
      } else {
        showToast(`New chat will be saved to "${this.getFolderPathLabel(folder.id)}".`, 'info', 3200);
      }
    }

    async applyFolderInstructionsWhenReady(folderId, force = false) {
      const effective = this.getEffectiveInstructions(folderId);
      if (!effective.text) return;

      await waitFor(() => !sel.getCurrentConversationInfo() && sel.findPromptEditor(), {
        timeoutMs: 3500,
        intervalMs: 80,
      });

      const editor = sel.findPromptEditor();
      if (!editor) return;

      await sleep(120);
      const currentText = (editor.value !== undefined ? editor.value : editor.textContent || '').trim();
      if (!force && currentText.length > 0) {
        return;
      }

      const inserted = sel.insertTextIntoPromptEditor(editor, effective.text);
      if (inserted && this.pendingNewChat && this.pendingNewChat.folderId === folderId) {
        this.pendingNewChat.instructionsApplied = true;
        this.savePendingToSession(this.pendingNewChat);
      }
    }

    startPendingWatcher() {
      if (this.pendingWatcherTimer !== null) return;
      this.pendingWatcherTimer = setInterval(() => {
        if (!this.pendingNewChat) {
          this.stopPendingWatcher();
          return;
        }
        if (Date.now() - this.pendingNewChat.startedAt > PENDING_MAX_AGE_MS) {
          this.cancelPendingNewChat();
          return;
        }
        this.checkPendingNewChatCapture();
      }, 450);
    }

    stopPendingWatcher() {
      if (this.pendingWatcherTimer !== null) {
        clearInterval(this.pendingWatcherTimer);
        this.pendingWatcherTimer = null;
      }
    }

    cancelPendingNewChat() {
      this.stopPendingWatcher();
      this.savePendingToSession(null);
      this.removePendingPill();
      if (this.sectionEl && this.sectionEl.isConnected) {
        this.renderSection();
      }
    }

    checkPendingNewChatCapture() {
      if (!this.pendingNewChat) return;
      const folder = this.getFolderById(this.pendingNewChat.folderId);
      if (!folder) {
        this.cancelPendingNewChat();
        return;
      }

      const currentInfo = sel.getCurrentConversationInfo();
      if (!currentInfo) return;

      const key = canonicalKey(currentInfo.id);
      const known = new Set(this.pendingNewChat.knownKeys || []);
      if (known.has(key)) {
        this.cancelPendingNewChat();
        return;
      }

      const live = sel.findConversationById(currentInfo.id, { includeHiddenByFolders: true });
      const convObj = {
        key,
        id: currentInfo.id,
        rawId: currentInfo.rawId,
        title: live?.title || 'New conversation',
        url: currentInfo.url,
      };

      this.cancelPendingNewChat();
      this.assignConversationsToFolder([convObj], folder.id);
    }

    renderPendingPill() {
      if (!this.isEnabled() || !this.pendingNewChat) {
        this.removePendingPill();
        return;
      }
      const folder = this.getFolderById(this.pendingNewChat.folderId);
      if (!folder) {
        this.cancelPendingNewChat();
        return;
      }

      this.removePendingPill();

      const effective = this.getEffectiveInstructions(folder.id);
      const depth = this.getFolderDepth(folder.id);
      this.pendingPillEl = el(
        'div',
        {
          className: 'rgi-pending-pill',
          attrs: { role: 'status', 'aria-live': 'polite' },
          dataset: { rgiOwned: 'true' },
        },
        [
          this.buildFolderBadge(folder, depth, 'sm'),
          el('span', {
            className: 'rgi-pending-pill-text',
            text: `New chat → ${this.getFolderPathLabel(folder.id)}`,
          }),
          effective.text
            ? el(
                'button',
                {
                  className: 'rgi-pending-pill-btn',
                  attrs: {
                    type: 'button',
                    title: 'Insert local default instructions into the prompt',
                  },
                  events: {
                    click: () => {
                      this.applyFolderInstructionsWhenReady(folder.id, true);
                    },
                  },
                },
                [svgIcon(ICONS.note, 13), el('span', { text: 'Insert instructions' })]
              )
            : null,
          el(
            'button',
            {
              className: 'rgi-icon-btn rgi-pending-pill-close',
              attrs: {
                type: 'button',
                title: 'Cancel auto-filing for this chat',
                'aria-label': 'Cancel new chat in folder',
              },
              events: { click: () => this.cancelPendingNewChat() },
            },
            [svgIcon(ICONS.close, 14)]
          ),
        ]
      );

      document.body.appendChild(this.pendingPillEl);
    }

    removePendingPill() {
      if (this.pendingPillEl && this.pendingPillEl.isConnected) {
        this.pendingPillEl.remove();
      }
      this.pendingPillEl = null;
    }

    // ---- Modals (Rich Folder Editor with 16+ Custom Colors & Icon/Emoji/Style Studio) ----

    closeModal() {
      if (this.modalEl && this.modalEl.isConnected) {
        this.modalEl.remove();
      }
      this.modalEl = null;
    }

    _onKeyDown(event) {
      if (event.key === 'Escape' && this.modalEl && this.modalEl.isConnected) {
        event.preventDefault();
        this.closeModal();
      }
    }

    _onClickExistingRecent(event) {
      if (!this.pendingNewChat) return;
      if (root.features?.bulkDelete?.selectionMode) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('[data-rgi-owned="true"]')) return;
      if (target.closest('[data-test-id="conversation"], .conversation-items-container')) {
        this.cancelPendingNewChat();
      }
    }

    openFolderEditorModal(folder = null, defaultParentId = null, onSaved = null) {
      this.closeModal();
      const isEdit = Boolean(folder);
      const initialParentId = isEdit ? folder.parentId || null : defaultParentId || null;
      const initialParent = this.getFolderById(initialParentId);

      let selectedColor = folder
        ? folder.color
        : initialParent
          ? initialParent.color
          : FOLDER_COLORS[0].hex;
      let selectedParentId = initialParentId;
      let selectedIcon = folder ? folder.icon || '' : '';
      let selectedBadgeStyle = folder ? folder.badgeStyle || 'filled' : 'filled';
      let activeIconTab = selectedIcon && !selectedIcon.startsWith('svg:') ? 'emoji' : 'icons';

      const previewHost = el('div', { className: 'rgi-ws-preview-host' });

      const nameInput = el('input', {
        className: 'rgi-field-input',
        attrs: {
          type: 'text',
          placeholder: selectedParentId ? 'e.g. Frontend, Research…' : 'e.g. Work, Coding, Personal…',
          maxlength: '60',
          required: true,
        },
      });
      nameInput.value = folder ? folder.name : '';

      const customEmojiInput = el('input', {
        className: 'rgi-field-input rgi-emoji-custom-input',
        attrs: {
          type: 'text',
          placeholder: 'Or type any emoji / letter…',
          maxlength: '4',
        },
      });
      customEmojiInput.value = selectedIcon && !selectedIcon.startsWith('svg:') ? selectedIcon : '';

      const refreshPreview = () => {
        previewHost.textContent = '';
        const draftFolder = {
          name: nameInput.value || 'Folder',
          icon: selectedIcon,
          color: selectedColor,
          badgeStyle: selectedBadgeStyle,
        };
        previewHost.appendChild(this.buildFolderBadge(draftFolder, selectedParentId ? 1 : 0, 'lg'));
      };

      nameInput.addEventListener('input', refreshPreview);

      // ---- Rich Color Picker (16 curated swatches + native custom color picker) ----
      const swatchesWrap = el('div', {
        className: 'rgi-color-grid',
        attrs: { role: 'radiogroup', 'aria-label': 'Folder color' },
      });
      const swatchBtns = [];

      const customColorInput = el('input', {
        className: 'rgi-color-native-input',
        attrs: {
          type: 'color',
          value: selectedColor,
          title: 'Pick any custom color',
          'aria-label': 'Custom color',
        },
      });
      customColorInput.value = selectedColor;

      const customColorLabel = el(
        'label',
        {
          className: 'rgi-color-swatch rgi-color-custom-btn',
          attrs: { title: 'Custom color…' },
        },
        [svgIcon(ICONS.pipette, 13), customColorInput]
      );

      const syncColorSelection = () => {
        let matchedPreset = false;
        for (const entry of swatchBtns) {
          const active = entry.hex.toLowerCase() === selectedColor.toLowerCase();
          if (active) matchedPreset = true;
          entry.btn.classList.toggle('rgi-selected', active);
          entry.btn.setAttribute('aria-checked', String(active));
        }
        customColorInput.value = selectedColor;
        customColorLabel.classList.toggle('rgi-selected', !matchedPreset);
        if (!matchedPreset) {
          customColorLabel.style.backgroundColor = selectedColor;
          customColorLabel.style.color = '#ffffff';
        } else {
          customColorLabel.style.backgroundColor = '';
          customColorLabel.style.color = '';
        }
        refreshPreview();
      };

      for (const c of FOLDER_COLORS) {
        const btn = el('button', {
          className: 'rgi-color-swatch',
          attrs: {
            type: 'button',
            role: 'radio',
            'aria-checked': 'false',
            'aria-label': c.name,
            title: c.name,
          },
          style: { backgroundColor: c.hex },
          events: {
            click: () => {
              selectedColor = c.hex;
              syncColorSelection();
            },
          },
        });
        swatchBtns.push({ hex: c.hex, btn });
        swatchesWrap.appendChild(btn);
      }

      customColorInput.addEventListener('input', () => {
        selectedColor = customColorInput.value;
        syncColorSelection();
      });
      swatchesWrap.appendChild(customColorLabel);

      // ---- Rich Icon Studio (Tabs: Vector Icons | Emojis + Badge Style pills) ----
      const iconPanelBody = el('div', { className: 'rgi-icon-panel-body' });

      const stylePillsWrap = el('div', { className: 'rgi-style-pills' });
      const stylePillBtns = [];
      for (const st of BADGE_STYLES) {
        const pill = el('button', {
          className: 'rgi-style-pill',
          text: st.label,
          attrs: { type: 'button' },
          events: {
            click: () => {
              selectedBadgeStyle = st.id;
              syncStylePills();
              refreshPreview();
            },
          },
        });
        stylePillBtns.push({ id: st.id, btn: pill });
        stylePillsWrap.appendChild(pill);
      }
      const syncStylePills = () => {
        for (const p of stylePillBtns) {
          p.btn.classList.toggle('rgi-active', p.id === selectedBadgeStyle);
        }
      };

      const tabIconsBtn = el('button', {
        className: 'rgi-icon-tab',
        text: 'Icons',
        attrs: { type: 'button' },
        events: {
          click: () => {
            activeIconTab = 'icons';
            renderIconPanel();
          },
        },
      });
      const tabEmojiBtn = el('button', {
        className: 'rgi-icon-tab',
        text: 'Emojis',
        attrs: { type: 'button' },
        events: {
          click: () => {
            activeIconTab = 'emoji';
            renderIconPanel();
          },
        },
      });

      const iconHeaderRow = el('div', { className: 'rgi-icon-studio-head' }, [
        el('div', { className: 'rgi-icon-tabs' }, [tabIconsBtn, tabEmojiBtn]),
        stylePillsWrap,
      ]);

      const renderIconPanel = () => {
        tabIconsBtn.classList.toggle('rgi-active', activeIconTab === 'icons');
        tabEmojiBtn.classList.toggle('rgi-active', activeIconTab === 'emoji');
        iconPanelBody.textContent = '';

        if (activeIconTab === 'icons') {
          const grid = el('div', { className: 'rgi-icon-grid' });

          // "Auto" (letter initial / default folder) button
          grid.appendChild(
            el('button', {
              className: `rgi-icon-choice rgi-icon-choice-auto${selectedIcon === '' ? ' rgi-selected' : ''}`,
              text: 'Aa',
              attrs: {
                type: 'button',
                title: 'Automatic initial',
                'aria-label': 'Automatic initial',
              },
              events: {
                click: () => {
                  selectedIcon = '';
                  customEmojiInput.value = '';
                  renderIconPanel();
                  refreshPreview();
                },
              },
            })
          );

          for (const vi of VECTOR_ICONS) {
            const val = `svg:${vi.id}`;
            grid.appendChild(
              el(
                'button',
                {
                  className: `rgi-icon-choice${selectedIcon === val ? ' rgi-selected' : ''}`,
                  attrs: {
                    type: 'button',
                    title: vi.label,
                    'aria-label': vi.label,
                  },
                  events: {
                    click: () => {
                      selectedIcon = val;
                      customEmojiInput.value = '';
                      renderIconPanel();
                      refreshPreview();
                    },
                  },
                },
                [svgIcon(vi.path, 15)]
              )
            );
          }

          iconPanelBody.appendChild(grid);
        } else {
          const grid = el('div', { className: 'rgi-icon-grid' });
          for (const emo of QUICK_EMOJIS) {
            grid.appendChild(
              el('button', {
                className: `rgi-icon-choice rgi-emoji-choice${selectedIcon === emo ? ' rgi-selected' : ''}`,
                text: emo,
                attrs: { type: 'button', title: emo },
                events: {
                  click: () => {
                    selectedIcon = emo;
                    customEmojiInput.value = emo;
                    renderIconPanel();
                    refreshPreview();
                  },
                },
              })
            );
          }
          iconPanelBody.appendChild(grid);
          iconPanelBody.appendChild(customEmojiInput);
        }
      };

      customEmojiInput.addEventListener('input', () => {
        selectedIcon = sanitizeIconValue(customEmojiInput.value);
        refreshPreview();
      });

      // ---- Parent folder selector ----
      const parentSelect = el('select', { className: 'rgi-field-input rgi-field-select' });
      const rootOpt = el('option', { text: 'Top-level folder' });
      rootOpt.value = '';
      parentSelect.appendChild(rootOpt);

      const subtreeHeight = isEdit ? this.getMaxSubtreeHeight(folder.id) : 0;
      for (const { folder: candidate, depth } of this.getFlattenedTree()) {
        if (isEdit && this.isDescendant(candidate.id, folder.id)) continue;
        if (depth + 1 + subtreeHeight > MAX_DEPTH) continue;
        const prefix = depth === 0 ? '' : `${'— '.repeat(depth)}`;
        const opt = el('option', { text: `${prefix}${candidate.name}` });
        opt.value = candidate.id;
        parentSelect.appendChild(opt);
      }
      parentSelect.value = selectedParentId || '';

      const instHint = el('span', { className: 'rgi-field-hint' });
      const updateInstHint = () => {
        if (selectedParentId) {
          const inherited = this.getEffectiveInstructions(selectedParentId);
          if (inherited.sourceFolder) {
            instHint.textContent = `Stored locally. Leave blank to inherit instructions from "${inherited.sourceFolder.name}".`;
            return;
          }
        }
        instHint.textContent =
          'Stored locally. Pre-fills your prompt when clicking + on this folder (subfolders inherit automatically).';
      };

      parentSelect.addEventListener('change', () => {
        selectedParentId = parentSelect.value || null;
        refreshPreview();
        updateInstHint();
      });

      const instructionsArea = el('textarea', {
        className: 'rgi-field-textarea',
        attrs: {
          rows: '3',
          maxlength: '4000',
          placeholder: 'Optional: context or prompt instructions to pre-fill when starting a new chat…',
        },
      });
      instructionsArea.value = folder ? folder.instructions || '' : '';

      syncStylePills();
      syncColorSelection();
      renderIconPanel();
      updateInstHint();

      const errorMsg = el('div', { className: 'rgi-field-error' });

      const submit = async () => {
        const trimmedName = nameInput.value.trim();
        if (!trimmedName) {
          errorMsg.textContent = 'Please enter a folder name.';
          nameInput.focus();
          return;
        }
        const trimmedIcon = sanitizeIconValue(selectedIcon);
        const trimmedInst = instructionsArea.value.trim();
        const nextParentId = parentSelect.value || null;

        let savedFolder;
        if (isEdit) {
          folder.name = trimmedName;
          folder.icon = trimmedIcon;
          folder.badgeStyle = selectedBadgeStyle;
          folder.color = selectedColor;
          folder.instructions = trimmedInst;
          if (nextParentId !== (folder.parentId || null) && this.canMoveFolderUnder(folder.id, nextParentId)) {
            folder.parentId = nextParentId;
          }
          savedFolder = folder;
        } else {
          savedFolder = {
            id: generateFolderId(),
            parentId: nextParentId,
            name: trimmedName,
            icon: trimmedIcon,
            badgeStyle: selectedBadgeStyle,
            color: selectedColor,
            instructions: trimmedInst,
            collapsed: false,
            createdAt: Date.now(),
          };
          this.state.folders.push(savedFolder);
        }

        if (savedFolder.parentId) {
          this.expandAncestors(savedFolder.parentId);
        }
        this.state.sectionCollapsed = false;

        await this.saveStore();
        this.closeModal();
        this.syncUI();
        showToast(
          isEdit
            ? `Updated "${savedFolder.name}".`
            : `Created ${savedFolder.parentId ? 'subfolder' : 'folder'} "${savedFolder.name}".`,
          'success'
        );
        if (typeof onSaved === 'function') {
          onSaved(savedFolder);
        }
      };

      const identityRow = el('div', { className: 'rgi-identity-row' }, [
        previewHost,
        el('label', { className: 'rgi-field rgi-field-grow' }, [
          el('span', { className: 'rgi-field-label', text: 'Folder name' }),
          nameInput,
        ]),
      ]);

      const form = el(
        'form',
        {
          className: 'rgi-modal-form',
          events: {
            submit: (e) => {
              e.preventDefault();
              submit();
            },
          },
        },
        [
          identityRow,
          el('div', { className: 'rgi-field' }, [
            el('span', { className: 'rgi-field-label', text: 'Color' }),
            swatchesWrap,
          ]),
          el('div', { className: 'rgi-field' }, [
            el('span', { className: 'rgi-field-label', text: 'Icon & badge style' }),
            el('div', { className: 'rgi-icon-studio' }, [iconHeaderRow, iconPanelBody]),
          ]),
          this.state.folders.length > 0
            ? el('label', { className: 'rgi-field' }, [
                el('span', { className: 'rgi-field-label', text: 'Location' }),
                parentSelect,
              ])
            : null,
          el('label', { className: 'rgi-field' }, [
            el('span', { className: 'rgi-field-label', text: 'Local default instructions (optional)' }),
            instructionsArea,
            instHint,
          ]),
          errorMsg,
        ]
      );

      const leftActions = [];
      if (isEdit) {
        leftActions.push(
          el(
            'button',
            {
              className: 'rgi-btn rgi-btn-danger-ghost',
              attrs: {
                type: 'button',
                title: 'Deletes only the folder — chats return safely to Recent',
              },
              events: {
                click: async () => {
                  await this.deleteFolder(folder.id);
                  this.closeModal();
                },
              },
            },
            [svgIcon(ICONS.trash, 14), el('span', { text: 'Delete' })]
          )
        );
      }

      const cancelBtn = el('button', {
        className: 'rgi-btn rgi-btn-secondary',
        text: 'Cancel',
        attrs: { type: 'button' },
        events: { click: () => this.closeModal() },
      });

      const saveBtn = el('button', {
        className: 'rgi-btn rgi-btn-primary',
        text: isEdit ? 'Save' : 'Create',
        attrs: { type: 'button' },
        events: { click: submit },
      });

      const modalHeading = isEdit
        ? folder.parentId
          ? 'Edit subfolder'
          : 'Edit folder'
        : initialParentId
          ? 'New subfolder'
          : 'New folder';

      const dialog = el(
        'div',
        {
          className: 'rgi-modal rgi-modal-folder',
          attrs: {
            role: 'dialog',
            'aria-modal': 'true',
            'aria-labelledby': 'rgi-folder-modal-title',
          },
          dataset: { rgiOwned: 'true' },
          events: { click: (e) => e.stopPropagation() },
        },
        [
          el('h2', {
            id: 'rgi-folder-modal-title',
            className: 'rgi-modal-title',
            text: modalHeading,
          }),
          form,
          el('div', { className: 'rgi-modal-actions rgi-modal-actions-split' }, [
            el('div', { className: 'rgi-modal-actions-left' }, leftActions),
            el('div', { className: 'rgi-modal-actions-right' }, [cancelBtn, saveBtn]),
          ]),
        ]
      );

      this.modalEl = el(
        'div',
        {
          className: 'rgi-modal-backdrop',
          dataset: { rgiOwned: 'true' },
          events: { click: () => this.closeModal() },
        },
        [dialog]
      );

      document.body.appendChild(this.modalEl);
      nameInput.focus();
      nameInput.select();
    }

    openMoveModal(conversations, onDone = null) {
      if (!Array.isArray(conversations) || conversations.length === 0) return;
      this.closeModal();

      const count = conversations.length;
      const anyCurrentlyFiled = conversations.some((c) => Boolean(this.state.items[canonicalKey(c.id)]));

      const listEl = el('div', { className: 'rgi-move-list' });

      for (const { folder, depth } of this.getFlattenedTree()) {
        const totalCount = this.getRecursiveItemCount(folder.id);
        listEl.appendChild(
          el(
            'button',
            {
              className: `rgi-move-option${depth > 0 ? ' rgi-move-option-sub' : ''}`,
              style: depth > 0 ? { paddingLeft: `${12 + depth * 18}px` } : undefined,
              attrs: { type: 'button' },
              events: {
                click: async () => {
                  this.closeModal();
                  await this.assignConversationsToFolder(conversations, folder.id);
                  if (typeof onDone === 'function') onDone();
                },
              },
            },
            [
              this.buildFolderBadge(folder, depth, 'sm'),
              el('span', { className: 'rgi-move-option-name', text: folder.name }),
              el('span', { className: 'rgi-ws-count', text: String(totalCount) }),
            ]
          )
        );
      }

      listEl.appendChild(
        el(
          'button',
          {
            className: 'rgi-move-option rgi-move-option-new',
            attrs: { type: 'button' },
            events: {
              click: () => {
                this.openFolderEditorModal(null, null, async (createdFolder) => {
                  await this.assignConversationsToFolder(conversations, createdFolder.id);
                  if (typeof onDone === 'function') onDone();
                });
              },
            },
          },
          [
            svgIcon(ICONS.plus, 15),
            el('span', { className: 'rgi-move-option-name', text: 'New folder or subfolder…' }),
          ]
        )
      );

      if (anyCurrentlyFiled) {
        listEl.appendChild(
          el(
            'button',
            {
              className: 'rgi-move-option rgi-move-option-unfile',
              attrs: { type: 'button' },
              events: {
                click: async () => {
                  this.closeModal();
                  await this.unfileConversations(conversations.map((c) => c.id));
                  if (typeof onDone === 'function') onDone();
                },
              },
            },
            [
              svgIcon(ICONS.unfile, 15),
              el('span', { className: 'rgi-move-option-name', text: 'Remove from folder (return to Recent)' }),
            ]
          )
        );
      }

      const cancelBtn = el('button', {
        className: 'rgi-btn rgi-btn-secondary',
        text: 'Cancel',
        attrs: { type: 'button' },
        events: { click: () => this.closeModal() },
      });

      const dialog = el(
        'div',
        {
          className: 'rgi-modal',
          attrs: {
            role: 'dialog',
            'aria-modal': 'true',
            'aria-labelledby': 'rgi-move-modal-title',
          },
          dataset: { rgiOwned: 'true' },
          events: { click: (e) => e.stopPropagation() },
        },
        [
          el('h2', {
            id: 'rgi-move-modal-title',
            className: 'rgi-modal-title',
            text: `Move ${count} conversation${count > 1 ? 's' : ''}`,
          }),
          el('p', {
            className: 'rgi-modal-desc',
            text: 'Choose a destination folder or subfolder.',
          }),
          listEl,
          el('div', { className: 'rgi-modal-actions' }, [cancelBtn]),
        ]
      );

      this.modalEl = el(
        'div',
        {
          className: 'rgi-modal-backdrop',
          dataset: { rgiOwned: 'true' },
          events: { click: () => this.closeModal() },
        },
        [dialog]
      );

      document.body.appendChild(this.modalEl);
      cancelBtn.focus();
    }
  }

  root.features = root.features || {};
  root.features.folders = new FoldersFeature();
})();
