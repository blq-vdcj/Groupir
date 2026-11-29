(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { canonicalKey, isSafeKey, createSafeMap } = root.dom;
  const {
    FOLDER_COLORS,
    sanitizeHexColor,
    sanitizeBadgeStyle,
    sanitizeIconValue,
  } = root.icons;
  const sel = root.selectors;

  const SYNC_SCHEMA_VERSION = 1;
  const BACKUP_FORMAT = 'regroupini-backup';
  const BACKUP_SCHEMA_VERSION = 1;
  const MAX_BACKUP_BYTES = 5 * 1024 * 1024; // 5 MB safety cap
  const MAX_DEPTH = 2;
  const TOMBSTONE_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

  // Firefox Sync quotas: 102,400 bytes total, 8,192 bytes per key, 512 keys max
  const SYNC_QUOTA_BYTES = 102400;
  const SYNC_SAFE_BUDGET_BYTES = 98000;
  const SYNC_CHUNK_MAX_CHARS = 6600;
  const SYNC_META_KEY = 'rgi_sync_meta';
  const SYNC_CHUNK_PREFIX = 'rgi_sync_c';

  const textEncoder = new TextEncoder();
  const textDecoder = new TextDecoder();

  function utf8ByteLength(str) {
    return textEncoder.encode(String(str)).length;
  }

  function fnv1aHex(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(16).padStart(8, '0');
  }

  function bytesToBase64(bytes) {
    let binary = '';
    const sliceSize = 8192;
    for (let i = 0; i < bytes.length; i += sliceSize) {
      const slice = bytes.subarray(i, i + sliceSize);
      binary += String.fromCharCode.apply(null, slice);
    }
    return btoa(binary);
  }

  function base64ToBytes(b64) {
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  async function gzipToBase64(plainText) {
    if (typeof CompressionStream === 'undefined') return null;
    try {
      const stream = new Blob([textEncoder.encode(plainText)])
        .stream()
        .pipeThrough(new CompressionStream('gzip'));
      const buf = await new Response(stream).arrayBuffer();
      return bytesToBase64(new Uint8Array(buf));
    } catch {
      return null;
    }
  }

  async function gunzipFromBase64(b64) {
    if (typeof DecompressionStream === 'undefined') {
      throw new Error('DecompressionStream unavailable in this browser');
    }
    const bytes = base64ToBytes(b64);
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const buf = await new Response(stream).arrayBuffer();
    return textDecoder.decode(new Uint8Array(buf));
  }

  // ---- Sanitization helpers (shared by Sync pull & JSON Backup import) ----

  function emptyFolderAccount() {
    return {
      sectionCollapsed: false,
      folders: [],
      items: createSafeMap(),
      tombstones: { folders: createSafeMap(), items: createSafeMap() },
    };
  }

  function emptyTrashAccount() {
    return {
      folders: [],
      conversations: [],
      tombstones: { folders: createSafeMap(), conversations: createSafeMap() },
    };
  }

  function sanitizeTombstones(raw, keyFn, ttlMs = TOMBSTONE_TTL_MS) {
    const out = createSafeMap();
    if (!raw || typeof raw !== 'object') return out;
    const cutoff = Date.now() - ttlMs;
    for (const [k, ts] of Object.entries(raw)) {
      const safe = keyFn(k);
      const num = Number(ts);
      if (safe && Number.isFinite(num) && num > cutoff) {
        out[safe] = num;
      }
    }
    return out;
  }

  function enforceFolderHierarchy(folders) {
    const byId = new Map(folders.map((f) => [f.id, f]));
    for (const f of folders) {
      if (f.parentId && (!byId.has(f.parentId) || f.parentId === f.id)) {
        f.parentId = null;
      }
    }
    for (const f of folders) {
      const seen = new Set([f.id]);
      let depth = 0;
      let cur = f.parentId;
      while (cur) {
        if (seen.has(cur) || depth >= MAX_DEPTH) {
          f.parentId = null;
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
      for (const f of raw.folders) {
        if (!f || typeof f !== 'object' || !f.id || !f.name) continue;
        const id = String(f.id);
        if (!isSafeKey(id) || seen.has(id)) continue;
        seen.add(id);
        const createdAt = Number(f.createdAt) || Date.now();
        base.folders.push({
          id,
          parentId: f.parentId && isSafeKey(String(f.parentId)) ? String(f.parentId) : null,
          name: String(f.name).trim().slice(0, 60),
          icon: typeof f.icon === 'string' ? sanitizeIconValue(f.icon) : '',
          badgeStyle: sanitizeBadgeStyle(f.badgeStyle, 'filled'),
          color: sanitizeHexColor(f.color, FOLDER_COLORS[0].hex),
          instructions: typeof f.instructions === 'string' ? f.instructions.slice(0, 4000) : '',
          collapsed: Boolean(f.collapsed),
          createdAt,
          updatedAt: Number(f.updatedAt) || createdAt,
        });
      }
    }

    const byId = enforceFolderHierarchy(base.folders);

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
          title: String(item.title || 'Untitled conversation').trim().slice(0, 180) || 'Untitled conversation',
          url: sel.buildConversationUrl(rawId, accKey),
          addedAt,
          updatedAt: Number(item.updatedAt) || addedAt,
        };
      }
    }

    if (raw.tombstones && typeof raw.tombstones === 'object') {
      base.tombstones.folders = sanitizeTombstones(raw.tombstones.folders, (k) => (isSafeKey(k) ? k : ''));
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
      base.tombstones.folders = sanitizeTombstones(raw.tombstones.folders, (k) => (isSafeKey(k) ? k : ''));
      base.tombstones.conversations = sanitizeTombstones(raw.tombstones.conversations, canonicalKey);
    }

    return base;
  }

  // ---- Entity-level LWW + Tombstone Merge (conflict-free multi-device sync) ----

  function isGenericTitle(title) {
    const t = String(title || '').trim();
    return !t || t === 'Untitled conversation' || t === 'New conversation';
  }

  function mergeFolderAccounts(localAcc, remoteAcc, accKey) {
    const L = sanitizeFolderAccount(localAcc, accKey);
    const R = sanitizeFolderAccount(remoteAcc, accKey);
    const merged = emptyFolderAccount();
    // Always preserve device-local UI collapse preference
    merged.sectionCollapsed = L.sectionCollapsed;

    const localFolders = new Map(L.folders.map((f) => [f.id, f]));
    const remoteFolders = new Map(R.folders.map((f) => [f.id, f]));
    const allFolderIds = new Set([
      ...localFolders.keys(),
      ...remoteFolders.keys(),
      ...Object.keys(L.tombstones.folders),
      ...Object.keys(R.tombstones.folders),
    ]);

    for (const id of allFolderIds) {
      if (!isSafeKey(id)) continue;
      const lf = localFolders.get(id) || null;
      const rf = remoteFolders.get(id) || null;
      const delTs = Math.max(L.tombstones.folders[id] || 0, R.tombstones.folders[id] || 0);

      let winner = null;
      if (lf && rf) {
        winner = (rf.updatedAt || rf.createdAt || 0) > (lf.updatedAt || lf.createdAt || 0) ? { ...rf } : { ...lf };
        winner.collapsed = lf.collapsed; // Keep local collapse state
      } else if (lf) {
        winner = { ...lf };
      } else if (rf) {
        winner = { ...rf, collapsed: false };
      }

      const liveTs = winner ? winner.updatedAt || winner.createdAt || 0 : 0;
      if (delTs > liveTs) {
        merged.tombstones.folders[id] = delTs;
      } else if (winner) {
        merged.folders.push(winner);
      }
    }

    merged.folders.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0) || a.id.localeCompare(b.id));
    const survivingFolders = enforceFolderHierarchy(merged.folders);

    const allItemKeys = new Set([
      ...Object.keys(L.items),
      ...Object.keys(R.items),
      ...Object.keys(L.tombstones.items),
      ...Object.keys(R.tombstones.items),
    ]);

    for (const key of allItemKeys) {
      if (!canonicalKey(key)) continue;
      const li = L.items[key] || null;
      const ri = R.items[key] || null;
      const delTs = Math.max(L.tombstones.items[key] || 0, R.tombstones.items[key] || 0);

      let winner = null;
      if (li && ri) {
        const remoteNewer = (ri.updatedAt || ri.addedAt || 0) > (li.updatedAt || li.addedAt || 0);
        winner = remoteNewer ? { ...ri } : { ...li };
        if (isGenericTitle(winner.title)) {
          const fallback = remoteNewer ? li.title : ri.title;
          if (!isGenericTitle(fallback)) winner.title = fallback;
        }
      } else if (li) {
        winner = { ...li };
      } else if (ri) {
        winner = { ...ri };
      }

      const liveTs = winner ? winner.updatedAt || winner.addedAt || 0 : 0;
      if (delTs > liveTs) {
        merged.tombstones.items[key] = delTs;
      } else if (winner && survivingFolders.has(winner.folderId)) {
        winner.url = sel.buildConversationUrl(winner.rawId, accKey);
        merged.items[key] = winner;
      }
    }

    return merged;
  }

  function mergeTrashAccounts(localAcc, remoteAcc, accKey) {
    const L = sanitizeTrashAccount(localAcc, accKey);
    const R = sanitizeTrashAccount(remoteAcc, accKey);
    const merged = emptyTrashAccount();

    const lFolders = new Map(L.folders.map((f) => [f.id, f]));
    const rFolders = new Map(R.folders.map((f) => [f.id, f]));
    const allFIds = new Set([
      ...lFolders.keys(),
      ...rFolders.keys(),
      ...Object.keys(L.tombstones.folders),
      ...Object.keys(R.tombstones.folders),
    ]);

    for (const id of allFIds) {
      if (!isSafeKey(id)) continue;
      const lf = lFolders.get(id) || null;
      const rf = rFolders.get(id) || null;
      const delTs = Math.max(L.tombstones.folders[id] || 0, R.tombstones.folders[id] || 0);
      let winner = null;
      if (lf && rf) {
        winner = (rf.updatedAt || rf.trashedAt || 0) > (lf.updatedAt || lf.trashedAt || 0) ? { ...rf } : { ...lf };
      } else {
        winner = lf ? { ...lf } : rf ? { ...rf } : null;
      }
      const liveTs = winner ? winner.updatedAt || winner.trashedAt || 0 : 0;
      if (delTs > liveTs) {
        merged.tombstones.folders[id] = delTs;
      } else if (winner) {
        merged.folders.push(winner);
      }
    }

    merged.folders.sort((a, b) => (b.trashedAt || 0) - (a.trashedAt || 0));

    const lConvs = new Map(L.conversations.map((c) => [c.key, c]));
    const rConvs = new Map(R.conversations.map((c) => [c.key, c]));
    const allCKeys = new Set([
      ...lConvs.keys(),
      ...rConvs.keys(),
      ...Object.keys(L.tombstones.conversations),
      ...Object.keys(R.tombstones.conversations),
    ]);

    for (const key of allCKeys) {
      if (!canonicalKey(key)) continue;
      const lc = lConvs.get(key) || null;
      const rc = rConvs.get(key) || null;
      const delTs = Math.max(L.tombstones.conversations[key] || 0, R.tombstones.conversations[key] || 0);
      let winner = null;
      if (lc && rc) {
        const remoteNewer = (rc.updatedAt || rc.trashedAt || 0) > (lc.updatedAt || lc.trashedAt || 0);
        winner = remoteNewer ? { ...rc } : { ...lc };
        if (isGenericTitle(winner.title)) {
          const fallback = remoteNewer ? lc.title : rc.title;
          if (!isGenericTitle(fallback)) winner.title = fallback;
        }
      } else {
        winner = lc ? { ...lc } : rc ? { ...rc } : null;
      }
      const liveTs = winner ? winner.updatedAt || winner.trashedAt || 0 : 0;
      if (delTs > liveTs) {
        merged.tombstones.conversations[key] = delTs;
      } else if (winner) {
        winner.url = sel.buildConversationUrl(winner.rawId, accKey);
        merged.conversations.push(winner);
      }
    }

    merged.conversations.sort((a, b) => (b.trashedAt || 0) - (a.trashedAt || 0));
    return merged;
  }

  function mergeFullSnapshots(localSnap, remoteSnap) {
    // Settings: LWW by settingsTs, always keeping local device's enableSync flag
    const localSettings = root.settings.sanitize(localSnap.settings);
    const remoteSettings = remoteSnap.settings ? root.settings.sanitize(remoteSnap.settings) : null;
    const localTs = Number(localSnap.settingsTs) || 0;
    const remoteTs = Number(remoteSnap.settingsTs) || 0;

    let mergedSettings = { ...localSettings };
    let mergedSettingsTs = localTs;
    if (remoteSettings && remoteTs > localTs) {
      mergedSettings = { ...remoteSettings, enableSync: localSettings.enableSync };
      mergedSettingsTs = remoteTs;
    }

    const localFAcc = localSnap.foldersAccounts || createSafeMap();
    const remoteFAcc = remoteSnap.foldersAccounts || createSafeMap();
    const allFAccKeys = new Set([...Object.keys(localFAcc), ...Object.keys(remoteFAcc)]);
    const mergedFoldersAccounts = createSafeMap();
    for (const accKey of allFAccKeys) {
      if (!isSafeKey(accKey)) continue;
      mergedFoldersAccounts[accKey] = mergeFolderAccounts(localFAcc[accKey], remoteFAcc[accKey], accKey);
    }

    const localTAcc = localSnap.trashAccounts || createSafeMap();
    const remoteTAcc = remoteSnap.trashAccounts || createSafeMap();
    const allTAccKeys = new Set([...Object.keys(localTAcc), ...Object.keys(remoteTAcc)]);
    const mergedTrashAccounts = createSafeMap();
    for (const accKey of allTAccKeys) {
      if (!isSafeKey(accKey)) continue;
      mergedTrashAccounts[accKey] = mergeTrashAccounts(localTAcc[accKey], remoteTAcc[accKey], accKey);
    }

    return {
      settings: mergedSettings,
      settingsTs: mergedSettingsTs,
      foldersAccounts: mergedFoldersAccounts,
      trashAccounts: mergedTrashAccounts,
    };
  }

  // ---- Compact Wire Packing / Unpacking for browser.storage.sync ----

  function buildCompactPayload(snap, options = {}) {
    const { maxTitleLen = 96, tombstoneTtlMs = TOMBSTONE_TTL_MS } = options;
    const cutoff = Date.now() - tombstoneTtlMs;

    const cleanSettings = root.settings.sanitize(snap.settings);
    const syncCfg = { ...cleanSettings };
    delete syncCfg.enableSync; // Device-local preference

    const accKeys = new Set([
      ...Object.keys(snap.foldersAccounts || {}),
      ...Object.keys(snap.trashAccounts || {}),
    ]);
    const sortedAccKeys = Array.from(accKeys).filter(isSafeKey).sort();
    const accounts = {};

    for (const accKey of sortedAccKeys) {
      const fa = sanitizeFolderAccount(snap.foldersAccounts?.[accKey], accKey);
      const ta = sanitizeTrashAccount(snap.trashAccounts?.[accKey], accKey);

      const compactFolders = fa.folders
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
        ]);

      const compactItems = Object.values(fa.items)
        .sort((a, b) => a.key.localeCompare(b.key))
        .map((it) => [
          it.key,
          it.folderId,
          (it.title || '').slice(0, maxTitleLen),
          it.addedAt,
          it.updatedAt,
        ]);

      const compactTrashFolders = ta.folders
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
        ]);

      const compactTrashConvs = ta.conversations
        .slice()
        .sort((a, b) => a.key.localeCompare(b.key))
        .map((c) => [
          c.key,
          (c.title || '').slice(0, maxTitleLen),
          c.originalFolderId || '',
          (c.originalFolderName || '').slice(0, 80),
          c.trashedAt,
          c.updatedAt,
        ]);

      const filterTs = (mapObj) => {
        const out = {};
        for (const k of Object.keys(mapObj || {}).sort()) {
          const ts = Number(mapObj[k]);
          if (Number.isFinite(ts) && ts > cutoff) out[k] = ts;
        }
        return out;
      };

      const entry = {
        f: compactFolders,
        i: compactItems,
        ft: filterTs(fa.tombstones.folders),
        it: filterTs(fa.tombstones.items),
        tf: compactTrashFolders,
        tc: compactTrashConvs,
        tft: filterTs(ta.tombstones.folders),
        tct: filterTs(ta.tombstones.conversations),
      };

      const hasAnyData =
        entry.f.length > 0 ||
        entry.i.length > 0 ||
        entry.tf.length > 0 ||
        entry.tc.length > 0 ||
        Object.keys(entry.ft).length > 0 ||
        Object.keys(entry.it).length > 0 ||
        Object.keys(entry.tft).length > 0 ||
        Object.keys(entry.tct).length > 0;

      if (hasAnyData) {
        accounts[accKey] = entry;
      }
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
      const compact = buildCompactPayload(snap, opts);
      const plainJson = JSON.stringify(compact);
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

    // Pass 1: Full fidelity (96-char titles, 30-day tombstones)
    let packed = await attemptPack({ maxTitleLen: 96, tombstoneTtlMs: TOMBSTONE_TTL_MS });
    if (packed.totalBytes <= SYNC_SAFE_BUDGET_BYTES) {
      return { ok: true, ...packed };
    }

    // Pass 2: Slimmed fallback (40-char titles, 7-day tombstones) if near 100 KB quota
    packed = await attemptPack({ maxTitleLen: 40, tombstoneTtlMs: 7 * 24 * 60 * 60 * 1000 });
    if (packed.totalBytes <= SYNC_SAFE_BUDGET_BYTES) {
      return { ok: true, ...packed };
    }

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
      if (typeof chunk !== 'string') return null; // Incomplete chunk set (mid-sync)
      parts.push(chunk);
    }

    const wireStr = parts.join('');
    const jsonStr = meta.enc === 'gz' ? await gunzipFromBase64(wireStr) : wireStr;
    const payload = JSON.parse(jsonStr);
    const snapshot = unpackCompactPayload(payload);
    if (!snapshot) return null;

    return { meta, snapshot };
  }

  // ---- Export / Import JSON Backup Helpers ----

  function buildBackupObject(snap, { includeTrash = true, extensionVersion = '0.6.0' } = {}) {
    const foldersOut = {};
    for (const [accKey, acc] of Object.entries(snap.foldersAccounts || {})) {
      if (!isSafeKey(accKey)) continue;
      const clean = sanitizeFolderAccount(acc, accKey);
      foldersOut[accKey] = {
        folders: clean.folders.map(({ collapsed: _c, ...rest }) => rest),
        items: Object.values(clean.items),
      };
    }

    const trashOut = {};
    if (includeTrash) {
      for (const [accKey, acc] of Object.entries(snap.trashAccounts || {})) {
        if (!isSafeKey(accKey)) continue;
        const clean = sanitizeTrashAccount(acc, accKey);
        trashOut[accKey] = {
          folders: clean.folders,
          conversations: clean.conversations,
        };
      }
    }

    return {
      format: BACKUP_FORMAT,
      schemaVersion: BACKUP_SCHEMA_VERSION,
      extensionVersion,
      exportedAt: new Date().toISOString(),
      data: {
        settings: root.settings.sanitize(snap.settings),
        folders: { accounts: foldersOut },
        trash: { accounts: trashOut },
      },
    };
  }

  function parseBackupText(rawText) {
    if (typeof rawText !== 'string' || rawText.length === 0) {
      return { ok: false, error: 'Backup file is empty.' };
    }
    if (utf8ByteLength(rawText) > MAX_BACKUP_BYTES) {
      return { ok: false, error: 'Backup file exceeds the 5 MB safety limit.' };
    }

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return { ok: false, error: 'Invalid JSON file.' };
    }

    if (!parsed || typeof parsed !== 'object' || parsed.format !== BACKUP_FORMAT) {
      return { ok: false, error: 'Not a valid ReGroupIni backup file.' };
    }
    if (parsed.schemaVersion !== BACKUP_SCHEMA_VERSION) {
      return { ok: false, error: `Unsupported backup schema version (${parsed.schemaVersion}).` };
    }

    const data = parsed.data && typeof parsed.data === 'object' ? parsed.data : {};
    const foldersAccounts = createSafeMap();
    const trashAccounts = createSafeMap();

    let folderCount = 0;
    let filedChatCount = 0;
    let trashFolderCount = 0;
    let trashChatCount = 0;

    const rawFAcc = data.folders?.accounts && typeof data.folders.accounts === 'object' ? data.folders.accounts : {};
    for (const [accKey, acc] of Object.entries(rawFAcc)) {
      if (!isSafeKey(accKey) || !acc || typeof acc !== 'object') continue;
      // Support both array items (backup v1) and map items
      let itemsMap = acc.items;
      if (Array.isArray(acc.items)) {
        itemsMap = createSafeMap();
        for (const item of acc.items) {
          if (!item || typeof item !== 'object') continue;
          const k = canonicalKey(item.key || item.id || item.rawId);
          if (k) itemsMap[k] = item;
        }
      }
      const clean = sanitizeFolderAccount({ ...acc, items: itemsMap }, accKey);
      foldersAccounts[accKey] = clean;
      folderCount += clean.folders.length;
      filedChatCount += Object.keys(clean.items).length;
    }

    const rawTAcc = data.trash?.accounts && typeof data.trash.accounts === 'object' ? data.trash.accounts : {};
    for (const [accKey, acc] of Object.entries(rawTAcc)) {
      if (!isSafeKey(accKey) || !acc || typeof acc !== 'object') continue;
      const clean = sanitizeTrashAccount(acc, accKey);
      trashAccounts[accKey] = clean;
      trashFolderCount += clean.folders.length;
      trashChatCount += clean.conversations.length;
    }

    const now = Date.now();
    return {
      ok: true,
      exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : null,
      extensionVersion: typeof parsed.extensionVersion === 'string' ? parsed.extensionVersion : null,
      counts: {
        accounts: new Set([...Object.keys(foldersAccounts), ...Object.keys(trashAccounts)]).size,
        folders: folderCount,
        filedChats: filedChatCount,
        trashFolders: trashFolderCount,
        trashChats: trashChatCount,
      },
      snapshot: {
        settings: data.settings ? root.settings.sanitize(data.settings) : null,
        settingsTs: now,
        foldersAccounts,
        trashAccounts,
      },
    };
  }

  root.syncCodec = {
    SYNC_QUOTA_BYTES,
    SYNC_SAFE_BUDGET_BYTES,
    SYNC_META_KEY,
    SYNC_CHUNK_PREFIX,
    utf8ByteLength,
    sanitizeFolderAccount,
    sanitizeTrashAccount,
    mergeFullSnapshots,
    buildCompactPayload,
    packForSyncStorage,
    unpackFromSyncStorage,
    buildBackupObject,
    parseBackupText,
  };
})();
