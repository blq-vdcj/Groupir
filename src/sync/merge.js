(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, isSafeKey, createSafeMap } = root.dom;
  const {
    emptyFolderAccount,
    emptyTrashAccount,
    enforceFolderHierarchy,
    sanitizeFolderAccount,
    sanitizeTrashAccount,
  } = root.schema;
  const sel = root.selectors;

  function isGenericTitle(title) {
    const t = String(title || '').trim();
    return !t || t === 'Untitled conversation' || t === 'New conversation';
  }

  // Entity-level Last-Write-Wins + tombstone merge for Folders & filed chats
  function mergeFolderAccounts(localAcc, remoteAcc, accKey) {
    const L = sanitizeFolderAccount(localAcc, accKey);
    const R = sanitizeFolderAccount(remoteAcc, accKey);
    const merged = emptyFolderAccount();
    merged.sectionCollapsed = L.sectionCollapsed; // Device-local UI preference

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
        winner.collapsed = lf.collapsed;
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

    merged.folders.sort(
      (a, b) =>
        (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0) ||
        (a.createdAt || 0) - (b.createdAt || 0) ||
        a.id.localeCompare(b.id)
    );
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

  // Entity-level Last-Write-Wins + tombstone merge for Trash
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
    const localSettings = root.settings.sanitize(localSnap.settings);
    const remoteSettings = remoteSnap.settings ? root.settings.sanitize(remoteSnap.settings) : null;
    const localTs = Number(localSnap.settingsTs) || 0;
    const remoteTs = Number(remoteSnap.settingsTs) || 0;

    let mergedSettings = { ...localSettings };
    let mergedSettingsTs = localTs;
    if (remoteSettings && remoteTs > localTs) {
      // Keep local device's sync/permission toggles & transient Zen UI state intact
      mergedSettings = {
        ...remoteSettings,
        enableSync: localSettings.enableSync,
        enableGistSync: localSettings.enableGistSync,
        enableGithubAutoRefresh: localSettings.enableGithubAutoRefresh,
        zenMode: localSettings.zenMode,
      };
      mergedSettingsTs = remoteTs;
    }

    const localFAcc = localSnap.foldersAccounts || createSafeMap();
    const remoteFAcc = remoteSnap.foldersAccounts || createSafeMap();
    const mergedFoldersAccounts = createSafeMap();
    for (const accKey of new Set([...Object.keys(localFAcc), ...Object.keys(remoteFAcc)])) {
      if (!isSafeKey(accKey)) continue;
      mergedFoldersAccounts[accKey] = mergeFolderAccounts(localFAcc[accKey], remoteFAcc[accKey], accKey);
    }

    const localTAcc = localSnap.trashAccounts || createSafeMap();
    const remoteTAcc = remoteSnap.trashAccounts || createSafeMap();
    const mergedTrashAccounts = createSafeMap();
    for (const accKey of new Set([...Object.keys(localTAcc), ...Object.keys(remoteTAcc)])) {
      if (!isSafeKey(accKey)) continue;
      mergedTrashAccounts[accKey] = mergeTrashAccounts(localTAcc[accKey], remoteTAcc[accKey], accKey);
    }

    const extras = root.sync.mergeExtras ? root.sync.mergeExtras(localSnap, remoteSnap) : {};
    return {
      settings: mergedSettings,
      settingsTs: mergedSettingsTs,
      foldersAccounts: mergedFoldersAccounts,
      trashAccounts: mergedTrashAccounts,
      ...extras,
    };
  }

  root.sync = Object.assign(root.sync || {}, {
    mergeFolderAccounts,
    mergeTrashAccounts,
    mergeFullSnapshots,
  });
})();
