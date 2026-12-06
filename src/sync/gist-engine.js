(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { log } = root.dom;
  const { STORAGE_KEYS } = root.schema;
  const {
    utf8ByteLength,
    fnv1aHex,
    buildCompactPayload,
    unpackCompactPayload,
    mergeFullSnapshots,
    readLocalSnapshot,
    writeLocalSnapshot,
  } = root.sync;

  const PUSH_DEBOUNCE_MS = 2200;

  function hasAnyUserData(snap) {
    for (const acc of Object.values(snap?.foldersAccounts || {})) {
      if ((acc?.folders?.length || 0) > 0 || Object.keys(acc?.items || {}).length > 0) return true;
    }
    for (const acc of Object.values(snap?.trashAccounts || {})) {
      if ((acc?.folders?.length || 0) > 0 || (acc?.conversations?.length || 0) > 0) return true;
    }
    if (Array.isArray(snap?.prompts) && snap.prompts.length > 0) return true;
    if (snap?.tags && Object.keys(snap.tags).length > 0) return true;
    for (const acc of Object.values(snap?.githubAccounts || {})) {
      if (Object.keys(acc?.folders || {}).length > 0 || Object.keys(acc?.chats || {}).length > 0) return true;
    }
    return false;
  }

  class GistSyncEngine {
    constructor() {
      this.initialized = false;
      this.pushTimer = null;
      this.inflight = null;
    }

    get api() {
      return root.extApi;
    }

    async _readMeta() {
      if (!this.api?.storage?.local) return {};
      try {
        const res = await this.api.storage.local.get(STORAGE_KEYS.GIST_META);
        return res?.[STORAGE_KEYS.GIST_META] && typeof res[STORAGE_KEYS.GIST_META] === 'object'
          ? res[STORAGE_KEYS.GIST_META]
          : {};
      } catch {
        return {};
      }
    }

    async _writeMeta(partial) {
      if (!this.api?.storage?.local) return;
      try {
        const prev = await this._readMeta();
        await this.api.storage.local.set({ [STORAGE_KEYS.GIST_META]: { ...prev, ...partial } });
      } catch {
        // Ignore meta write errors
      }
    }

    async init() {
      if (this.initialized) return;
      this.initialized = true;
      const settings = await root.settings.load();
      if (settings.enableGistSync) {
        this.syncNow().catch((err) => log('warn', 'Initial GitHub Gist Sync failed:', err));
      }
    }

    schedulePush() {
      if (!this.api?.runtime?.sendMessage) return;
      if (this.pushTimer !== null) clearTimeout(this.pushTimer);
      this.pushTimer = setTimeout(async () => {
        this.pushTimer = null;
        const settings = await root.settings.load();
        if (!settings.enableGistSync) return;
        this.syncNow().catch((err) => log('warn', 'Scheduled GitHub Gist Sync failed:', err));
      }, PUSH_DEBOUNCE_MS);
    }

    async syncNow({ forcePush = false } = {}) {
      if (this.inflight) return this.inflight;

      const run = async () => {
        if (!this.api?.runtime?.sendMessage) {
          return { ok: false, error: 'runtime_unavailable', ...(await this.getStatus()) };
        }

        const localSnap = await readLocalSnapshot(this.api);
        if (!localSnap.settings.enableGistSync && !forcePush) {
          return { ok: false, error: 'gist_sync_disabled', ...(await this.getStatus()) };
        }

        try {
          const pullRes = await this.api.runtime.sendMessage({ type: 'RGI_GIST_PULL' });
          if (!pullRes || !pullRes.ok) {
            const errCode = pullRes?.reason || 'pull_failed';
            await this._writeMeta({ lastError: errCode });
            return { ok: false, error: errCode, ...(await this.getStatus()) };
          }

          let remoteSnap = null;
          let remoteHash = null;
          if (pullRes.found && typeof pullRes.content === 'string') {
            try {
              const parsed = JSON.parse(pullRes.content);
              remoteSnap = unpackCompactPayload(parsed);
              if (remoteSnap) {
                remoteHash = fnv1aHex(JSON.stringify(buildCompactPayload(remoteSnap)));
              }
            } catch {
              remoteSnap = null;
            }
          }

          const localJsonBefore = JSON.stringify(buildCompactPayload(localSnap));
          const localHashBefore = fnv1aHex(localJsonBefore);

          let finalSnap = localSnap;
          let pulledChanges = false;
          if (remoteSnap) {
            finalSnap = mergeFullSnapshots(localSnap, remoteSnap);
            const mergedHash = fnv1aHex(JSON.stringify(buildCompactPayload(finalSnap)));
            pulledChanges = mergedHash !== localHashBefore;
            if (pulledChanges) {
              await writeLocalSnapshot(this.api, finalSnap);
            }
          }

          const finalJson = JSON.stringify(buildCompactPayload(finalSnap));
          const finalHash = fnv1aHex(finalJson);
          const skipEmptyInitial = !forcePush && !remoteSnap && !hasAnyUserData(finalSnap);
          const needsPush = !skipEmptyInitial && (forcePush || finalHash !== remoteHash);

          let gistId = pullRes.gistId || '';
          if (needsPush) {
            const pushRes = await this.api.runtime.sendMessage({
              type: 'RGI_GIST_PUSH',
              content: finalJson,
            });
            if (!pushRes || !pushRes.ok) {
              const errCode = pushRes?.reason || 'push_failed';
              await this._writeMeta({ lastError: errCode });
              return { ok: false, error: errCode, ...(await this.getStatus()) };
            }
            gistId = pushRes.gistId || gistId;
          }

          const direction =
            pulledChanges && needsPush
              ? 'merge'
              : pulledChanges
                ? 'pull'
                : needsPush
                  ? 'push'
                  : 'idle';

          await this._writeMeta({
            gistId,
            lastSyncAt: Date.now(),
            lastSyncDirection: direction,
            lastError: null,
            bytesUsed: utf8ByteLength(finalJson),
          });

          return { ok: true, direction, ...(await this.getStatus()) };
        } catch (err) {
          const msg = String(err?.message || 'GitHub Gist Sync error');
          await this._writeMeta({ lastError: msg });
          return { ok: false, error: msg, ...(await this.getStatus()) };
        }
      };

      this.inflight = run().finally(() => {
        this.inflight = null;
      });
      return this.inflight;
    }

    async getStatus() {
      const settings = await root.settings.load();
      const meta = await this._readMeta();
      let hasToken = false;
      if (this.api?.storage?.local) {
        try {
          const res = await this.api.storage.local.get(STORAGE_KEYS.GIST_TOKEN);
          hasToken = Boolean(typeof res?.[STORAGE_KEYS.GIST_TOKEN] === 'string' && res[STORAGE_KEYS.GIST_TOKEN].trim());
        } catch {
          hasToken = false;
        }
      }
      let hasPermission = false;
      if (this.api?.permissions?.contains) {
        try {
          hasPermission = await this.api.permissions.contains({ origins: ['https://api.github.com/*'] });
        } catch {
          hasPermission = false;
        }
      }
      return {
        enabled: Boolean(settings.enableGistSync),
        hasToken,
        hasPermission,
        gistId: typeof meta.gistId === 'string' ? meta.gistId : '',
        bytesUsed: Number(meta.bytesUsed) || 0,
        lastSyncAt: Number(meta.lastSyncAt) || null,
        lastSyncDirection: meta.lastSyncDirection || null,
        lastError: meta.lastError || null,
      };
    }
  }

  root.gistSyncEngine = new GistSyncEngine();
})();
