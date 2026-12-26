(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { mergeFullSnapshots, buildBackupObject, parseBackupText } = root.sync;

  const syncBackupMethods = {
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
    },

    async exportBackup({ includeTrash = true } = {}) {
      const snap = await this.readLocalSnapshot();
      const version = this.api?.runtime?.getManifest?.()?.version || '1.5.0';
      if (root.sync?.writeLocalMeta) {
        await root.sync.writeLocalMeta(this.api, { lastBackupAt: Date.now() });
      }
      return buildBackupObject(snap, { includeTrash, extensionVersion: version });
    },

    parseBackupFile(rawText) {
      return parseBackupText(rawText);
    },

    async importBackup(parsedBackup, { mode = 'merge' } = {}) {
      if (!parsedBackup || !parsedBackup.ok || !parsedBackup.snapshot) {
        return { ok: false, error: 'Invalid backup payload.' };
      }

      const localSnap = await this.readLocalSnapshot();
      let nextSnap;
      if (mode === 'replace') {
        const now = Date.now();
        const incoming = parsedBackup.snapshot;
        // Record tombstones for replaced local entities so other devices don't resurrect them
        for (const [accKey, oldAcc] of Object.entries(localSnap.foldersAccounts || {})) {
          const targetAcc = incoming.foldersAccounts[accKey];
          if (!targetAcc) continue;
          const liveF = new Set(targetAcc.folders.map((f) => f.id));
          for (const f of oldAcc.folders || []) if (!liveF.has(f.id)) targetAcc.tombstones.folders[f.id] = now;
          for (const k of Object.keys(oldAcc.items || {})) if (!targetAcc.items[k]) targetAcc.tombstones.items[k] = now;
        }
        nextSnap = {
          settings: incoming.settings
            ? {
                ...incoming.settings,
                enableSync: localSnap.settings.enableSync,
                enableGistSync: localSnap.settings.enableGistSync,
                enableGithubAutoRefresh: localSnap.settings.enableGithubAutoRefresh,
                zenMode: localSnap.settings.zenMode,
              }
            : localSnap.settings,
          settingsTs: now,
          foldersAccounts: incoming.foldersAccounts,
          trashAccounts: incoming.trashAccounts,
          prompts: Array.isArray(incoming.prompts) ? incoming.prompts : localSnap.prompts,
          tags: incoming.tags || localSnap.tags,
          githubAccounts: incoming.githubAccounts || localSnap.githubAccounts,
          extrasTombstones: incoming.extrasTombstones || localSnap.extrasTombstones,
        };
      } else {
        nextSnap = mergeFullSnapshots(localSnap, parsedBackup.snapshot);
      }

      await this.writeLocalSnapshot(nextSnap);

      let syncRes = null;
      if (nextSnap.settings.enableSync && this.hasSyncApi()) {
        syncRes = await this.syncNow({ forcePush: true, pushOnly: mode === 'replace' });
      }
      if (nextSnap.settings.enableGistSync && root.gistSyncEngine?.syncNow) {
        await root.gistSyncEngine.syncNow({ forcePush: mode === 'replace' });
      }

      return {
        ok: true,
        mode,
        summary: await this.getLocalSummary(),
        sync: syncRes,
      };
    },
  };

  root.sync = Object.assign(root.sync || {}, { syncBackupMethods });
})();
