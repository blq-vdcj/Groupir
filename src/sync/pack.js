(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, isSafeKey, createSafeMap } = root.dom;
  const { FOLDER_COLORS } = root.icons;
  const {
    TOMBSTONE_TTL_MS,
    emptyFolderAccount,
    emptyTrashAccount,
    sanitizeTombstones,
    sanitizeFolderAccount,
    sanitizeTrashAccount,
  } = root.schema;
  const sel = root.selectors;

  const SYNC_SCHEMA_VERSION = 1;

  function filterActiveTimestamps(mapObj, cutoff) {
    const out = {};
    for (const k of Object.keys(mapObj || {}).sort()) {
      const ts = Number(mapObj[k]);
      if (Number.isFinite(ts) && ts > cutoff) out[k] = ts;
    }
    return out;
  }

  function buildCompactPayload(snap, options = {}) {
    const { maxTitleLen = 96, tombstoneTtlMs = TOMBSTONE_TTL_MS } = options;
    const cutoff = Date.now() - tombstoneTtlMs;

    const syncCfg = { ...root.settings.sanitize(snap.settings) };
    delete syncCfg.enableSync;
    delete syncCfg.enableGistSync;
    delete syncCfg.enableGithubAutoRefresh;
    delete syncCfg.zenMode;

    const accKeys = Array.from(
      new Set([
        ...Object.keys(snap.foldersAccounts || {}),
        ...Object.keys(snap.trashAccounts || {}),
      ])
    )
      .filter(isSafeKey)
      .sort();

    const accounts = {};
    for (const accKey of accKeys) {
      const fa = sanitizeFolderAccount(snap.foldersAccounts?.[accKey], accKey);
      const ta = sanitizeTrashAccount(snap.trashAccounts?.[accKey], accKey);

      const entry = {
        f: fa.folders
          .slice()
          .sort((a, b) => a.id.localeCompare(b.id))
          .map((f) => [
            f.id,
            f.parentId || '',
            f.name,
            f.icon || '',
            f.badgeStyle || 'filled',
            f.color,
            f.instructions || '',
            f.createdAt,
            f.updatedAt,
            Number.isFinite(Number(f.sortOrder)) ? Number(f.sortOrder) : 0,
          ]),
        i: Object.values(fa.items)
          .sort((a, b) => a.key.localeCompare(b.key))
          .map((it) => [it.key, it.folderId, (it.title || '').slice(0, maxTitleLen), it.addedAt, it.updatedAt]),
        ft: filterActiveTimestamps(fa.tombstones.folders, cutoff),
        it: filterActiveTimestamps(fa.tombstones.items, cutoff),
        tf: ta.folders
          .slice()
          .sort((a, b) => a.id.localeCompare(b.id))
          .map((f) => [
            f.id,
            f.parentId || '',
            f.name,
            f.icon || '',
            f.badgeStyle || 'filled',
            f.color,
            f.instructions || '',
            f.createdAt,
            f.trashedAt,
            f.updatedAt,
          ]),
        tc: ta.conversations
          .slice()
          .sort((a, b) => a.key.localeCompare(b.key))
          .map((c) => [
            c.key,
            (c.title || '').slice(0, maxTitleLen),
            c.originalFolderId || '',
            (c.originalFolderName || '').slice(0, 80),
            c.trashedAt,
            c.updatedAt,
          ]),
        tft: filterActiveTimestamps(ta.tombstones.folders, cutoff),
        tct: filterActiveTimestamps(ta.tombstones.conversations, cutoff),
      };

      const hasData =
        entry.f.length > 0 ||
        entry.i.length > 0 ||
        entry.tf.length > 0 ||
        entry.tc.length > 0 ||
        Object.keys(entry.ft).length > 0 ||
        Object.keys(entry.it).length > 0 ||
        Object.keys(entry.tft).length > 0 ||
        Object.keys(entry.tct).length > 0;

      if (hasData) accounts[accKey] = entry;
    }

    return {
      v: SYNC_SCHEMA_VERSION,
      cfg: syncCfg,
      cfgTs: Number(snap.settingsTs) || 0,
      acc: accounts,
      ...(root.sync.packExtras ? root.sync.packExtras(snap, tombstoneTtlMs) : {}),
    };
  }

  function unpackCompactPayload(payload) {
    if (!payload || typeof payload !== 'object' || payload.v !== SYNC_SCHEMA_VERSION) {
      return null;
    }

    const foldersAccounts = createSafeMap();
    const trashAccounts = createSafeMap();
    const rawAcc = payload.acc && typeof payload.acc === 'object' ? payload.acc : {};

    for (const [accKey, entry] of Object.entries(rawAcc)) {
      if (!isSafeKey(accKey) || !entry || typeof entry !== 'object') continue;

      const fa = emptyFolderAccount();
      if (Array.isArray(entry.f)) {
        for (let idx = 0; idx < entry.f.length; idx += 1) {
          const row = entry.f[idx];
          if (!Array.isArray(row) || row.length < 6) continue;
          const rawOrder = row.length >= 10 ? Number(row[9]) : NaN;
          fa.folders.push({
            id: String(row[0] || ''),
            parentId: row[1] ? String(row[1]) : null,
            name: String(row[2] || ''),
            icon: String(row[3] || ''),
            badgeStyle: String(row[4] || 'filled'),
            color: String(row[5] || FOLDER_COLORS[0].hex),
            instructions: String(row[6] || ''),
            collapsed: false,
            sortOrder: Number.isFinite(rawOrder) ? rawOrder : idx * 10,
            createdAt: Number(row[7]) || Date.now(),
            updatedAt: Number(row[8]) || Number(row[7]) || Date.now(),
          });
        }
      }
      if (Array.isArray(entry.i)) {
        for (const row of entry.i) {
          if (!Array.isArray(row) || row.length < 2) continue;
          const key = canonicalKey(row[0]);
          if (!key) continue;
          const rawId = key.replace(/^c_/, '');
          fa.items[key] = {
            key,
            id: `href:${rawId}`,
            rawId,
            folderId: String(row[1] || ''),
            title: String(row[2] || 'Untitled conversation'),
            url: sel.buildConversationUrl(rawId, accKey),
            addedAt: Number(row[3]) || Date.now(),
            updatedAt: Number(row[4]) || Number(row[3]) || Date.now(),
          };
        }
      }
      fa.tombstones.folders = sanitizeTombstones(entry.ft, (k) => (isSafeKey(k) ? k : ''));
      fa.tombstones.items = sanitizeTombstones(entry.it, canonicalKey);
      foldersAccounts[accKey] = sanitizeFolderAccount(fa, accKey);

      const ta = emptyTrashAccount();
      if (Array.isArray(entry.tf)) {
        for (const row of entry.tf) {
          if (!Array.isArray(row) || row.length < 6) continue;
          ta.folders.push({
            id: String(row[0] || ''),
            parentId: row[1] ? String(row[1]) : null,
            name: String(row[2] || ''),
            icon: String(row[3] || ''),
            badgeStyle: String(row[4] || 'filled'),
            color: String(row[5] || FOLDER_COLORS[0].hex),
            instructions: String(row[6] || ''),
            collapsed: false,
            createdAt: Number(row[7]) || Date.now(),
            trashedAt: Number(row[8]) || Date.now(),
            updatedAt: Number(row[9]) || Number(row[8]) || Date.now(),
          });
        }
      }
      if (Array.isArray(entry.tc)) {
        for (const row of entry.tc) {
          if (!Array.isArray(row) || row.length < 1) continue;
          const key = canonicalKey(row[0]);
          if (!key) continue;
          const rawId = key.replace(/^c_/, '');
          ta.conversations.push({
            key,
            id: `href:${rawId}`,
            rawId,
            title: String(row[1] || 'Untitled conversation'),
            url: sel.buildConversationUrl(rawId, accKey),
            originalFolderId: row[2] ? String(row[2]) : null,
            originalFolderName: row[3] ? String(row[3]) : null,
            trashedAt: Number(row[4]) || Date.now(),
            updatedAt: Number(row[5]) || Number(row[4]) || Date.now(),
          });
        }
      }
      ta.tombstones.folders = sanitizeTombstones(entry.tft, (k) => (isSafeKey(k) ? k : ''));
      ta.tombstones.conversations = sanitizeTombstones(entry.tct, canonicalKey);
      trashAccounts[accKey] = sanitizeTrashAccount(ta, accKey);
    }

    const extras = root.sync.unpackExtras ? root.sync.unpackExtras(payload) : {};
    return {
      settings: payload.cfg && typeof payload.cfg === 'object' ? root.settings.sanitize(payload.cfg) : null,
      settingsTs: Number(payload.cfgTs) || 0,
      foldersAccounts,
      trashAccounts,
      ...extras,
    };
  }

  root.sync = Object.assign(root.sync || {}, {
    SYNC_SCHEMA_VERSION,
    buildCompactPayload,
    unpackCompactPayload,
  });
})();
