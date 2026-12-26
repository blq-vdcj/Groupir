(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { createSafeMap } = root.dom;
  const {
    STORAGE_KEYS,
    sanitizeFolderAccount,
    sanitizeTrashAccount,
    sanitizeAccountsMap,
  } = root.schema;
  const {
    SYNC_META_KEY,
    SYNC_CHUNK_PREFIX,
    PROMPTS_KEY,
    TAGS_KEY,
    EXTRAS_TOMBSTONES_KEY,
    sanitizeExtrasTombstones,
    utf8ByteLength,
  } = root.sync;

  let lockChain = Promise.resolve();

  function withSyncLock(fn) {
    if (typeof navigator !== 'undefined' && navigator.locks && typeof navigator.locks.request === 'function') {
      return navigator.locks.request('groupir-sync', fn);
    }
    const next = lockChain.then(fn, fn);
    lockChain = next.catch(() => {});
    return next;
  }

  async function readLocalMeta(api) {
    if (!api?.storage?.local) return {};
    try {
      const res = await api.storage.local.get(STORAGE_KEYS.SYNC_LOCAL_META);
      const raw = res ? res[STORAGE_KEYS.SYNC_LOCAL_META] : null;
      return raw && typeof raw === 'object' ? raw : {};
    } catch {
      return {};
    }
  }

  async function writeLocalMeta(api, partial) {
    if (!api?.storage?.local) return;
    try {
      const prev = await readLocalMeta(api);
      await api.storage.local.set({ [STORAGE_KEYS.SYNC_LOCAL_META]: { ...prev, ...partial } });
    } catch {
      // Ignore meta write failures
    }
  }

  async function readLocalSnapshot(api) {
    const settings = await root.settings.load();
    if (!api?.storage?.local) {
      return {
        settings,
        settingsTs: 0,
        foldersAccounts: createSafeMap(),
        trashAccounts: createSafeMap(),
        extrasTombstones: sanitizeExtrasTombstones(null),
      };
    }

    const res = await api.storage.local.get([
      STORAGE_KEYS.FOLDERS,
      STORAGE_KEYS.TRASH,
      STORAGE_KEYS.GITHUB_LINKS,
      PROMPTS_KEY,
      TAGS_KEY,
      EXTRAS_TOMBSTONES_KEY,
      root.settings.SETTINGS_META_KEY,
    ]);

    return {
      settings,
      settingsTs: Number(res?.[root.settings.SETTINGS_META_KEY]) || 0,
      foldersAccounts: sanitizeAccountsMap(res?.[STORAGE_KEYS.FOLDERS]?.accounts, sanitizeFolderAccount),
      trashAccounts: sanitizeAccountsMap(res?.[STORAGE_KEYS.TRASH]?.accounts, sanitizeTrashAccount),
      prompts: Array.isArray(res?.[PROMPTS_KEY]) ? res[PROMPTS_KEY] : null,
      tags: res?.[TAGS_KEY] && typeof res[TAGS_KEY] === 'object' ? res[TAGS_KEY] : createSafeMap(),
      githubAccounts:
        res?.[STORAGE_KEYS.GITHUB_LINKS]?.accounts && typeof res[STORAGE_KEYS.GITHUB_LINKS].accounts === 'object'
          ? res[STORAGE_KEYS.GITHUB_LINKS].accounts
          : createSafeMap(),
      extrasTombstones: sanitizeExtrasTombstones(res?.[EXTRAS_TOMBSTONES_KEY]),
    };
  }

  async function writeLocalSnapshot(api, snap) {
    if (!api?.storage?.local) return;
    const payload = {
      [root.settings.STORAGE_KEY]: root.settings.sanitize(snap.settings),
      [root.settings.SETTINGS_META_KEY]: Number(snap.settingsTs) || Date.now(),
      [STORAGE_KEYS.FOLDERS]: { accounts: snap.foldersAccounts || createSafeMap() },
      [STORAGE_KEYS.TRASH]: { accounts: snap.trashAccounts || createSafeMap() },
    };
    if (Array.isArray(snap.prompts)) {
      payload[PROMPTS_KEY] = snap.prompts;
    }
    if (snap.tags && typeof snap.tags === 'object') {
      payload[TAGS_KEY] = snap.tags;
    }
    if (snap.githubAccounts && typeof snap.githubAccounts === 'object') {
      payload[STORAGE_KEYS.GITHUB_LINKS] = { accounts: snap.githubAccounts };
    }
    if (snap.extrasTombstones && typeof snap.extrasTombstones === 'object') {
      payload[EXTRAS_TOMBSTONES_KEY] = sanitizeExtrasTombstones(snap.extrasTombstones);
    }
    await api.storage.local.set(payload);
  }

  async function measureRemoteSync(api, fallbackBytes, fallbackChunks) {
    let bytesUsed = fallbackBytes;
    let chunkCount = fallbackChunks;
    let hasRemoteData = false;

    try {
      const allSync = await api.storage.sync.get(null);
      if (allSync && typeof allSync === 'object') {
        let exactBytes = 0;
        for (const [k, v] of Object.entries(allSync)) {
          if (k === SYNC_META_KEY || k.startsWith(SYNC_CHUNK_PREFIX)) {
            exactBytes += utf8ByteLength(k) + utf8ByteLength(JSON.stringify(v));
          }
        }
        if (allSync[SYNC_META_KEY]) {
          hasRemoteData = true;
          bytesUsed = exactBytes;
          chunkCount = Number(allSync[SYNC_META_KEY].n) || 0;
        }
      }
    } catch {
      // Keep cached meta values
    }

    return { bytesUsed, chunkCount, hasRemoteData };
  }

  async function clearLocalExtensionData(api) {
    if (!api?.storage?.local) return;
    await api.storage.local.remove([
      STORAGE_KEYS.FOLDERS,
      STORAGE_KEYS.TRASH,
      STORAGE_KEYS.PENDING_CHAT,
      STORAGE_KEYS.PROMPTS,
      STORAGE_KEYS.TAGS,
      STORAGE_KEYS.EXTRAS_TOMBSTONES,
      STORAGE_KEYS.GITHUB_LINKS,
      STORAGE_KEYS.GITHUB_TOKEN,
      STORAGE_KEYS.GIST_TOKEN,
      STORAGE_KEYS.GIST_META,
      STORAGE_KEYS.USAGE_LIMITS,
      STORAGE_KEYS.SYNC_LOCAL_META,
      root.settings.SETTINGS_META_KEY,
    ]);
    await root.settings.save({ enableSync: false, enableGistSync: false }, { fromSync: true });
  }

  async function clearRemoteSyncData(api) {
    const allSync = await api.storage.sync.get(null);
    const ownedKeys = Object.keys(allSync || {}).filter(
      (k) => k === SYNC_META_KEY || k.startsWith(SYNC_CHUNK_PREFIX)
    );
    if (ownedKeys.length > 0) await api.storage.sync.remove(ownedKeys);
  }

  root.sync = Object.assign(root.sync || {}, {
    withSyncLock,
    readLocalMeta,
    writeLocalMeta,
    readLocalSnapshot,
    writeLocalSnapshot,
    measureRemoteSync,
    clearLocalExtensionData,
    clearRemoteSyncData,
  });
})();
