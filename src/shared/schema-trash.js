(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { isPersistableConvKey, isSafeKey, createSafeMap } = root.dom;
  const { FOLDER_COLORS, sanitizeHexColor, sanitizeBadgeStyle, sanitizeIconValue } = root.icons;
  const { sanitizeTombstones, clampTimestamp } = root.schema;
  const sel = root.selectors;

  const MAX_TRASH_FOLDERS = 500;
  const MAX_TRASH_CONVS = 5000;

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

  function sanitizeTrashAccount(raw, accKey = 'default') {
    const base = emptyTrashAccount();
    if (!raw || typeof raw !== 'object') return base;

    const seenFolders = new Set();
    if (Array.isArray(raw.folders)) {
      for (const f of raw.folders) {
        if (base.folders.length >= MAX_TRASH_FOLDERS) break;
        if (!f || typeof f !== 'object' || !f.id) continue;
        const cleanName = String(f.name || '').trim().slice(0, 60);
        if (!cleanName) continue;
        const id = String(f.id);
        if (!isSafeKey(id) || seenFolders.has(id)) continue;
        seenFolders.add(id);
        const trashedAt = clampTimestamp(f.trashedAt);
        base.folders.push({
          id,
          parentId: f.parentId && isSafeKey(String(f.parentId)) ? String(f.parentId) : null,
          name: cleanName,
          icon: typeof f.icon === 'string' ? sanitizeIconValue(f.icon) : '',
          badgeStyle: sanitizeBadgeStyle(f.badgeStyle, 'filled'),
          color: sanitizeHexColor(f.color, FOLDER_COLORS[0].hex),
          instructions: typeof f.instructions === 'string' ? f.instructions.slice(0, 4000) : '',
          collapsed: Boolean(f.collapsed),
          createdAt: clampTimestamp(f.createdAt, trashedAt),
          trashedAt,
          updatedAt: clampTimestamp(f.updatedAt, trashedAt),
        });
      }
    }

    const seenConvs = new Set();
    if (Array.isArray(raw.conversations)) {
      for (const c of raw.conversations) {
        if (base.conversations.length >= MAX_TRASH_CONVS) break;
        if (!c || typeof c !== 'object') continue;
        const key = isPersistableConvKey(c.key || c.id || c.rawId);
        if (!key || seenConvs.has(key)) continue;
        seenConvs.add(key);
        const rawId = String(c.rawId || key).replace(/^c_/, '');
        const trashedAt = clampTimestamp(c.trashedAt);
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
          updatedAt: clampTimestamp(c.updatedAt, trashedAt),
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
        isPersistableConvKey
      );
    }

    return base;
  }

  root.schema = Object.assign(root.schema || {}, {
    emptyTrashAccount,
    sanitizeTrashAccount,
  });
})();
