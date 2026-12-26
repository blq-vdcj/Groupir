(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, isSafeKey, createSafeMap } = root.dom;
  const {
    emptyFolderAccount, emptyTrashAccount, enforceFolderHierarchy,
    sanitizeFolderAccount, sanitizeTrashAccount,
  } = root.schema;
  const sel = root.selectors;

  function isGenericTitle(title) {
    const t = String(title || '').trim();
    return !t || t === 'Untitled conversation' || t === 'New conversation';
  }

  function pickTitleWinner(li, ri, tsField) {
    if (li && ri) {
      const rNewer = (ri.updatedAt || ri[tsField] || 0) > (li.updatedAt || li[tsField] || 0);
      const win = rNewer ? { ...ri } : { ...li };
      if (isGenericTitle(win.title)) {
        const fb = rNewer ? li.title : ri.title;
        if (!isGenericTitle(fb)) win.title = fb;
      }
      return win;
    }
    return li ? { ...li } : ri ? { ...ri } : null;
  }

  function mergeFolderAccounts(localAcc, remoteAcc, accKey) {
    const L = sanitizeFolderAccount(localAcc, accKey);
    const R = sanitizeFolderAccount(remoteAcc, accKey);
    const merged = emptyFolderAccount();
    merged.sectionCollapsed = L.sectionCollapsed;

    const lF = new Map(L.folders.map((f) => [f.id, f]));
    const rF = new Map(R.folders.map((f) => [f.id, f]));
    const allFIds = new Set([...lF.keys(), ...rF.keys(), ...Object.keys(L.tombstones.folders), ...Object.keys(R.tombstones.folders)]);

    for (const id of allFIds) {
      if (!isSafeKey(id)) continue;
      const lf = lF.get(id) || null, rf = rF.get(id) || null;
      const delTs = Math.max(L.tombstones.folders[id] || 0, R.tombstones.folders[id] || 0);
      let win = null;
      if (lf && rf) {
        win = (rf.updatedAt || rf.createdAt || 0) > (lf.updatedAt || lf.createdAt || 0) ? { ...rf } : { ...lf };
        win.collapsed = lf.collapsed;
      } else if (lf) win = { ...lf };
      else if (rf) win = { ...rf, collapsed: false };
      const liveTs = win ? win.updatedAt || win.createdAt || 0 : 0;
      if (delTs > liveTs) merged.tombstones.folders[id] = delTs;
      else if (win) merged.folders.push(win);
    }

    merged.folders.sort(
      (a, b) => (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0) || (a.createdAt || 0) - (b.createdAt || 0) || a.id.localeCompare(b.id)
    );
    const surviving = enforceFolderHierarchy(merged.folders);

    const allKeys = new Set([...Object.keys(L.items), ...Object.keys(R.items), ...Object.keys(L.tombstones.items), ...Object.keys(R.tombstones.items)]);
    for (const key of allKeys) {
      if (!canonicalKey(key)) continue;
      const win = pickTitleWinner(L.items[key] || null, R.items[key] || null, 'addedAt');
      const delTs = Math.max(L.tombstones.items[key] || 0, R.tombstones.items[key] || 0);
      const liveTs = win ? win.updatedAt || win.addedAt || 0 : 0;
      if (delTs > liveTs) merged.tombstones.items[key] = delTs;
      else if (win && surviving.has(win.folderId)) {
        win.url = sel.buildConversationUrl(win.rawId, accKey);
        merged.items[key] = win;
      }
    }
    return merged;
  }

  function mergeTrashAccounts(localAcc, remoteAcc, accKey) {
    const L = sanitizeTrashAccount(localAcc, accKey);
    const R = sanitizeTrashAccount(remoteAcc, accKey);
    const merged = emptyTrashAccount();

    const lF = new Map(L.folders.map((f) => [f.id, f]));
    const rF = new Map(R.folders.map((f) => [f.id, f]));
    for (const id of new Set([...lF.keys(), ...rF.keys(), ...Object.keys(L.tombstones.folders), ...Object.keys(R.tombstones.folders)])) {
      if (!isSafeKey(id)) continue;
      const lf = lF.get(id) || null, rf = rF.get(id) || null;
      const delTs = Math.max(L.tombstones.folders[id] || 0, R.tombstones.folders[id] || 0);
      const win = lf && rf ? ((rf.updatedAt || rf.trashedAt || 0) > (lf.updatedAt || lf.trashedAt || 0) ? { ...rf } : { ...lf }) : (lf ? { ...lf } : rf ? { ...rf } : null);
      const liveTs = win ? win.updatedAt || win.trashedAt || 0 : 0;
      if (delTs > liveTs) merged.tombstones.folders[id] = delTs;
      else if (win) merged.folders.push(win);
    }
    merged.folders.sort((a, b) => (b.trashedAt || 0) - (a.trashedAt || 0));

    const lC = new Map(L.conversations.map((c) => [c.key, c]));
    const rC = new Map(R.conversations.map((c) => [c.key, c]));
    for (const key of new Set([...lC.keys(), ...rC.keys(), ...Object.keys(L.tombstones.conversations), ...Object.keys(R.tombstones.conversations)])) {
      if (!canonicalKey(key)) continue;
      const win = pickTitleWinner(lC.get(key) || null, rC.get(key) || null, 'trashedAt');
      const delTs = Math.max(L.tombstones.conversations[key] || 0, R.tombstones.conversations[key] || 0);
      const liveTs = win ? win.updatedAt || win.trashedAt || 0 : 0;
      if (delTs > liveTs) merged.tombstones.conversations[key] = delTs;
      else if (win) {
        win.url = sel.buildConversationUrl(win.rawId, accKey);
        merged.conversations.push(win);
      }
    }
    merged.conversations.sort((a, b) => (b.trashedAt || 0) - (a.trashedAt || 0));
    return merged;
  }

  function reconcileFoldersAndTrash(foldersAcc, trashAcc) {
    if (!foldersAcc || !trashAcc) return;
    const tFMap = new Map(trashAcc.folders.map((f) => [f.id, f]));
    const keptFolders = [];
    for (const f of foldersAcc.folders) {
      const tf = tFMap.get(f.id);
      if (!tf) { keptFolders.push(f); continue; }
      const fTs = f.updatedAt || f.createdAt || 0, tTs = tf.updatedAt || tf.trashedAt || 0;
      if (tTs > fTs) foldersAcc.tombstones.folders[f.id] = Math.max(foldersAcc.tombstones.folders[f.id] || 0, tTs);
      else {
        keptFolders.push(f);
        tFMap.delete(f.id);
        trashAcc.tombstones.folders[f.id] = Math.max(trashAcc.tombstones.folders[f.id] || 0, fTs);
      }
    }
    foldersAcc.folders = keptFolders;
    trashAcc.folders = Array.from(tFMap.values());

    const tCMap = new Map(trashAcc.conversations.map((c) => [c.key, c]));
    for (const key of Object.keys(foldersAcc.items)) {
      const tc = tCMap.get(key);
      if (!tc) continue;
      const fi = foldersAcc.items[key];
      const fTs = fi.updatedAt || fi.addedAt || 0, tTs = tc.updatedAt || tc.trashedAt || 0;
      if (tTs > fTs) {
        delete foldersAcc.items[key];
        foldersAcc.tombstones.items[key] = Math.max(foldersAcc.tombstones.items[key] || 0, tTs);
      } else {
        tCMap.delete(key);
        trashAcc.tombstones.conversations[key] = Math.max(trashAcc.tombstones.conversations[key] || 0, fTs);
      }
    }
    trashAcc.conversations = Array.from(tCMap.values());
  }

  function mergeFullSnapshots(localSnap, remoteSnap) {
    const localSettings = root.settings.sanitize(localSnap.settings);
    const remoteSettings = remoteSnap.settings ? root.settings.sanitize(remoteSnap.settings) : null;
    const localTs = Number(localSnap.settingsTs) || 0, remoteTs = Number(remoteSnap.settingsTs) || 0;

    let mergedSettings = { ...localSettings }, mergedSettingsTs = localTs;
    if (remoteSettings && remoteTs > localTs) {
      mergedSettings = {
        ...remoteSettings,
        enableSync: localSettings.enableSync,
        enableGistSync: localSettings.enableGistSync,
        enableGithubAutoRefresh: localSettings.enableGithubAutoRefresh,
        zenMode: localSettings.zenMode,
      };
      mergedSettingsTs = remoteTs;
    }

    const localFAcc = localSnap.foldersAccounts || createSafeMap(), remoteFAcc = remoteSnap.foldersAccounts || createSafeMap();
    const localTAcc = localSnap.trashAccounts || createSafeMap(), remoteTAcc = remoteSnap.trashAccounts || createSafeMap();
    const mergedFoldersAccounts = createSafeMap(), mergedTrashAccounts = createSafeMap();
    const allAccs = new Set([...Object.keys(localFAcc), ...Object.keys(remoteFAcc), ...Object.keys(localTAcc), ...Object.keys(remoteTAcc)]);
    for (const rawKey of allAccs) {
      const accKey = rawKey === 'u/0' ? 'default' : rawKey;
      if (!isSafeKey(accKey) || mergedFoldersAccounts[accKey]) continue;
      mergedFoldersAccounts[accKey] = mergeFolderAccounts(localFAcc[accKey], remoteFAcc[accKey], accKey);
      mergedTrashAccounts[accKey] = mergeTrashAccounts(localTAcc[accKey], remoteTAcc[accKey], accKey);
      reconcileFoldersAndTrash(mergedFoldersAccounts[accKey], mergedTrashAccounts[accKey]);
    }

    const extras = root.sync.mergeExtras ? root.sync.mergeExtras(localSnap, remoteSnap) : {};
    return { settings: mergedSettings, settingsTs: mergedSettingsTs, foldersAccounts: mergedFoldersAccounts, trashAccounts: mergedTrashAccounts, ...extras };
  }

  root.sync = Object.assign(root.sync || {}, { mergeFolderAccounts, mergeTrashAccounts, reconcileFoldersAndTrash, mergeFullSnapshots });
})();
