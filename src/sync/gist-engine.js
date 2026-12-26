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
    withSyncLock,
    readLocalSnapshot,
    writeLocalSnapshot,
    hasAnyUserData,
  } = root.sync;

  const GITHUB_ORIGIN = 'https://api.github.com/*';
  const PUSH_DEBOUNCE_MS = 2200;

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

        const initialSettings = await root.settings.load();
        if (!initialSettings.enableGistSync && !forcePush) {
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
            let parsed = null;
            try {
              parsed = JSON.parse(pullRes.content);
            } catch {
              if (!forcePush) {
                await this._writeMeta({ lastError: 'corrupt_remote_payload' });
                return { ok: false, error: 'corrupt_remote_payload', ...(await this.getStatus()) };
              }
            }
            if (parsed !== null) {
              remoteSnap = unpackCompactPayload(parsed);
              if (!remoteSnap && !forcePush) {
                await this._writeMeta({ lastError: 'unsupported_schema_version' });
                return { ok: false, error: 'unsupported_schema_version', ...(await this.getStatus()) };
              }
              if (remoteSnap) {
                remoteHash = fnv1aHex(JSON.stringify(buildCompactPayload(remoteSnap)));
              }
            }
          }

          // Acquire cross-tab lock and re-read fresh local snapshot AFTER network RTT
          const { finalJson, finalHash, pulledChanges, hasData } = await withSyncLock(async () => {
            const freshLocal = await readLocalSnapshot(this.api);
            const localHashBefore = fnv1aHex(JSON.stringify(buildCompactPayload(freshLocal)));
            let finalSnap = freshLocal;
            let pulled = false;
            if (remoteSnap) {
              finalSnap = mergeFullSnapshots(freshLocal, remoteSnap);
              const mergedHash = fnv1aHex(JSON.stringify(buildCompactPayload(finalSnap)));
              pulled = mergedHash !== localHashBefore;
              if (pulled) await writeLocalSnapshot(this.api, finalSnap);
            }
            const json = JSON.stringify(buildCompactPayload(finalSnap));
            return {
              finalJson: json,
              finalHash: fnv1aHex(json),
              pulledChanges: pulled,
              hasData: hasAnyUserData(finalSnap),
            };
          });

          const skipEmptyInitial = !forcePush && !remoteSnap && !hasData;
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
            pulledChanges && needsPush ? 'merge' : pulledChanges ? 'pull' : needsPush ? 'push' : 'idle';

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
      if (this.api?.runtime?.sendMessage) {
        try {
          const st = await this.api.runtime.sendMessage({ type: 'RGI_GIST_STATUS' });
          hasToken = Boolean(st?.ok && st.hasToken);
        } catch {
          hasToken = false;
        }
      }
      let hasPermission = false;
      if (this.api?.permissions?.contains) {
        try {
          hasPermission = await this.api.permissions.contains({ origins: [GITHUB_ORIGIN] });
        } catch {
          hasPermission = false;
        }
      }
      return {
        enabled: Boolean(settings.enableGistSync),
        hasPermission,
        hasToken,
        gistId: typeof meta.gistId === 'string' ? meta.gistId : '',
        lastSyncAt: Number(meta.lastSyncAt) || null,
        lastSyncDirection: meta.lastSyncDirection || null,
        lastError: meta.lastError || null,
        bytesUsed: Number(meta.bytesUsed) || 0,
      };
    }
  }

  root.gistSyncEngine = new GistSyncEngine();
})();
