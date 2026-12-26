(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, isSafeKey, createSafeMap, log } = root.dom;
  const { STORAGE_KEYS } = root.schema;
  const sel = root.selectors;
  const { GITHUB_URL_RE, parseGithubRepoLabel } = root.githubImport;

  const BRANCH_RE = /^[a-zA-Z0-9_./-]{1,128}$/;
  const SHA_RE = /^[a-fA-F0-9]{7,64}$/;
  const MAX_ENTRIES = 500;

  function sanitizeLinkEntry(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const repoUrl = String(raw.repoUrl || '').trim().slice(0, 300);
    if (!GITHUB_URL_RE.test(repoUrl)) return null;
    let rawBranch = String(raw.branch || '').trim().slice(0, 128);
    if (!rawBranch) {
      const treeMatch = repoUrl.match(/\/tree\/([a-zA-Z0-9_./-]{1,128})/i);
      if (treeMatch) rawBranch = treeMatch[1];
    }
    const branch = rawBranch && BRANCH_RE.test(rawBranch) ? rawBranch : '';
    const rawSha = String(raw.lastSha || '').trim();
    const lastSha = rawSha && SHA_RE.test(rawSha) ? rawSha : '';
    const lastEtag = typeof raw.lastEtag === 'string' ? raw.lastEtag.trim().slice(0, 128) : '';
    return {
      repoUrl,
      branch,
      label: parseGithubRepoLabel(repoUrl),
      lastSha,
      lastEtag,
      updatedAt: Number(raw.updatedAt) || Date.now(),
    };
  }

  function emptyAccountLinks() {
    return {
      folders: createSafeMap(),
      chats: createSafeMap(),
    };
  }

  function sanitizeAccountLinks(raw) {
    const out = emptyAccountLinks();
    if (!raw || typeof raw !== 'object') return out;

    if (raw.folders && typeof raw.folders === 'object') {
      let count = 0;
      for (const [k, v] of Object.entries(raw.folders)) {
        if (count >= MAX_ENTRIES) break;
        if (!isSafeKey(k)) continue;
        const clean = sanitizeLinkEntry(v);
        if (clean) {
          out.folders[k] = clean;
          count += 1;
        }
      }
    }

    if (raw.chats && typeof raw.chats === 'object') {
      let count = 0;
      for (const [k, v] of Object.entries(raw.chats)) {
        if (count >= MAX_ENTRIES) break;
        const key = canonicalKey(k);
        if (!key) continue;
        const clean = sanitizeLinkEntry(v);
        if (clean) {
          out.chats[key] = clean;
          count += 1;
        }
      }
    }

    return out;
  }

  class GithubLinksStore {
    constructor() {
      this.accounts = createSafeMap();
      this._listening = false;
    }

    get accountKey() {
      return sel.getAccountKey();
    }

    get state() {
      const key = this.accountKey;
      if (!this.accounts[key]) {
        this.accounts[key] = emptyAccountLinks();
      }
      return this.accounts[key];
    }

    _hydrateAccounts(rawAccounts) {
      const next = createSafeMap();
      if (rawAccounts && typeof rawAccounts === 'object') {
        for (const [rawKey, accVal] of Object.entries(rawAccounts)) {
          const accKey = rawKey === 'u/0' ? 'default' : rawKey;
          if (!isSafeKey(accKey)) continue;
          const clean = sanitizeAccountLinks(accVal);
          if (next[accKey]) {
            Object.assign(next[accKey].folders, clean.folders);
            Object.assign(next[accKey].chats, clean.chats);
          } else {
            next[accKey] = clean;
          }
        }
      }
      this.accounts = next;
    }

    async load() {
      const api = root.extApi;
      if (!api?.storage?.local) return;
      this.listenToChanges();
      try {
        const res = await api.storage.local.get(STORAGE_KEYS.GITHUB_LINKS);
        this._hydrateAccounts(res?.[STORAGE_KEYS.GITHUB_LINKS]?.accounts);
      } catch (err) {
        log('warn', 'Failed to load GitHub links store:', err);
      }
    }

    listenToChanges() {
      if (this._listening) return;
      const api = root.extApi;
      if (!api?.storage?.onChanged) return;
      this._listening = true;
      api.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== 'local' || !Object.prototype.hasOwnProperty.call(changes, STORAGE_KEYS.GITHUB_LINKS)) return;
        this._hydrateAccounts(changes[STORAGE_KEYS.GITHUB_LINKS].newValue?.accounts);
      });
    }

    async save() {
      const api = root.extApi;
      if (!api?.storage?.local) return;
      try {
        await api.storage.local.set({
          [STORAGE_KEYS.GITHUB_LINKS]: { accounts: this.accounts },
        });
        root.syncEngine?.schedulePush?.();
      } catch (err) {
        log('warn', 'Failed to save GitHub links store:', err);
      }
    }

    getFolderLink(folderId) {
      if (!folderId || !isSafeKey(folderId)) return null;
      return this.state.folders[folderId] || null;
    }

    getChatLink(convKey) {
      const key = canonicalKey(convKey);
      return key ? this.state.chats[key] || null : null;
    }

    setFolderLink(folderId, { repoUrl, branch = '' }) {
      if (!folderId || !isSafeKey(folderId)) return null;
      const clean = sanitizeLinkEntry({ repoUrl, branch, updatedAt: Date.now() });
      if (!clean) return null;
      this.state.folders[folderId] = clean;
      const tk = `${this.accountKey}:${folderId}`;
      root.sync?.mutateExtraTombstones?.(root.extApi, (t) => { delete t.ghFolders[tk]; });
      return clean;
    }

    removeFolderLink(folderId) {
      if (!folderId || !isSafeKey(folderId)) return;
      delete this.state.folders[folderId];
      const tk = `${this.accountKey}:${folderId}`;
      root.sync?.mutateExtraTombstones?.(root.extApi, (t, now) => { t.ghFolders[tk] = now; });
    }

    setChatLink(convKey, { repoUrl, branch = '' }) {
      const key = canonicalKey(convKey);
      if (!key) return null;
      const clean = sanitizeLinkEntry({ repoUrl, branch, updatedAt: Date.now() });
      if (!clean) return null;
      this.state.chats[key] = clean;
      const tk = `${this.accountKey}:${key}`;
      root.sync?.mutateExtraTombstones?.(root.extApi, (t) => { delete t.ghChats[tk]; });
      return clean;
    }

    removeChatLink(convKey) {
      const key = canonicalKey(convKey);
      if (!key) return;
      delete this.state.chats[key];
      const tk = `${this.accountKey}:${key}`;
      root.sync?.mutateExtraTombstones?.(root.extApi, (t, now) => { t.ghChats[tk] = now; });
    }

    resolveEffectiveFolderLink(folderId, foldersStore) {
      if (!folderId) return null;
      let curId = folderId;
      const seen = new Set();
      while (curId && !seen.has(curId)) {
        seen.add(curId);
        const found = this.getFolderLink(curId);
        if (found) return found;
        curId = foldersStore?.getFolderById?.(curId)?.parentId || null;
      }
      return null;
    }

    updateCommitState(repoUrl, branch, { sha = '', etag = '' }) {
      const targetUrl = String(repoUrl || '').trim();
      const targetBranch = String(branch || '').trim();
      let updated = false;

      const touch = (entry) => {
        if (!entry || entry.repoUrl !== targetUrl || (entry.branch || '') !== targetBranch) return;
        if (sha && SHA_RE.test(sha)) entry.lastSha = sha;
        if (typeof etag === 'string') entry.lastEtag = etag.slice(0, 128);
        entry.updatedAt = Date.now();
        updated = true;
      };

      for (const entry of Object.values(this.state.folders)) touch(entry);
      for (const entry of Object.values(this.state.chats)) touch(entry);
      return updated;
    }

    resolveForContext({ convKey = null, folderId = null, foldersStore = null } = {}) {
      if (convKey) {
        const direct = this.getChatLink(convKey);
        if (direct) return direct;
      }
      if (folderId) {
        return this.resolveEffectiveFolderLink(folderId, foldersStore);
      }
      return null;
    }
  }

  root.githubRefresh = Object.assign(root.githubRefresh || {}, {
    GithubLinksStore,
    sanitizeLinkEntry,
  });
})();
