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

  const SYNC_QUOTA_BYTES = 102400; // Firefox Sync: 100 KiB total
  const SYNC_SAFE_BUDGET_BYTES = 98000;
  const SYNC_CHUNK_MAX_CHARS = 6600; // Well below Firefox's 8,192 B per-item limit
  const SYNC_META_KEY = 'rgi_sync_meta';
  const SYNC_CHUNK_PREFIX = 'rgi_sync_c';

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
