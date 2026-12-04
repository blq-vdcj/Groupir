(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, isSafeKey, createSafeMap } = root.dom;
  const {
    FOLDER_COLORS,
    sanitizeHexColor,
    sanitizeBadgeStyle,
    sanitizeIconValue,
  } = root.icons;
  const sel = root.selectors;

  // Single source of truth for extension storage keys & domain constraints
  const STORAGE_KEYS = Object.freeze({
    FOLDERS: 'regroupini_folders_v1',
    TRASH: 'regroupini_trash_v1',
    PENDING_CHAT: 'regroupini_pending_chat_v1',
    SYNC_LOCAL_META: 'regroupini_sync_meta_v1',
    GITHUB_LINKS: 'regroupini_github_links_v1',
    GITHUB_TOKEN: 'regroupini_github_token_v1',
  });

  const MAX_DEPTH = 2; // 0 = Folder, 1 = Subfolder, 2 = Sub-subfolder
  const TOMBSTONE_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
  const MAX_ACCOUNTS = 20;
  const MAX_FOLDERS_PER_ACCOUNT = 500;
  const MAX_ITEMS_PER_ACCOUNT = 5000;
  const MAX_TRASH_FOLDERS = 500;
  const MAX_TRASH_CONVS = 5000;

  function emptyFolderAccount() {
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

  function emptyTrashAccount() {
    return {
      folders: [],
      conversations: [],
      tombstones: {
        folders: createSafeMap(),
        conversations: createSafeMap(),
      },
    };
  }

  function sanitizeTombstones(raw, keyValidator, ttlMs = TOMBSTONE_TTL_MS) {
    const out = createSafeMap();
    if (!raw || typeof raw !== 'object') return out;
    const cutoff = Date.now() - ttlMs;
    for (const [k, ts] of Object.entries(raw)) {
      const safe = keyValidator(k);
      const num = Number(ts);
      if (safe && Number.isFinite(num) && num > cutoff) {
        out[safe] = num;
      }
    }
    return out;
  }

  function enforceFolderHierarchy(folders) {
    const byId = new Map(folders.map((f) => [f.id, f]));
    for (const folder of folders) {
      if (folder.parentId && (!byId.has(folder.parentId) || folder.parentId === folder.id)) {
        folder.parentId = null;
      }
    }
    for (const folder of folders) {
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
    return byId;
  }

  function sanitizeFolderAccount(raw, accKey = 'default') {
    const base = emptyFolderAccount();
    if (!raw || typeof raw !== 'object') return base;
    base.sectionCollapsed = Boolean(raw.sectionCollapsed);

    const seen = new Set();
    if (Array.isArray(raw.folders)) {
      let orderIdx = 0;
      for (const f of raw.folders) {
        if (base.folders.length >= MAX_FOLDERS_PER_ACCOUNT) break;
        if (!f || typeof f !== 'object' || !f.id || !f.name) continue;
        const id = String(f.id);
        if (!isSafeKey(id) || seen.has(id)) continue;
        seen.add(id);
        const createdAt = Number(f.createdAt) || Date.now();
        const rawOrder = Number(f.sortOrder);
        base.folders.push({
          id,
          parentId: f.parentId && isSafeKey(String(f.parentId)) ? String(f.parentId) : null,
          name: String(f.name).trim().slice(0, 60),
          icon: typeof f.icon === 'string' ? sanitizeIconValue(f.icon) : '',
          badgeStyle: sanitizeBadgeStyle(f.badgeStyle, 'filled'),
          color: sanitizeHexColor(f.color, FOLDER_COLORS[0].hex),
          instructions: typeof f.instructions === 'string' ? f.instructions.slice(0, 4000) : '',
          collapsed: Boolean(f.collapsed),
          sortOrder: Number.isFinite(rawOrder) ? rawOrder : orderIdx * 10,
          createdAt,
          updatedAt: Number(f.updatedAt) || createdAt,
        });
        orderIdx += 1;
      }
    }

    const byId = enforceFolderHierarchy(base.folders);

    if (raw.items && typeof raw.items === 'object') {
      let itemCount = 0;
      for (const [k, item] of Object.entries(raw.items)) {
        if (itemCount >= MAX_ITEMS_PER_ACCOUNT) break;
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
          title: String(item.title || 'Untitled conversation').trim().slice(0, 180) || 'Untitled conversation',
          url: sel.buildConversationUrl(rawId, accKey),
          addedAt,
          updatedAt: Number(item.updatedAt) || addedAt,
        };
        itemCount += 1;
      }
    }

    if (raw.tombstones && typeof raw.tombstones === 'object') {
      base.tombstones.folders = sanitizeTombstones(
        raw.tombstones.folders,
        (k) => (isSafeKey(k) ? k : '')
      );
      base.tombstones.items = sanitizeTombstones(raw.tombstones.items, canonicalKey);
    }

    return base;
  }

  function sanitizeTrashAccount(raw, accKey = 'default') {
    const base = emptyTrashAccount();
    if (!raw || typeof raw !== 'object') return base;

    const seenFolders = new Set();
    if (Array.isArray(raw.folders)) {
      for (const f of raw.folders) {
        if (base.folders.length >= MAX_TRASH_FOLDERS) break;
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
        if (base.conversations.length >= MAX_TRASH_CONVS) break;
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
          title: String(c.title || 'Untitled conversation').trim().slice(0, 180) || 'Untitled conversation',
          url: sel.buildConversationUrl(rawId, accKey),
          originalFolderId:
            c.originalFolderId && isSafeKey(String(c.originalFolderId)) ? String(c.originalFolderId) : null,
          originalFolderName: c.originalFolderName ? String(c.originalFolderName).slice(0, 180) : null,
          trashedAt,
          updatedAt: Number(c.updatedAt) || trashedAt,
        });
      }
    }

    if (raw.tombstones && typeof raw.tombstones === 'object') {
      base.tombstones.folders = sanitizeTombstones(
        raw.tombstones.folders,
        (k) => (isSafeKey(k) ? k : '')
      );
      base.tombstones.conversations = sanitizeTombstones(
        raw.tombstones.conversations,
        canonicalKey
      );
    }

    return base;
  }

  function sanitizeAccountsMap(rawAccounts, accountSanitizer) {
    const next = createSafeMap();
    if (!rawAccounts || typeof rawAccounts !== 'object') return next;
    let count = 0;
    for (const [accKey, accState] of Object.entries(rawAccounts)) {
      if (count >= MAX_ACCOUNTS) break;
      if (!isSafeKey(accKey)) continue;
      next[accKey] = accountSanitizer(accState, accKey);
      count += 1;
    }
    return next;
  }

  root.schema = {
    STORAGE_KEYS,
    MAX_DEPTH,
    TOMBSTONE_TTL_MS,
    emptyFolderAccount,
    emptyTrashAccount,
    sanitizeTombstones,
    enforceFolderHierarchy,
    sanitizeFolderAccount,
    sanitizeTrashAccount,
    sanitizeAccountsMap,
  };
})();
