(() => {
  'use strict';

  const api = typeof browser !== 'undefined' ? browser : chrome;
  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const GITHUB_ORIGIN = 'https://api.github.com/*';
  const CODELOAD_ORIGIN = 'https://codeload.github.com/*';
  const BUNDLE_ORIGINS = [GITHUB_ORIGIN, CODELOAD_ORIGIN];
  const TOKEN_STORAGE_KEY = 'regroupini_github_token_v1';
  const SETTINGS_STORAGE_KEY = 'regroupini_settings_v1';

  const OWNER_REPO_RE = /^[a-zA-Z0-9_.-]{1,100}$/;
  const BRANCH_RE = /^[a-zA-Z0-9_./-]{0,128}$/;

  async function hasOrigins(origins) {
    if (!api?.permissions?.contains) return false;
    try {
      return await api.permissions.contains({ origins });
    } catch {
      return false;
    }
  }

  async function hasGithubPermission() {
    return hasOrigins([GITHUB_ORIGIN]);
  }

  async function hasBundlePermissions() {
    return hasOrigins(BUNDLE_ORIGINS);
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

    if (!OWNER_REPO_RE.test(cleanOwner) || !OWNER_REPO_RE.test(cleanRepo) || !BRANCH_RE.test(cleanBranch)) {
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

  async function readResponseBytesWithCap(resp, maxBytes) {
    if (!resp.body || typeof resp.body.getReader !== 'function') {
      const buf = await resp.arrayBuffer();
      if (buf.byteLength > maxBytes) throw new Error('Archive exceeds 10 MB limit');
      return new Uint8Array(buf);
    }
    const reader = resp.body.getReader();
    const chunks = [];
    let total = 0;
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel().catch(() => {});
        throw new Error('Archive exceeds 10 MB limit');
      }
      chunks.push(value);
    }
    const out = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
      out.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return out;
  }

  async function fetchRepoMarkdownBundle({ owner, repo, branch = '' }) {
    const cleanOwner = String(owner || '').trim();
    const cleanRepo = String(repo || '').trim().replace(/\.git$/i, '');
    const cleanBranch = String(branch || '').trim();

    if (!OWNER_REPO_RE.test(cleanOwner) || !OWNER_REPO_RE.test(cleanRepo) || !BRANCH_RE.test(cleanBranch)) {
      return { ok: false, reason: 'invalid_repo' };
    }

    if (!(await hasBundlePermissions())) {
      return { ok: false, reason: 'permission_missing' };
    }

    const token = await readLocalToken();
    const encodedOwner = encodeURIComponent(cleanOwner);
    const encodedRepo = encodeURIComponent(cleanRepo);
    const url = cleanBranch
      ? `https://api.github.com/repos/${encodedOwner}/${encodedRepo}/zipball/${encodeURIComponent(cleanBranch)}`
      : `https://api.github.com/repos/${encodedOwner}/${encodedRepo}/zipball`;

    const headers = {};
    if (token) headers.Authorization = `Bearer ${token}`;

    let resp;
    try {
      resp = await fetch(url, {
        method: 'GET',
        headers,
        redirect: 'follow',
        cache: 'no-store',
        credentials: 'omit',
      });
    } catch (err) {
      return { ok: false, reason: 'fetch_error', error: String(err?.message || err || '') };
    }

    if (resp.status === 401) return { ok: false, status: 401, reason: 'invalid_token' };
    if (resp.status === 403) return { ok: false, status: 403, reason: 'rate_limited_or_forbidden' };
    if (resp.status === 404) return { ok: false, status: 404, reason: 'not_found_or_private' };
    if (!resp.ok) return { ok: false, status: resp.status, reason: `http_${resp.status}` };

    let zipBytes;
    try {
      zipBytes = await readResponseBytesWithCap(resp, root.bgZip.MAX_ZIP_BYTES);
    } catch (err) {
      return { ok: false, reason: 'read_error', error: String(err?.message || err || '') };
    }

    try {
      const bundle = await root.bgZip.unpackGithubZipToMarkdown(zipBytes, {
        owner: cleanOwner,
        repo: cleanRepo,
        branch: cleanBranch,
      });
      if (!bundle.fileCount) {
        return { ok: false, reason: 'no_text_files' };
      }
      return { ok: true, ...bundle };
    } catch (err) {
      return { ok: false, reason: 'unpack_error', error: String(err?.message || err || '') };
    }
  }

  if (api?.permissions?.onAdded) {
    api.permissions.onAdded.addListener(async (perms) => {
      const origins = Array.isArray(perms?.origins) ? perms.origins : [];
      if (!origins.some((o) => o === GITHUB_ORIGIN || o.startsWith('https://api.github.com/'))) {
        return;
      }
      if (!api?.storage?.local) return;
      try {
        const res = await api.storage.local.get(SETTINGS_STORAGE_KEY);
        const cur = res?.[SETTINGS_STORAGE_KEY] && typeof res[SETTINGS_STORAGE_KEY] === 'object'
          ? res[SETTINGS_STORAGE_KEY]
          : {};
        if (!cur.enableGithubAutoRefresh) {
          await api.storage.local.set({
            [SETTINGS_STORAGE_KEY]: { ...cur, enableGithubAutoRefresh: true },
          });
        }
      } catch {
        // Ignore storage write failure
      }
    });
  }

  if (api?.runtime?.onMessage) {
    api.runtime.onMessage.addListener((message, sender) => {
      if (sender && api.runtime.id && sender.id && sender.id !== api.runtime.id) {
        return undefined;
      }
      if (!message || typeof message !== 'object') return undefined;

      if (message.type === 'RGI_GITHUB_CHECK_COMMIT') {
        return checkLatestCommit(message);
      }
      if (message.type === 'RGI_GITHUB_FETCH_BUNDLE') {
        return fetchRepoMarkdownBundle(message);
      }
      return undefined;
    });
  }
})();
