(() => {
  'use strict';

  const api = typeof browser !== 'undefined' ? browser : chrome;
  const GITHUB_ORIGIN = 'https://api.github.com/*';
  const TOKEN_STORAGE_KEY = 'regroupini_github_token_v1';
  const SETTINGS_STORAGE_KEY = 'regroupini_settings_v1';
  const PENDING_PERM_KEY = 'rgi_pending_gh_perm';
  const PENDING_PERM_TTL_MS = 2 * 60 * 1000;

  const OWNER_REPO_RE = /^[a-zA-Z0-9_.-]{1,100}$/;
  const BRANCH_RE = /^[a-zA-Z0-9_./-]{0,128}$/;

  function isSafeRepoSegment(val) {
    return OWNER_REPO_RE.test(val) && val !== '.' && val !== '..';
  }

  function isSafeBranch(val) {
    if (!BRANCH_RE.test(val)) return false;
    return !val.split('/').some((seg) => seg === '.' || seg === '..');
  }

  function isAllowedSender(sender) {
    if (!sender || !api?.runtime?.id || sender.id !== api.runtime.id) return false;
    const url = sender.url || sender.tab?.url || '';
    if (!url) return !sender.tab;
    const extOrigin = api.runtime.getURL?.('') || '';
    return (extOrigin && url.startsWith(extOrigin)) || url.startsWith('https://gemini.google.com/');
  }

  async function hasGithubPermission() {
    if (!api?.permissions?.contains) return false;
    try {
      return await api.permissions.contains({ origins: [GITHUB_ORIGIN] });
    } catch {
      return false;
    }
  }

  async function readLocalToken() {
    if (!api?.storage?.local) return '';
    try {
      const res = await api.storage.local.get(TOKEN_STORAGE_KEY);
      const raw = res?.[TOKEN_STORAGE_KEY];
      return typeof raw === 'string' ? raw.trim() : '';
    } catch {
      return '';
    }
  }

  async function checkLatestCommit({ owner, repo, branch = '', etag = '' }) {
    const cleanOwner = String(owner || '').trim();
    const cleanRepo = String(repo || '').trim().replace(/\.git$/i, '');
    const cleanBranch = String(branch || '').trim();

    if (!isSafeRepoSegment(cleanOwner) || !isSafeRepoSegment(cleanRepo) || !isSafeBranch(cleanBranch)) {
      return { ok: false, reason: 'invalid_repo' };
    }

    const permitted = await hasGithubPermission();
    if (!permitted) {
      return { ok: false, reason: 'permission_missing' };
    }

    const token = await readLocalToken();
    const encodedOwner = encodeURIComponent(cleanOwner);
    const encodedRepo = encodeURIComponent(cleanRepo);
    const url = cleanBranch
      ? `https://api.github.com/repos/${encodedOwner}/${encodedRepo}/commits/${encodeURIComponent(cleanBranch)}`
      : `https://api.github.com/repos/${encodedOwner}/${encodedRepo}/commits?per_page=1`;

    const headers = {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    };
    if (etag && typeof etag === 'string' && etag.length <= 128) {
      headers['If-None-Match'] = etag;
    }
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    try {
      const resp = await fetch(url, {
        method: 'GET',
        headers,
        cache: 'no-store',
        credentials: 'omit',
      });

      const nextEtag = resp.headers.get('etag') || etag || '';

      if (resp.status === 304) {
        return { ok: true, unchanged: true, etag: nextEtag };
      }

      if (resp.status === 401) {
        return { ok: false, status: 401, reason: 'invalid_token' };
      }
      if (resp.status === 403) {
        return { ok: false, status: 403, reason: 'rate_limited_or_forbidden' };
      }
      if (resp.status === 404) {
        return { ok: false, status: 404, reason: 'not_found_or_private' };
      }
      if (!resp.ok) {
        return { ok: false, status: resp.status, reason: `http_${resp.status}` };
      }

      const data = await resp.json();
      const entry = Array.isArray(data) ? data[0] : data;
      const sha = typeof entry?.sha === 'string' ? entry.sha.trim() : '';
      if (!sha) {
        return { ok: false, reason: 'empty_response' };
      }

      return {
        ok: true,
        unchanged: false,
        sha,
        etag: nextEtag,
      };
    } catch {
      return { ok: false, reason: 'network_error' };
    }
  }

  const MAX_CODEBASE_BYTES = 2 * 1024 * 1024; // 2 MiB safety cap
  const ALLOWED_CODEBASE_FILES = new Set(['CODEBASE.md', 'DIFF.md']);

  async function fetchCodebaseMarkdown({ owner, repo, branch = 'gemini', targetFile = 'CODEBASE.md' }) {
    const cleanOwner = String(owner || '').trim();
    const cleanRepo = String(repo || '').trim().replace(/\.git$/i, '');
    const cleanBranch = String(branch || 'gemini').trim() || 'gemini';
    const fileName = ALLOWED_CODEBASE_FILES.has(targetFile) ? targetFile : 'CODEBASE.md';

    if (!isSafeRepoSegment(cleanOwner) || !isSafeRepoSegment(cleanRepo) || !isSafeBranch(cleanBranch)) {
      return { ok: false, reason: 'invalid_repo' };
    }
    if (!(await hasGithubPermission())) {
      return { ok: false, reason: 'permission_missing' };
    }

    const token = await readLocalToken();
    const headers = {
      Accept: 'application/vnd.github.raw+json',
      'X-GitHub-Api-Version': '2022-11-28',
    };
    if (token) headers.Authorization = `Bearer ${token}`;

    const branchesToTry = cleanBranch === 'gemini' ? ['gemini'] : [cleanBranch, 'gemini'];
    let lastStatus = 0;

    for (const ref of branchesToTry) {
      const url =
        `https://api.github.com/repos/${encodeURIComponent(cleanOwner)}/${encodeURIComponent(cleanRepo)}` +
        `/contents/${encodeURIComponent(fileName)}?ref=${encodeURIComponent(ref)}`;

      try {
        const resp = await fetch(url, {
          method: 'GET',
          headers,
          cache: 'no-store',
          credentials: 'omit',
        });
        lastStatus = resp.status;
        if (resp.status === 404) continue;
        if (resp.status === 401) return { ok: false, status: 401, reason: 'invalid_token' };
        if (resp.status === 403) return { ok: false, status: 403, reason: 'rate_limited_or_forbidden' };
        if (!resp.ok) return { ok: false, status: resp.status, reason: `http_${resp.status}` };

        const text = await resp.text();
        const byteLength = new TextEncoder().encode(text).length;
        if (!byteLength) return { ok: false, reason: 'empty_file' };
        if (byteLength > MAX_CODEBASE_BYTES) return { ok: false, reason: 'too_large' };

        return { ok: true, filename: fileName, markdown: text, byteLength, branch: ref };
      } catch (err) {
        return { ok: false, reason: 'network_error', error: String(err?.message || err || '') };
      }
    }

    return { ok: false, status: lastStatus || 404, reason: 'not_found' };
  }

  async function consumePendingPermIntent() {
    const stores = [api?.storage?.session, api?.storage?.local].filter(Boolean);
    for (const store of stores) {
      try {
        const res = await store.get(PENDING_PERM_KEY);
        const intent = res?.[PENDING_PERM_KEY];
        if (intent && typeof intent === 'object') {
          await store.remove(PENDING_PERM_KEY).catch(() => {});
          if (Date.now() - (Number(intent.at) || 0) <= PENDING_PERM_TTL_MS) return intent.target;
        }
      } catch {
        // Ignore unavailable storage area
      }
    }
    return '';
  }

  if (api?.permissions?.onAdded) {
    api.permissions.onAdded.addListener(async (perms) => {
      const origins = Array.isArray(perms?.origins) ? perms.origins : [];
      if (!origins.some((o) => o === GITHUB_ORIGIN || o.startsWith('https://api.github.com/'))) return;
      if (!api?.storage?.local) return;
      try {
        const target = await consumePendingPermIntent();
        if (target !== 'gist' && target !== 'auto_refresh') return;
        const key = target === 'gist' ? 'enableGistSync' : 'enableGithubAutoRefresh';
        const res = await api.storage.local.get(SETTINGS_STORAGE_KEY);
        const cur = res?.[SETTINGS_STORAGE_KEY] && typeof res[SETTINGS_STORAGE_KEY] === 'object' ? res[SETTINGS_STORAGE_KEY] : {};
        if (!cur[key]) await api.storage.local.set({ [SETTINGS_STORAGE_KEY]: { ...cur, [key]: true } });
      } catch {
        // Ignore storage write failure
      }
    });
  }

  if (api?.runtime?.onMessage) {
    api.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (!isAllowedSender(sender)) return undefined;
      if (!message || typeof message !== 'object') return undefined;

      let task = null;
      if (message.type === 'RGI_GITHUB_CHECK_COMMIT') {
        task = checkLatestCommit(message);
      } else if (message.type === 'RGI_GITHUB_FETCH_CODEBASE') {
        task = fetchCodebaseMarkdown(message);
      }
      if (!task) return undefined;

      task.then(sendResponse, () => sendResponse({ ok: false, reason: 'internal_error' }));
      return true;
    });
  }
})();
