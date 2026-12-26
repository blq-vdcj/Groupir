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
  const MAX_DISCOVERY_PAGES = 5;

  let opQueue = Promise.resolve();

  function enqueue(fn) {
    const next = opQueue.then(fn, fn);
    opQueue = next.catch(() => {});
    return next;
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

  function extractNextLink(headerVal) {
    const m = String(headerVal || '').match(/<([^>]+)>;\s*rel="next"/i);
    if (!m) return '';
    try {
      const parsed = new URL(m[1]);
      return parsed.origin === 'https://api.github.com' ? parsed.href : '';
    } catch {
      return '';
    }
  }

  async function discoverExistingGistId(token) {
    let url = 'https://api.github.com/gists?per_page=100';
    for (let page = 0; page < MAX_DISCOVERY_PAGES && url; page += 1) {
      const resp = await fetch(url, {
        method: 'GET',
        headers: authHeaders(token),
        cache: 'no-store',
        credentials: 'omit',
      });
      if (resp.status === 401) return { ok: false, reason: 'invalid_token' };
      if (resp.status === 403 || resp.status === 429) return { ok: false, reason: 'forbidden_or_rate_limited' };
      if (!resp.ok) return { ok: false, reason: `http_${resp.status}` };

      const list = await resp.json();
      if (!Array.isArray(list) || list.length === 0) break;
      const found = list.find(
        (g) => g && typeof g === 'object' && g.files && Object.prototype.hasOwnProperty.call(g.files, GIST_FILENAME)
      );
      if (found?.id && GIST_ID_RE.test(found.id)) {
        return { ok: true, gistId: found.id };
      }
      url = extractNextLink(resp.headers.get('link'));
    }
    return { ok: true, gistId: '' };
  }

  async function pullGist(attempt = 0) {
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
        if (attempt >= 1) return { ok: true, found: false };
        const disc = await discoverExistingGistId(token);
        if (!disc.ok) return disc;
        if (!disc.gistId || disc.gistId === gistId) return { ok: true, found: false };
        await writeGistMeta({ gistId: disc.gistId });
        return pullGist(attempt + 1);
      }
      if (resp.status === 401) return { ok: false, reason: 'invalid_token' };
      if (resp.status === 403 || resp.status === 429) return { ok: false, reason: 'forbidden_or_rate_limited' };
      if (!resp.ok) return { ok: false, reason: `http_${resp.status}` };

      const data = await resp.json();
      const file = data?.files?.[GIST_FILENAME];
      if (!file || typeof file.content !== 'string') {
        return { ok: true, found: false, gistId };
      }
      if (file.truncated) {
        return { ok: false, reason: 'truncated' };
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

  async function pushGist({ content }, attempt = 0) {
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
      if (resp.status === 404 && gistId && attempt < 1) {
        await writeGistMeta({ gistId: '' });
        return pushGist({ content }, attempt + 1);
      }
      if (resp.status === 401) return { ok: false, reason: 'invalid_token' };
      if (resp.status === 403 || resp.status === 429) return { ok: false, reason: 'forbidden_or_rate_limited' };
      if (!resp.ok) return { ok: false, reason: `http_${resp.status}` };

      const data = await resp.json();
      const savedId = data?.id && GIST_ID_RE.test(data.id) ? data.id : gistId;
      if (savedId) await writeGistMeta({ gistId: savedId });
      return { ok: true, gistId: savedId, updatedAt: data?.updated_at || '' };
    } catch (err) {
      return { ok: false, reason: 'network_error', error: String(err?.message || err || '') };
    }
  }

  async function getTokenStatus() {
    const token = await readLocalToken();
    return { ok: true, hasToken: Boolean(token) };
  }

  if (api?.runtime?.onMessage) {
    api.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (!isAllowedSender(sender)) return undefined;
      if (!message || typeof message !== 'object') return undefined;

      let task = null;
      if (message.type === 'RGI_GIST_PULL') task = enqueue(() => pullGist());
      else if (message.type === 'RGI_GIST_PUSH') task = enqueue(() => pushGist(message));
      else if (message.type === 'RGI_GIST_STATUS') task = getTokenStatus();
      if (!task) return undefined;

      task.then(sendResponse, () => sendResponse({ ok: false, reason: 'internal_error' }));
      return true;
    });
  }
})();
