(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, isSafeKey, createSafeMap } = root.dom;
  const { sanitizeFolderAccount, sanitizeTrashAccount } = root.schema;
  const { utf8ByteLength, sanitizeGithubAccountsSlim, sanitizeExtrasTombstones } = root.sync;

  const BACKUP_FORMAT = 'groupir-backup';
  const ACCEPTED_BACKUP_FORMATS = new Set([BACKUP_FORMAT, 'regroupini-backup', 'grouphere-backup']);
  const BACKUP_SCHEMA_VERSION = 1;
  const MAX_BACKUP_BYTES = 5 * 1024 * 1024; // 5 MB safety cap

  function buildBackupObject(snap, { includeTrash = true, extensionVersion = '1.5.0' } = {}) {
    const foldersOut = {};
    for (const [accKey, acc] of Object.entries(snap.foldersAccounts || {})) {
      if (!isSafeKey(accKey)) continue;
      const clean = sanitizeFolderAccount(acc, accKey);
      foldersOut[accKey] = {
        folders: clean.folders.map(({ collapsed: _c, ...rest }) => rest),
        items: Object.values(clean.items),
      };
    }

    const trashOut = {};
    if (includeTrash) {
      for (const [accKey, acc] of Object.entries(snap.trashAccounts || {})) {
        if (!isSafeKey(accKey)) continue;
        const clean = sanitizeTrashAccount(acc, accKey);
        trashOut[accKey] = {
          folders: clean.folders,
          conversations: clean.conversations,
        };
      }
    }

    return {
      format: BACKUP_FORMAT,
      schemaVersion: BACKUP_SCHEMA_VERSION,
      extensionVersion,
      exportedAt: new Date().toISOString(),
      data: {
        settings: root.settings.sanitize(snap.settings),
        folders: { accounts: foldersOut },
        trash: { accounts: trashOut },
        prompts: Array.isArray(snap.prompts) ? snap.prompts : [],
        tags: snap.tags && typeof snap.tags === 'object' ? snap.tags : {},
        githubLinks: { accounts: sanitizeGithubAccountsSlim(snap.githubAccounts) },
      },
    };
  }

  function parseBackupText(rawText) {
    if (typeof rawText !== 'string' || rawText.length === 0) {
      return { ok: false, error: 'Backup file is empty.' };
    }
    if (utf8ByteLength(rawText) > MAX_BACKUP_BYTES) {
      return { ok: false, error: 'Backup file exceeds the 5 MB safety limit.' };
    }

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return { ok: false, error: 'Invalid JSON file.' };
    }

    if (!parsed || typeof parsed !== 'object' || !ACCEPTED_BACKUP_FORMATS.has(parsed.format)) {
      return { ok: false, error: 'Not a valid Groupir backup file.' };
    }
    if (parsed.schemaVersion !== BACKUP_SCHEMA_VERSION) {
      return { ok: false, error: `Unsupported backup schema version (${parsed.schemaVersion}).` };
    }

    const data = parsed.data && typeof parsed.data === 'object' ? parsed.data : {};
    const foldersAccounts = createSafeMap();
    const trashAccounts = createSafeMap();

    let folderCount = 0;
    let filedChatCount = 0;
    let trashFolderCount = 0;
    let trashChatCount = 0;

    const rawFAcc = data.folders?.accounts && typeof data.folders.accounts === 'object' ? data.folders.accounts : {};
    for (const [rawKey, acc] of Object.entries(rawFAcc)) {
      const accKey = rawKey === 'u/0' ? 'default' : rawKey;
      if (!isSafeKey(accKey) || !acc || typeof acc !== 'object') continue;
      let itemsMap = acc.items;
      if (Array.isArray(acc.items)) {
        itemsMap = createSafeMap();
        for (const item of acc.items) {
          if (!item || typeof item !== 'object') continue;
          const k = canonicalKey(item.key || item.id || item.rawId);
          if (k) itemsMap[k] = item;
        }
      }
      const clean = sanitizeFolderAccount({ ...acc, items: itemsMap }, accKey);
      foldersAccounts[accKey] = clean;
      folderCount += clean.folders.length;
      filedChatCount += Object.keys(clean.items).length;
    }

    const rawTAcc = data.trash?.accounts && typeof data.trash.accounts === 'object' ? data.trash.accounts : {};
    for (const [rawKey, acc] of Object.entries(rawTAcc)) {
      const accKey = rawKey === 'u/0' ? 'default' : rawKey;
      if (!isSafeKey(accKey) || !acc || typeof acc !== 'object') continue;
      const clean = sanitizeTrashAccount(acc, accKey);
      trashAccounts[accKey] = clean;
      trashFolderCount += clean.folders.length;
      trashChatCount += clean.conversations.length;
    }

    const exportedMs = typeof parsed.exportedAt === 'string' ? Date.parse(parsed.exportedAt) : NaN;
    const prompts = Array.isArray(data.prompts) ? data.prompts : null;
    const tags = data.tags && typeof data.tags === 'object' ? data.tags : createSafeMap();
    const githubAccounts = sanitizeGithubAccountsSlim(data.githubLinks?.accounts);

    return {
      ok: true,
      exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : null,
      extensionVersion: typeof parsed.extensionVersion === 'string' ? parsed.extensionVersion : null,
      counts: {
        accounts: new Set([...Object.keys(foldersAccounts), ...Object.keys(trashAccounts)]).size,
        folders: folderCount,
        filedChats: filedChatCount,
        trashFolders: trashFolderCount,
        trashChats: trashChatCount,
      },
      snapshot: {
        settings: data.settings ? root.settings.sanitize(data.settings) : null,
        settingsTs: Number.isFinite(exportedMs) ? exportedMs : 0,
        foldersAccounts,
        trashAccounts,
        prompts,
        tags,
        githubAccounts,
        extrasTombstones: sanitizeExtrasTombstones(null),
      },
    };
  }

  root.sync = Object.assign(root.sync || {}, {
    buildBackupObject,
    parseBackupText,
  });
})();
