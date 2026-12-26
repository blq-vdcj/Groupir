(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { TOMBSTONE_TTL_MS } = root.schema;
  const {
    SYNC_SCHEMA_VERSION,
    utf8ByteLength,
    fnv1aHex,
    gzipToBase64,
    gunzipFromBase64,
    buildCompactPayload,
    unpackCompactPayload,
  } = root.sync;

  const SYNC_QUOTA_BYTES = 102400; // Firefox/Chrome Sync: 100 KiB total
  const SYNC_SAFE_BUDGET_BYTES = 98000;
  const SYNC_ITEM_SAFE_BYTES = 7800; // Strictly below 8,192 B QUOTA_BYTES_PER_ITEM
  const SYNC_META_KEY = 'rgi_sync_meta';
  const SYNC_CHUNK_PREFIX = 'rgi_sync_c';

  function splitByItemByteBudget(str, maxItemBytes = SYNC_ITEM_SAFE_BYTES) {
    if (!str) return [''];
    const chunks = [];
    let pos = 0;
    while (pos < str.length) {
      const keyOverhead = utf8ByteLength(`${SYNC_CHUNK_PREFIX}${chunks.length}`) + 2;
      const budget = Math.max(256, maxItemBytes - keyOverhead);
      let hi = Math.min(str.length, pos + budget);
      // Avoid splitting a UTF-16 surrogate pair
      if (hi < str.length && hi > pos) {
        const code = str.charCodeAt(hi - 1);
        if (code >= 0xd800 && code <= 0xdbff) hi -= 1;
      }
      let slice = str.slice(pos, hi);
      while (hi > pos + 1 && utf8ByteLength(JSON.stringify(slice)) > budget) {
        const ratio = budget / Math.max(budget + 1, utf8ByteLength(JSON.stringify(slice)));
        hi = Math.max(pos + 1, pos + Math.floor((hi - pos) * Math.min(0.95, ratio)));
        if (hi < str.length && hi > pos) {
          const code = str.charCodeAt(hi - 1);
          if (code >= 0xd800 && code <= 0xdbff) hi = Math.max(pos + 1, hi - 1);
        }
        slice = str.slice(pos, hi);
      }
      chunks.push(slice);
      pos = hi;
    }
    return chunks;
  }

  async function packForSyncStorage(snap, deviceId) {
    const attemptPack = async (opts) => {
      const plainJson = JSON.stringify(buildCompactPayload(snap, opts));
      const hash = fnv1aHex(plainJson);

      const gzB64 = await gzipToBase64(plainJson);
      const useGzip = Boolean(gzB64 && gzB64.length < plainJson.length);
      const wireStr = useGzip ? gzB64 : plainJson;

      const chunks = splitByItemByteBudget(wireStr);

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
    if (!allSyncData || typeof allSyncData !== 'object') return { status: 'empty' };
    const meta = allSyncData[SYNC_META_KEY];
    if (!meta) return { status: 'empty' };
    if (typeof meta !== 'object') return { status: 'corrupt', reason: 'invalid_sync_meta' };
    if (meta.v !== SYNC_SCHEMA_VERSION) {
      return { status: 'unsupported', reason: `unsupported_schema_v${meta.v}` };
    }

    const count = Number(meta.n);
    if (!Number.isInteger(count) || count < 1 || count > 256) {
      return { status: 'corrupt', reason: 'invalid_chunk_count' };
    }

    const parts = [];
    for (let i = 0; i < count; i += 1) {
      const chunk = allSyncData[`${SYNC_CHUNK_PREFIX}${i}`];
      if (typeof chunk !== 'string') return { status: 'corrupt', reason: 'missing_sync_chunk' };
      parts.push(chunk);
    }

    try {
      const wireStr = parts.join('');
      const jsonStr = meta.enc === 'gz' ? await gunzipFromBase64(wireStr) : wireStr;
      const snapshot = unpackCompactPayload(JSON.parse(jsonStr));
      return snapshot ? { status: 'ok', meta, snapshot } : { status: 'corrupt', reason: 'invalid_sync_payload' };
    } catch {
      return { status: 'corrupt', reason: 'corrupt_sync_payload' };
    }
  }

  root.sync = Object.assign(root.sync || {}, {
    SYNC_QUOTA_BYTES,
    SYNC_ITEM_SAFE_BYTES,
    SYNC_META_KEY,
    SYNC_CHUNK_PREFIX,
    splitByItemByteBudget,
    packForSyncStorage,
    unpackFromSyncStorage,
  });
})();
