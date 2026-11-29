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

  const TRASH_STORAGE_KEY = 'regroupini_trash_v1';
  const TOMBSTONE_TTL_MS = 30 * 24 * 60 * 60 * 1000;

  const POLICY_LABELS = {
    '30m': '30 min',
    '1h': '1 hour',
    '1d': '1 day',
    manual: 'Manual',
  };

  function emptyAccountTrash() {
    return {
      folders: [],
      conversations: [],
      tombstones: {
        folders: createSafeMap(),
        conversations: createSafeMap(),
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

  function sanitizeAccountTrash(raw, accKey = 'default') {
    const base = emptyAccountTrash();
    if (!raw || typeof raw !== 'object') return base;

    const seenFolders = new Set();
    if (Array.isArray(raw.folders)) {
      for (const f of raw.folders) {
        if (!f || typeof f !== 'object' || !f.id || !f.name) continue;
        const id = String(f.id);
        if (!isSafeKey(id) || seenFolders.has(id)) continue;
        seenFolders.add(id);
        const trashedAt = Number(f.trashedAt) || Date.now();
        base.folders.push({
          id,
          parentId: f.parentId && isSafeKey(String(f.parentId)) ? String(f.parentId) : null,
          name: String(f.name).trim().slice(0, 60),
          icon: typeof f.icon === 'string' ? sanitizeIconValue(f.icon) : '',
          badgeStyle: sanitizeBadgeStyle(f.badgeStyle, 'filled'),
          color: sanitizeHexColor(f.color, FOLDER_COLORS[0].hex),
          instructions: typeof f.instructions === 'string' ? f.instructions.slice(0, 4000) : '',
          collapsed: Boolean(f.collapsed),
          createdAt: Number(f.createdAt) || trashedAt,
          trashedAt,
          updatedAt: Number(f.updatedAt) || trashedAt,
        });
      }
    }

    const seenConvs = new Set();
    if (Array.isArray(raw.conversations)) {
      for (const c of raw.conversations) {
        if (!c || typeof c !== 'object') continue;
        const key = canonicalKey(c.key || c.id || c.rawId);
        if (!key || seenConvs.has(key)) continue;
        seenConvs.add(key);
        const rawId = String(c.rawId || key).replace(/^c_/, '');
        const trashedAt = Number(c.trashedAt) || Date.now();
        base.conversations.push({
          key,
          id: String(c.id || `href:${rawId}`),
          rawId,
          title: String(c.title || 'Untitled conversation').trim() || 'Untitled conversation',
          url: sel.buildConversationUrl(rawId, accKey),
          originalFolderId: c.originalFolderId && isSafeKey(String(c.originalFolderId)) ? String(c.originalFolderId) : null,
          originalFolderName: c.originalFolderName ? String(c.originalFolderName).slice(0, 180) : null,
          trashedAt,
          updatedAt: Number(c.updatedAt) || trashedAt,
        });
      }
    }

    if (raw.tombstones && typeof raw.tombstones === 'object') {
      base.tombstones.folders = sanitizeTombstoneMap(
        raw.tombstones.folders,
        (k) => (isSafeKey(k) ? k : '')
      );
      base.tombstones.conversations = sanitizeTombstoneMap(
        raw.tombstones.conversations,
        canonicalKey
      );
    }

    return base;
  }

  function formatRemaining(trashedAt, policy) {
    const durationMs = root.settings.TRASH_PURGE_POLICIES[policy];
    if (!durationMs) return 'Manual';
    const rem = trashedAt + durationMs - Date.now();
    if (rem <= 0) return 'Purging soon…';
    const mins = Math.ceil(rem / 60000);
    if (mins < 60) return `${mins}m left`;
    const hours = Math.floor(mins / 60);
    const remMins = mins % 60;
    return remMins > 0 ? `${hours}h ${remMins}m left` : `${hours}h left`;
  }

  class TrashStore {
    constructor() {
      this.allAccountsTrash = createSafeMap();
    }

    get accountKey() {
      return sel.getAccountKey();
    }

    get state() {
      const key = this.accountKey;
      if (!this.allAccountsTrash[key]) {
        this.allAccountsTrash[key] = emptyAccountTrash();
      }
      return this.allAccountsTrash[key];
    }

    getTotalCount() {
      const st = this.state;
      return st.folders.length + st.conversations.length;
    }

    getTrashedKeySet() {
      return new Set(this.state.conversations.map((c) => c.key));
    }

    async load() {
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.local) {
        const init = createSafeMap();
        init[this.accountKey] = emptyAccountTrash();
        this.allAccountsTrash = init;
        return;
      }
      try {
        const res = await api.storage.local.get(TRASH_STORAGE_KEY);
        const raw = res ? res[TRASH_STORAGE_KEY] : null;
        const accounts = raw && typeof raw === 'object' && raw.accounts ? raw.accounts : {};
        const next = createSafeMap();
        for (const [accKey, accState] of Object.entries(accounts)) {
          if (!isSafeKey(accKey)) continue;
          next[accKey] = sanitizeAccountTrash(accState, accKey);
        }
        this.allAccountsTrash = next;
      } catch (err) {
        log('warn', 'Failed to load trash store:', err);
        this.allAccountsTrash = createSafeMap();
      }
    }

    async save(options = {}) {
      const { sync = true } = options;
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.local) return;
      try {
        await api.storage.local.set({
          [TRASH_STORAGE_KEY]: { accounts: this.allAccountsTrash },
        });
      } catch (err) {
        log('warn', 'Failed to save trash store:', err);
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
        if (!Object.prototype.hasOwnProperty.call(changes, TRASH_STORAGE_KEY)) return;
        const raw = changes[TRASH_STORAGE_KEY].newValue;
        const accounts = raw && typeof raw === 'object' && raw.accounts ? raw.accounts : {};
        const next = createSafeMap();
        for (const [accKey, accState] of Object.entries(accounts)) {
          if (!isSafeKey(accKey)) continue;
          next[accKey] = sanitizeAccountTrash(accState, accKey);
        }
        this.allAccountsTrash = next;
        if (typeof onChange === 'function') onChange();
      });
    }

    addItems({ conversations = [], folders = [] }) {
      const now = Date.now();
      const existingFolderIds = new Set(this.state.folders.map((f) => f.id));
      const existingConvKeys = new Set(this.state.conversations.map((c) => c.key));

      let addedFolders = 0;
      for (const f of folders) {
        if (!f || !f.id || !isSafeKey(String(f.id)) || existingFolderIds.has(f.id)) continue;
        existingFolderIds.add(f.id);
        const id = String(f.id);
        this.state.folders.unshift({
          id,
          parentId: f.parentId && isSafeKey(String(f.parentId)) ? String(f.parentId) : null,
          name: String(f.name || 'Folder').trim().slice(0, 60),
          icon: sanitizeIconValue(f.icon || ''),
          badgeStyle: sanitizeBadgeStyle(f.badgeStyle, 'filled'),
          color: sanitizeHexColor(f.color, FOLDER_COLORS[0].hex),
          instructions: typeof f.instructions === 'string' ? f.instructions.slice(0, 4000) : '',
          collapsed: Boolean(f.collapsed),
          createdAt: Number(f.createdAt) || now,
          trashedAt: now,
          updatedAt: now,
        });
        delete this.state.tombstones.folders[id];
        addedFolders += 1;
      }

      let addedConvs = 0;
      for (const c of conversations) {
        const key = canonicalKey(c.key || c.id || c.rawId);
        if (!key || existingConvKeys.has(key)) continue;
        existingConvKeys.add(key);
        const rawId = String(c.rawId || key).replace(/^c_/, '');
        this.state.conversations.unshift({
          key,
          id: c.id || `href:${rawId}`,
          rawId,
          title: (c.title && c.title.trim()) || 'Untitled conversation',
          url: sel.buildConversationUrl(rawId, this.accountKey),
          originalFolderId: c.originalFolderId || null,
          originalFolderName: c.originalFolderName || null,
          trashedAt: now,
          updatedAt: now,
        });
        delete this.state.tombstones.conversations[key];
        addedConvs += 1;
      }

      return { addedFolders, addedConvs };
    }

    takeFolder(folderId) {
      const idx = this.state.folders.findIndex((f) => f.id === folderId);
      if (idx === -1) return null;
      const [taken] = this.state.folders.splice(idx, 1);
      if (isSafeKey(taken.id)) {
        this.state.tombstones.folders[taken.id] = Date.now();
      }
      return taken;
    }

    takeConversation(key) {
      const normKey = canonicalKey(key);
      const idx = this.state.conversations.findIndex((c) => c.key === normKey);
      if (idx === -1) return null;
      const [taken] = this.state.conversations.splice(idx, 1);
      if (taken.key) {
        this.state.tombstones.conversations[taken.key] = Date.now();
      }
      return taken;
    }

    removeFolders(idSet) {
      const now = Date.now();
      const before = this.state.folders.length;
      this.state.folders = this.state.folders.filter((f) => {
        if (idSet.has(f.id)) {
          if (isSafeKey(f.id)) this.state.tombstones.folders[f.id] = now;
          return false;
        }
        return true;
      });
      return before - this.state.folders.length;
    }

    removeConversations(keySet) {
      const now = Date.now();
      const before = this.state.conversations.length;
      this.state.conversations = this.state.conversations.filter((c) => {
        if (keySet.has(c.key)) {
          if (c.key) this.state.tombstones.conversations[c.key] = now;
          return false;
        }
        return true;
      });
      return before - this.state.conversations.length;
    }

    // Sort folders top-down (depth 0 -> 1 -> 2) so nested parent-child links reconnect on restore
    getFoldersTopDown() {
      const folderMap = new Map(this.state.folders.map((f) => [f.id, f]));
      const depthOf = (f) => {
        let d = 0;
        let cur = f;
        const guard = new Set();
        while (cur && cur.parentId && folderMap.has(cur.parentId) && !guard.has(cur.id)) {
          guard.add(cur.id);
          cur = folderMap.get(cur.parentId);
          d += 1;
        }
        return d;
      };
      return this.state.folders
        .slice()
        .sort((a, b) => depthOf(a) - depthOf(b) || (a.createdAt || 0) - (b.createdAt || 0));
    }

    getExpired(durationMs, now = Date.now()) {
      return {
        folderIds: this.state.folders
          .filter((f) => now - f.trashedAt >= durationMs)
          .map((f) => f.id),
        convKeys: this.state.conversations
          .filter((c) => now - c.trashedAt >= durationMs)
          .map((c) => c.key),
      };
    }
  }

  root.trash = Object.assign(root.trash || {}, {
    POLICY_LABELS,
    formatRemaining,
    TrashStore,
  });
})();
