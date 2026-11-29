(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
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
  const { utf8ByteLength, fnv1aHex, gzipToBase64, gunzipFromBase64 } = root.sync;
  const sel = root.selectors;

  const SYNC_SCHEMA_VERSION = 1;
  const SYNC_QUOTA_BYTES = 102400; // Firefox Sync: 100 KiB total
  const SYNC_SAFE_BUDGET_BYTES = 98000;
  const SYNC_CHUNK_MAX_CHARS = 6600; // Well below Firefox's 8,192 B per-item limit
  const SYNC_META_KEY = 'rgi_sync_meta';
  const SYNC_CHUNK_PREFIX = 'rgi_sync_c';

  function buildCompactPayload(snap, options = {}) {
    const { maxTitleLen = 96, tombstoneTtlMs = TOMBSTONE_TTL_MS } = options;
    const cutoff = Date.now() - tombstoneTtlMs;

    const syncCfg = { ...root.settings.sanitize(snap.settings) };
    delete syncCfg.enableSync; // Device-local preference

    const accKeys = Array.from(
      new Set([
        ...Object.keys(snap.foldersAccounts || {}),
        ...Object.keys(snap.trashAccounts || {}),
      ])
    )
      .filter(isSafeKey)
      .sort();

    const accounts = {};
    const filterTs = (mapObj) => {
      const out = {};
      for (const k of Object.keys(mapObj || {}).sort()) {
        const ts = Number(mapObj[k]);
        if (Number.isFinite(ts) && ts > cutoff) out[k] = ts;
      }
      return out;
    };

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
          ]),
        i: Object.values(fa.items)
          .sort((a, b) => a.key.localeCompare(b.key))
          .map((it) => [it.key, it.folderId, (it.title || '').slice(0, maxTitleLen), it.addedAt, it.updatedAt]),
        ft: filterTs(fa.tombstones.folders),
        it: filterTs(fa.tombstones.items),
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
        tft: filterTs(ta.tombstones.folders),
        tct: filterTs(ta.tombstones.conversations),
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
        for (const row of entry.f) {
          if (!Array.isArray(row) || row.length < 6) continue;
          fa.folders.push({
            id: String(row[0] || ''),
            parentId: row[1] ? String(row[1]) : null,
            name: String(row[2] || ''),
            icon: String(row[3] || ''),
            badgeStyle: String(row[4] || 'filled'),
            color: String(row[5] || FOLDER_COLORS[0].hex),
            instructions: String(row[6] || ''),
            collapsed: false,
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

    return {
      settings: payload.cfg && typeof payload.cfg === 'object' ? root.settings.sanitize(payload.cfg) : null,
      settingsTs: Number(payload.cfgTs) || 0,
      foldersAccounts,
      trashAccounts,
    };
  }

  async function packForSyncStorage(snap, deviceId) {
    const attemptPack = async (opts) => {
      const plainJson = JSON.stringify(buildCompactPayload(snap, opts));
      const hash = fnv1aHex(plainJson);

      const gzB64 = await gzipToBase64(plainJson);
      const useGzip = Boolean(gzB64 && gzB64.length < plainJson.length);
      const wireStr = useGzip ? gzB64 : plainJson;

      const chunks = [];
      for (let i = 0; i < wireStr.length; i += SYNC_CHUNK_MAX_CHARS) {
        chunks.push(wireStr.slice(i, i + SYNC_CHUNK_MAX_CHARS));
      }
      if (chunks.length === 0) chunks.push('');

      const meta = {
        v: SYNC_SCHEMA_VERSION,
        enc: useGzip ? 'gz' : 'raw',
        n: chunks.length,
        ts: Date.now(),
        dev: deviceId,
        hash,
      };

      const batch = {};
      batch[SYNC_META_KEY] = meta;
      let totalBytes = utf8ByteLength(SYNC_META_KEY) + utf8ByteLength(JSON.stringify(meta));

      for (let i = 0; i < chunks.length; i += 1) {
        const key = `${SYNC_CHUNK_PREFIX}${i}`;
        batch[key] = chunks[i];
        totalBytes += utf8ByteLength(key) + utf8ByteLength(JSON.stringify(chunks[i]));
      }

      return { batch, meta, totalBytes, compressed: useGzip, chunkCount: chunks.length, hash };
    };

    let packed = await attemptPack({ maxTitleLen: 96, tombstoneTtlMs: TOMBSTONE_TTL_MS });
    if (packed.totalBytes <= SYNC_SAFE_BUDGET_BYTES) return { ok: true, ...packed };

    packed = await attemptPack({ maxTitleLen: 40, tombstoneTtlMs: 7 * 24 * 60 * 60 * 1000 });
    if (packed.totalBytes <= SYNC_SAFE_BUDGET_BYTES) return { ok: true, ...packed };

    return { ok: false, error: 'quota_exceeded', totalBytes: packed.totalBytes, quotaBytes: SYNC_QUOTA_BYTES };
  }

  async function unpackFromSyncStorage(allSyncData) {
    if (!allSyncData || typeof allSyncData !== 'object') return null;
    const meta = allSyncData[SYNC_META_KEY];
    if (!meta || typeof meta !== 'object' || meta.v !== SYNC_SCHEMA_VERSION) return null;

    const count = Number(meta.n);
    if (!Number.isInteger(count) || count < 1 || count > 256) return null;

    const parts = [];
    for (let i = 0; i < count; i += 1) {
      const chunk = allSyncData[`${SYNC_CHUNK_PREFIX}${i}`];
      if (typeof chunk !== 'string') return null;
      parts.push(chunk);
    }

    const wireStr = parts.join('');
    const jsonStr = meta.enc === 'gz' ? await gunzipFromBase64(wireStr) : wireStr;
    const snapshot = unpackCompactPayload(JSON.parse(jsonStr));
    return snapshot ? { meta, snapshot } : null;
  }

  root.sync = Object.assign(root.sync || {}, {
    SYNC_QUOTA_BYTES,
    SYNC_META_KEY,
    SYNC_CHUNK_PREFIX,
    packForSyncStorage,
    unpackFromSyncStorage,
  });
})();
