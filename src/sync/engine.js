(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { isSafeKey, log } = root.dom;
  const {
    SYNC_QUOTA_BYTES,
    SYNC_META_KEY,
    SYNC_CHUNK_PREFIX,
    mergeFullSnapshots,
    packForSyncStorage,
    unpackFromSyncStorage,
    buildBackupObject,
    parseBackupText,
    readLocalMeta,
    writeLocalMeta,
    readLocalSnapshot,
    writeLocalSnapshot,
    measureRemoteSync,
    clearLocalExtensionData,
    clearRemoteSyncData,
  } = root.sync;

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
      const meta = await readLocalMeta(this.api);
      if (meta.deviceId && isSafeKey(meta.deviceId)) {
        this.deviceId = meta.deviceId;
        return this.deviceId;
      }
      this.deviceId = generateDeviceId();
      await writeLocalMeta(this.api, { deviceId: this.deviceId });
      return this.deviceId;
    }

    readLocalSnapshot() {
      return readLocalSnapshot(this.api);
    }

    writeLocalSnapshot(snap) {
      return writeLocalSnapshot(this.api, snap);
    }

    async init() {
      if (this.initialized) return;
      this.initialized = true;
      await this._ensureDeviceId();

      if (this.api?.storage?.onChanged) {
        this.api.storage.onChanged.addListener((changes, areaName) => {
          if (areaName !== 'sync') return;
          const touchedSync = Object.keys(changes).some(
            (k) => k === SYNC_META_KEY || k.startsWith(SYNC_CHUNK_PREFIX)
          );
          if (!touchedSync) return;

          const metaChange = changes[SYNC_META_KEY]?.newValue;
          if (
            metaChange &&
            metaChange.dev === this.deviceId &&
            metaChange.hash &&
            metaChange.hash === this.lastPushedHash
          ) {
            return;
          }
          this._schedulePull();
        });
      }

      const settings = await root.settings.load();
      if (settings.enableSync && this.hasSyncApi()) {
        this.syncNow().catch((err) => log('warn', 'Initial Firefox Sync failed:', err));
      }
    }

    _schedulePull() {
      if (this.pushTimer !== null) clearTimeout(this.pushTimer);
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
          const remote = pushOnly ? null : await unpackFromSyncStorage(allSyncData);

          let finalSnap = localSnap;
          let pulledChanges = false;

          if (remote && remote.snapshot) {
            const localPackedBefore = await packForSyncStorage(localSnap, deviceId);
            finalSnap = mergeFullSnapshots(localSnap, remote.snapshot);
            const mergedPackedCheck = await packForSyncStorage(finalSnap, deviceId);
            pulledChanges =
              localPackedBefore.ok &&
              mergedPackedCheck.ok &&
              localPackedBefore.hash !== mergedPackedCheck.hash;

            if (pulledChanges) await this.writeLocalSnapshot(finalSnap);
          }

          const packed = await packForSyncStorage(finalSnap, deviceId);
          if (!packed.ok) {
            await writeLocalMeta(this.api, {
              lastError: packed.error,
              bytesUsed: packed.totalBytes,
              quotaBytes: SYNC_QUOTA_BYTES,
            });
            return { ok: false, error: packed.error, ...(await this.getSyncStatus()) };
          }

          const remoteHash = remote?.meta?.hash || null;
          const needsPush = pushOnly || forcePush || remoteHash !== packed.hash;

          if (needsPush) {
            this.lastPushedHash = packed.hash;
            await this.api.storage.sync.set(packed.batch);

            const staleKeys = Object.keys(allSyncData || {}).filter((k) => {
              if (!k.startsWith(SYNC_CHUNK_PREFIX)) return false;
              const idx = Number(k.slice(SYNC_CHUNK_PREFIX.length));
              return Number.isInteger(idx) && idx >= packed.chunkCount;
            });
            if (staleKeys.length > 0) await this.api.storage.sync.remove(staleKeys);
          }

          const direction =
            pulledChanges && needsPush
              ? 'merge'
              : pulledChanges
                ? 'pull'
                : needsPush
                  ? 'push'
                  : 'idle';

          await writeLocalMeta(this.api, {
            lastSyncAt: Date.now(),
            lastSyncDirection: direction,
            lastError: null,
            bytesUsed: packed.totalBytes,
            quotaBytes: SYNC_QUOTA_BYTES,
            compressed: packed.compressed,
            chunkCount: packed.chunkCount,
          });

          return { ok: true, direction, ...(await this.getSyncStatus()) };
        } catch (err) {
          const msg = err?.message || 'Firefox Sync error';
          const errCode = /quota/i.test(msg) ? 'quota_exceeded' : msg;
          log('warn', 'Firefox Sync failed:', err);
          await writeLocalMeta(this.api, { lastError: errCode });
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
      const meta = await readLocalMeta(this.api);
      const available = this.hasSyncApi();

      const measured = available
        ? await measureRemoteSync(this.api, Number(meta.bytesUsed) || 0, Number(meta.chunkCount) || 0)
        : { bytesUsed: Number(meta.bytesUsed) || 0, chunkCount: Number(meta.chunkCount) || 0, hasRemoteData: false };

      return {
        available,
        enabled: Boolean(settings.enableSync),
        hasRemoteData: measured.hasRemoteData,
        bytesUsed: measured.bytesUsed,
        quotaBytes: SYNC_QUOTA_BYTES,
        percentUsed: Math.min(100, Math.round((measured.bytesUsed / SYNC_QUOTA_BYTES) * 100)),
        compressed: Boolean(meta.compressed),
        chunkCount: measured.chunkCount,
        lastSyncAt: Number(meta.lastSyncAt) || null,
        lastSyncDirection: meta.lastSyncDirection || null,
        lastError: meta.lastError || null,
      };
    }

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
      const version = this.api?.runtime?.getManifest?.()?.version || '0.7.1';
      return buildBackupObject(snap, { includeTrash, extensionVersion: version });
    }

    parseBackupFile(rawText) {
      return parseBackupText(rawText);
    }

    async importBackup(parsedBackup, { mode = 'merge' } = {}) {
      if (!parsedBackup || !parsedBackup.ok || !parsedBackup.snapshot) {
        return { ok: false, error: 'Invalid backup payload.' };
      }

      const localSnap = await this.readLocalSnapshot();
      const nextSnap =
        mode === 'replace'
          ? {
              settings: parsedBackup.snapshot.settings
                ? { ...parsedBackup.snapshot.settings, enableSync: localSnap.settings.enableSync }
                : localSnap.settings,
              settingsTs: Date.now(),
              foldersAccounts: parsedBackup.snapshot.foldersAccounts,
              trashAccounts: parsedBackup.snapshot.trashAccounts,
            }
          : mergeFullSnapshots(localSnap, parsedBackup.snapshot);

      await this.writeLocalSnapshot(nextSnap);

      let syncRes = null;
      if (nextSnap.settings.enableSync && this.hasSyncApi()) {
        syncRes = await this.syncNow({ forcePush: true, pushOnly: mode === 'replace' });
      }

      return {
        ok: true,
        mode,
        summary: await this.getLocalSummary(),
        sync: syncRes,
      };
    }

    clearLocalData() {
      return clearLocalExtensionData(this.api);
    }

    async clearSyncCloudData() {
      if (!this.hasSyncApi()) return;
      await clearRemoteSyncData(this.api);
      this.lastPushedHash = null;
      await writeLocalMeta(this.api, {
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
