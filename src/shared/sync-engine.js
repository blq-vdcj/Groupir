(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { isSafeKey, createSafeMap, log } = root.dom;
  const codec = root.syncCodec;

  const FOLDERS_KEY = 'regroupini_folders_v1';
  const TRASH_KEY = 'regroupini_trash_v1';
  const PENDING_KEY = 'regroupini_pending_chat_v1';
  const SYNC_LOCAL_META_KEY = 'regroupini_sync_meta_v1';
  const PUSH_DEBOUNCE_MS = 1200;

  function generateDeviceId() {
    return `dev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  }

  class SyncEngine {
    constructor() {
      this.initialized = false;
      this.deviceId = null;
      this.pushTimer = null;
      this.inflightSync = null;
      this.lastPushedHash = null;
    }

    get api() {
      return root.extApi;
    }

    hasSyncApi() {
      return Boolean(this.api && this.api.storage && this.api.storage.sync);
    }

    async _ensureDeviceId() {
      if (this.deviceId) return this.deviceId;
      const meta = await this._readLocalMeta();
      if (meta.deviceId && isSafeKey(meta.deviceId)) {
        this.deviceId = meta.deviceId;
        return this.deviceId;
      }
      this.deviceId = generateDeviceId();
      await this._writeLocalMeta({ deviceId: this.deviceId });
      return this.deviceId;
    }

    async _readLocalMeta() {
      if (!this.api?.storage?.local) return {};
      try {
        const res = await this.api.storage.local.get(SYNC_LOCAL_META_KEY);
        const raw = res ? res[SYNC_LOCAL_META_KEY] : null;
        return raw && typeof raw === 'object' ? raw : {};
      } catch {
        return {};
      }
    }

    async _writeLocalMeta(partial) {
      if (!this.api?.storage?.local) return;
      try {
        const prev = await this._readLocalMeta();
        const next = { ...prev, ...partial };
        await this.api.storage.local.set({ [SYNC_LOCAL_META_KEY]: next });
      } catch {
        // Ignore meta write failures
      }
    }

    async readLocalSnapshot() {
      const settings = await root.settings.load();
      const api = this.api;
      if (!api?.storage?.local) {
        return {
          settings,
          settingsTs: 0,
          foldersAccounts: createSafeMap(),
          trashAccounts: createSafeMap(),
        };
      }

      const res = await api.storage.local.get([
        FOLDERS_KEY,
        TRASH_KEY,
        root.settings.SETTINGS_META_KEY,
      ]);

      const rawFAcc = res?.[FOLDERS_KEY]?.accounts || {};
      const foldersAccounts = createSafeMap();
      for (const [accKey, acc] of Object.entries(rawFAcc)) {
        if (!isSafeKey(accKey)) continue;
        foldersAccounts[accKey] = codec.sanitizeFolderAccount(acc, accKey);
      }

      const rawTAcc = res?.[TRASH_KEY]?.accounts || {};
      const trashAccounts = createSafeMap();
      for (const [accKey, acc] of Object.entries(rawTAcc)) {
        if (!isSafeKey(accKey)) continue;
        trashAccounts[accKey] = codec.sanitizeTrashAccount(acc, accKey);
      }

      return {
        settings,
        settingsTs: Number(res?.[root.settings.SETTINGS_META_KEY]) || 0,
        foldersAccounts,
        trashAccounts,
      };
    }

    async writeLocalSnapshot(snap) {
      if (!this.api?.storage?.local) return;
      const cleanSettings = root.settings.sanitize(snap.settings);
      await this.api.storage.local.set({
        [root.settings.STORAGE_KEY]: cleanSettings,
        [root.settings.SETTINGS_META_KEY]: Number(snap.settingsTs) || Date.now(),
        [FOLDERS_KEY]: { accounts: snap.foldersAccounts || createSafeMap() },
        [TRASH_KEY]: { accounts: snap.trashAccounts || createSafeMap() },
      });
    }

    async init() {
      if (this.initialized) return;
      this.initialized = true;
      await this._ensureDeviceId();

      if (this.api?.storage?.onChanged) {
        this.api.storage.onChanged.addListener((changes, areaName) => {
          if (areaName !== 'sync') return;
          const touchedSync = Object.keys(changes).some(
            (k) => k === codec.SYNC_META_KEY || k.startsWith(codec.SYNC_CHUNK_PREFIX)
          );
          if (!touchedSync) return;

          const metaChange = changes[codec.SYNC_META_KEY]?.newValue;
          if (
            metaChange &&
            metaChange.dev === this.deviceId &&
            metaChange.hash &&
            metaChange.hash === this.lastPushedHash
          ) {
            return;
          }

          // Debounce briefly so multi-chunk updates arrive together before pulling
          this._schedulePull();
        });
      }

      const settings = await root.settings.load();
      if (settings.enableSync && this.hasSyncApi()) {
        this.syncNow().catch((err) => log('warn', 'Initial Firefox Sync failed:', err));
      }
    }

    _schedulePull() {
      if (this.pushTimer !== null) {
        clearTimeout(this.pushTimer);
        this.pushTimer = null;
      }
      this.pushTimer = setTimeout(() => {
        this.pushTimer = null;
        this.syncNow().catch((err) => log('warn', 'Incoming Firefox Sync merge failed:', err));
      }, 450);
    }

    schedulePush() {
      if (!this.hasSyncApi()) return;
      if (this.pushTimer !== null) clearTimeout(this.pushTimer);
      this.pushTimer = setTimeout(async () => {
        this.pushTimer = null;
        const settings = await root.settings.load();
        if (!settings.enableSync) return;
        this.syncNow().catch((err) => log('warn', 'Scheduled Firefox Sync push failed:', err));
      }, PUSH_DEBOUNCE_MS);
    }

    async syncNow(options = {}) {
      const { forcePush = false, pushOnly = false } = options;
      if (this.inflightSync) return this.inflightSync;

      const run = async () => {
        if (!this.hasSyncApi()) {
          return { ok: false, error: 'sync_unavailable', ...(await this.getSyncStatus()) };
        }

        const deviceId = await this._ensureDeviceId();
        const localSnap = await this.readLocalSnapshot();
        if (!localSnap.settings.enableSync && !forcePush && !pushOnly) {
          return { ok: false, error: 'sync_disabled', ...(await this.getSyncStatus()) };
        }

        try {
          const allSyncData = await this.api.storage.sync.get(null);
          const remote = pushOnly ? null : await codec.unpackFromSyncStorage(allSyncData);

          let finalSnap = localSnap;
          let pulledChanges = false;

          if (remote && remote.snapshot) {
            const localPackedBefore = await codec.packForSyncStorage(localSnap, deviceId);
            finalSnap = codec.mergeFullSnapshots(localSnap, remote.snapshot);
            const mergedPackedCheck = await codec.packForSyncStorage(finalSnap, deviceId);
            pulledChanges =
              localPackedBefore.ok &&
              mergedPackedCheck.ok &&
              localPackedBefore.hash !== mergedPackedCheck.hash;

            if (pulledChanges) {
              await this.writeLocalSnapshot(finalSnap);
            }
          }

          const packed = await codec.packForSyncStorage(finalSnap, deviceId);
          if (!packed.ok) {
            await this._writeLocalMeta({
              lastError: packed.error,
              bytesUsed: packed.totalBytes,
              quotaBytes: codec.SYNC_QUOTA_BYTES,
            });
            return { ok: false, error: packed.error, ...(await this.getSyncStatus()) };
          }

          const remoteHash = remote?.meta?.hash || null;
          const needsPush = pushOnly || forcePush || remoteHash !== packed.hash;

          if (needsPush) {
            this.lastPushedHash = packed.hash;
            await this.api.storage.sync.set(packed.batch);

            // Clean up any stale chunks from previous larger syncs
            const staleKeys = Object.keys(allSyncData || {}).filter((k) => {
              if (!k.startsWith(codec.SYNC_CHUNK_PREFIX)) return false;
              const idx = Number(k.slice(codec.SYNC_CHUNK_PREFIX.length));
              return Number.isInteger(idx) && idx >= packed.chunkCount;
            });
            if (staleKeys.length > 0) {
              await this.api.storage.sync.remove(staleKeys);
            }
          }

          const direction =
            pulledChanges && needsPush
              ? 'merge'
              : pulledChanges
                ? 'pull'
                : needsPush
                  ? 'push'
                  : 'idle';

          await this._writeLocalMeta({
            lastSyncAt: Date.now(),
            lastSyncDirection: direction,
            lastError: null,
            bytesUsed: packed.totalBytes,
            quotaBytes: codec.SYNC_QUOTA_BYTES,
            compressed: packed.compressed,
            chunkCount: packed.chunkCount,
          });

          return { ok: true, direction, ...(await this.getSyncStatus()) };
        } catch (err) {
          const msg = err?.message || 'Firefox Sync error';
          const errCode = /quota/i.test(msg) ? 'quota_exceeded' : msg;
          log('warn', 'Firefox Sync failed:', err);
          await this._writeLocalMeta({ lastError: errCode });
          return { ok: false, error: errCode, ...(await this.getSyncStatus()) };
        }
      };

      this.inflightSync = run().finally(() => {
        this.inflightSync = null;
      });
      return this.inflightSync;
    }

    async getSyncStatus() {
      const settings = await root.settings.load();
      const meta = await this._readLocalMeta();
      const available = this.hasSyncApi();

      let bytesUsed = Number(meta.bytesUsed) || 0;
      let chunkCount = Number(meta.chunkCount) || 0;
      let hasRemoteData = false;

      if (available) {
        try {
          const allSync = await this.api.storage.sync.get(null);
          if (allSync && typeof allSync === 'object') {
            let exactBytes = 0;
            for (const [k, v] of Object.entries(allSync)) {
              if (k === codec.SYNC_META_KEY || k.startsWith(codec.SYNC_CHUNK_PREFIX)) {
                exactBytes += codec.utf8ByteLength(k) + codec.utf8ByteLength(JSON.stringify(v));
              }
            }
            if (allSync[codec.SYNC_META_KEY]) {
              hasRemoteData = true;
              bytesUsed = exactBytes;
              chunkCount = Number(allSync[codec.SYNC_META_KEY].n) || 0;
            }
          }
        } catch {
          // Keep cached meta values
        }
      }

      return {
        available,
        enabled: Boolean(settings.enableSync),
        hasRemoteData,
        bytesUsed,
        quotaBytes: codec.SYNC_QUOTA_BYTES,
        percentUsed: Math.min(100, Math.round((bytesUsed / codec.SYNC_QUOTA_BYTES) * 100)),
        compressed: Boolean(meta.compressed),
        chunkCount,
        lastSyncAt: Number(meta.lastSyncAt) || null,
        lastSyncDirection: meta.lastSyncDirection || null,
        lastError: meta.lastError || null,
      };
    }

    // ---- Backup Export / Import & Reset ----

    async getLocalSummary() {
      const snap = await this.readLocalSnapshot();
      let folders = 0;
      let filedChats = 0;
      let trashFolders = 0;
      let trashChats = 0;

      for (const acc of Object.values(snap.foldersAccounts)) {
        folders += acc.folders.length;
        filedChats += Object.keys(acc.items).length;
      }
      for (const acc of Object.values(snap.trashAccounts)) {
        trashFolders += acc.folders.length;
        trashChats += acc.conversations.length;
      }

      return {
        accounts: new Set([
          ...Object.keys(snap.foldersAccounts),
          ...Object.keys(snap.trashAccounts),
        ]).size,
        folders,
        filedChats,
        trashFolders,
        trashChats,
      };
    }

    async exportBackup({ includeTrash = true } = {}) {
      const snap = await this.readLocalSnapshot();
      const version = this.api?.runtime?.getManifest?.()?.version || '0.6.0';
      return codec.buildBackupObject(snap, { includeTrash, extensionVersion: version });
    }

    parseBackupFile(rawText) {
      return codec.parseBackupText(rawText);
    }

    async importBackup(parsedBackup, { mode = 'merge' } = {}) {
      if (!parsedBackup || !parsedBackup.ok || !parsedBackup.snapshot) {
        return { ok: false, error: 'Invalid backup payload.' };
      }

      const localSnap = await this.readLocalSnapshot();
      let nextSnap;

      if (mode === 'replace') {
        const nextSettings = parsedBackup.snapshot.settings
          ? { ...parsedBackup.snapshot.settings, enableSync: localSnap.settings.enableSync }
          : localSnap.settings;
        nextSnap = {
          settings: nextSettings,
          settingsTs: Date.now(),
          foldersAccounts: parsedBackup.snapshot.foldersAccounts,
          trashAccounts: parsedBackup.snapshot.trashAccounts,
        };
      } else {
        nextSnap = codec.mergeFullSnapshots(localSnap, parsedBackup.snapshot);
      }

      await this.writeLocalSnapshot(nextSnap);

      let syncRes = null;
      if (nextSnap.settings.enableSync && this.hasSyncApi()) {
        syncRes = await this.syncNow({
          forcePush: true,
          pushOnly: mode === 'replace',
        });
      }

      return {
        ok: true,
        mode,
        summary: await this.getLocalSummary(),
        sync: syncRes,
      };
    }

    async clearLocalData() {
      if (!this.api?.storage?.local) return;
      await this.api.storage.local.remove([FOLDERS_KEY, TRASH_KEY, PENDING_KEY]);
    }

    async clearSyncCloudData() {
      if (!this.hasSyncApi()) return;
      const allSync = await this.api.storage.sync.get(null);
      const ownedKeys = Object.keys(allSync || {}).filter(
        (k) => k === codec.SYNC_META_KEY || k.startsWith(codec.SYNC_CHUNK_PREFIX)
      );
      if (ownedKeys.length > 0) {
        await this.api.storage.sync.remove(ownedKeys);
      }
      this.lastPushedHash = null;
      await this._writeLocalMeta({
        lastSyncAt: null,
        lastSyncDirection: null,
        lastError: null,
        bytesUsed: 0,
        chunkCount: 0,
      });
    }
  }

  root.syncEngine = new SyncEngine();
})();
