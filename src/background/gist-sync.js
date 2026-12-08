(() => {
  'use strict';

  const api = typeof browser !== 'undefined' ? browser : chrome;
  const GITHUB_ORIGIN = 'https://api.github.com/*';
  const GIST_TOKEN_KEY = 'regroupini_gist_token_v1';
  const GIST_META_KEY = 'regroupini_gist_meta_v1';
  const GIST_FILENAME = 'groupir-sync.json';
  const GIST_DESCRIPTION = 'Groupir Sync Snapshot (private)';
  const GIST_ID_RE = /^[a-fA-F0-9]{8,64}$/;
  const MAX_GIST_BYTES = 1024 * 1024; // 1 MiB safety cap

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
      const res = await api.storage.local.get(GIST_TOKEN_KEY);
      const raw = res?.[GIST_TOKEN_KEY];
      return typeof raw === 'string' ? raw.trim() : '';
    } catch {
      return '';
    }
  }

  async function readGistMeta() {
    if (!api?.storage?.local) return {};
    try {
      const res = await api.storage.local.get(GIST_META_KEY);
      return res?.[GIST_META_KEY] && typeof res[GIST_META_KEY] === 'object' ? res[GIST_META_KEY] : {};
    } catch {
      return {};
    }
  }

  async function writeGistMeta(partial) {
    if (!api?.storage?.local) return;
    try {
      const prev = await readGistMeta();
      await api.storage.local.set({ [GIST_META_KEY]: { ...prev, ...partial } });
    } catch {
      // Ignore meta write errors
    }
  }

  function authHeaders(token) {
    return {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    };
  }

  async function discoverExistingGistId(token) {
    const resp = await fetch('https://api.github.com/gists?per_page=50', {
      method: 'GET',
      headers: authHeaders(token),
      cache: 'no-store',
      credentials: 'omit',
    });
    if (resp.status === 401) return { ok: false, reason: 'invalid_token' };
    if (resp.status === 403) return { ok: false, reason: 'forbidden_or_rate_limited' };
    if (!resp.ok) return { ok: false, reason: `http_${resp.status}` };

    const list = await resp.json();
    if (!Array.isArray(list)) return { ok: true, gistId: '' };
    const found = list.find(
      (g) => g && typeof g === 'object' && g.files && Object.prototype.hasOwnProperty.call(g.files, GIST_FILENAME)
    );
    return { ok: true, gistId: found?.id && GIST_ID_RE.test(found.id) ? found.id : '' };
  }

  async function pullGist() {
    if (!(await hasGithubPermission())) return { ok: false, reason: 'permission_missing' };
    const token = await readLocalToken();
    if (!token) return { ok: false, reason: 'token_missing' };

    const meta = await readGistMeta();
    let gistId = typeof meta.gistId === 'string' && GIST_ID_RE.test(meta.gistId) ? meta.gistId : '';

    try {
      if (!gistId) {
        const disc = await discoverExistingGistId(token);
        if (!disc.ok) return disc;
        gistId = disc.gistId;
        if (!gistId) return { ok: true, found: false };
        await writeGistMeta({ gistId });
      }

      const resp = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
        method: 'GET',
        headers: authHeaders(token),
        cache: 'no-store',
        credentials: 'omit',
      });

      if (resp.status === 404) {
        await writeGistMeta({ gistId: '' });
        const disc = await discoverExistingGistId(token);
        if (!disc.ok) return disc;
        if (!disc.gistId) return { ok: true, found: false };
        await writeGistMeta({ gistId: disc.gistId });
        return pullGist();
      }
      if (resp.status === 401) return { ok: false, reason: 'invalid_token' };
      if (resp.status === 403) return { ok: false, reason: 'forbidden_or_rate_limited' };
      if (!resp.ok) return { ok: false, reason: `http_${resp.status}` };

      const data = await resp.json();
      const file = data?.files?.[GIST_FILENAME];
      if (!file || typeof file.content !== 'string') {
        return { ok: true, found: false, gistId };
      }
      if (new TextEncoder().encode(file.content).length > MAX_GIST_BYTES) {
        return { ok: false, reason: 'too_large' };
      }
      return {
        ok: true,
        found: true,
        gistId,
        content: file.content,
        updatedAt: data.updated_at || '',
      };
    } catch (err) {
      return { ok: false, reason: 'network_error', error: String(err?.message || err || '') };
    }
  }

  async function pushGist({ content }) {
    if (typeof content !== 'string' || !content) return { ok: false, reason: 'empty_payload' };
    if (new TextEncoder().encode(content).length > MAX_GIST_BYTES) {
      return { ok: false, reason: 'too_large' };
    }
    if (!(await hasGithubPermission())) return { ok: false, reason: 'permission_missing' };
    const token = await readLocalToken();
    if (!token) return { ok: false, reason: 'token_missing' };

    const meta = await readGistMeta();
    const gistId = typeof meta.gistId === 'string' && GIST_ID_RE.test(meta.gistId) ? meta.gistId : '';

    const url = gistId
      ? `https://api.github.com/gists/${encodeURIComponent(gistId)}`
      : 'https://api.github.com/gists';
    const method = gistId ? 'PATCH' : 'POST';
    const body = JSON.stringify({
      description: GIST_DESCRIPTION,
      ...(gistId ? {} : { public: false }),
      files: { [GIST_FILENAME]: { content } },
    });

    try {
      const resp = await fetch(url, {
        method,
        headers: authHeaders(token),
        body,
        cache: 'no-store',
        credentials: 'omit',
      });
      if (resp.status === 401) return { ok: false, reason: 'invalid_token' };
      if (resp.status === 403) return { ok: false, reason: 'forbidden_or_rate_limited' };
      if (!resp.ok) return { ok: false, reason: `http_${resp.status}` };

      const data = await resp.json();
      const savedId = data?.id && GIST_ID_RE.test(data.id) ? data.id : gistId;
      if (savedId) await writeGistMeta({ gistId: savedId });
      return { ok: true, gistId: savedId, updatedAt: data?.updated_at || '' };
    } catch (err) {
      return { ok: false, reason: 'network_error', error: String(err?.message || err || '') };
    }
  }

  if (api?.runtime?.onMessage) {
    api.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (sender && api.runtime.id && sender.id && sender.id !== api.runtime.id) {
        return undefined;
      }
      if (!message || typeof message !== 'object') return undefined;

      let task = null;
      if (message.type === 'RGI_GIST_PULL') task = pullGist();
      else if (message.type === 'RGI_GIST_PUSH') task = pushGist(message);
      if (!task) return undefined;

      task.then(sendResponse, () => sendResponse({ ok: false, reason: 'internal_error' }));
      return true;
    });
  }
})();
