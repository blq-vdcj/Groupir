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
      const version = this.api?.runtime?.getManifest?.()?.version || '1.2.1';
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
    },
  };

  root.sync = Object.assign(root.sync || {}, { syncBackupMethods });
})();
