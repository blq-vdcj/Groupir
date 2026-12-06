(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, isSafeKey, createSafeMap } = root.dom;

  const PROMPTS_KEY = 'regroupini_prompts_v1';
  const TAGS_KEY = 'regroupini_tags_v1';
  const GITHUB_URL_RE = /^https:\/\/github\.com\/([a-zA-Z0-9_.-]+)\/([a-zA-Z0-9_.-]+)(?:\/[^\s]*)?$/i;
  const BRANCH_RE = /^[a-zA-Z0-9_./-]{1,128}$/;

  function sanitizeLinkSlim(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const repoUrl = String(raw.repoUrl || '').trim().slice(0, 300);
    if (!GITHUB_URL_RE.test(repoUrl)) return null;
    const rawBranch = String(raw.branch || '').trim().slice(0, 128);
    const branch = rawBranch && BRANCH_RE.test(rawBranch) ? rawBranch : '';
    const match = repoUrl.match(GITHUB_URL_RE);
    const label = match ? `${match[1]}/${match[2].replace(/\.git$/i, '')}` : repoUrl;
    return {
      repoUrl,
      branch,
      label,
      lastSha: '',
      lastEtag: '',
      updatedAt: Number(raw.updatedAt) || Date.now(),
    };
  }

  function sanitizeGithubAccountsSlim(rawAccounts) {
    const out = createSafeMap();
    if (!rawAccounts || typeof rawAccounts !== 'object') return out;
    for (const [accKey, acc] of Object.entries(rawAccounts)) {
      if (!isSafeKey(accKey) || !acc || typeof acc !== 'object') continue;
      const folders = createSafeMap();
      const chats = createSafeMap();
      for (const [fid, val] of Object.entries(acc.folders || {})) {
        if (!isSafeKey(fid)) continue;
        const clean = sanitizeLinkSlim(val);
        if (clean) folders[fid] = clean;
      }
      for (const [ck, val] of Object.entries(acc.chats || {})) {
        const key = canonicalKey(ck);
        if (!key) continue;
        const clean = sanitizeLinkSlim(val);
        if (clean) chats[key] = clean;
      }
      if (Object.keys(folders).length || Object.keys(chats).length) {
        out[accKey] = { folders, chats };
      }
    }
    return out;
  }

  function packExtras(snap) {
    const out = {};
    if (Array.isArray(snap.prompts) && snap.prompts.length > 0) {
      out.p = snap.prompts.slice(0, 100).map((p) => [p.id, p.title, p.category || 'General', p.body, p.updatedAt || 0]);
    }
    if (snap.tags && typeof snap.tags === 'object' && Object.keys(snap.tags).length > 0) {
      out.g = snap.tags;
    }
    const gh = sanitizeGithubAccountsSlim(snap.githubAccounts);
    if (Object.keys(gh).length > 0) {
      const compactGh = {};
      for (const [accKey, acc] of Object.entries(gh)) {
        const f = {};
        const c = {};
        for (const [k, v] of Object.entries(acc.folders)) f[k] = [v.repoUrl, v.branch, v.updatedAt];
        for (const [k, v] of Object.entries(acc.chats)) c[k] = [v.repoUrl, v.branch, v.updatedAt];
        compactGh[accKey] = { f, c };
      }
      out.gh = compactGh;
    }
    return out;
  }

  function unpackExtras(payload) {
    const prompts = Array.isArray(payload?.p)
      ? payload.p
          .filter((r) => Array.isArray(r) && r.length >= 4)
          .map((r) => ({
            id: String(r[0] || ''),
            title: String(r[1] || ''),
            category: String(r[2] || 'General'),
            body: String(r[3] || ''),
            updatedAt: Number(r[4]) || 0,
          }))
      : null;

    const tags = payload?.g && typeof payload.g === 'object' ? payload.g : createSafeMap();

    const githubAccounts = createSafeMap();
    if (payload?.gh && typeof payload.gh === 'object') {
      for (const [accKey, acc] of Object.entries(payload.gh)) {
        if (!isSafeKey(accKey) || !acc || typeof acc !== 'object') continue;
        const folders = createSafeMap();
        const chats = createSafeMap();
        for (const [k, row] of Object.entries(acc.f || {})) {
          if (!isSafeKey(k) || !Array.isArray(row)) continue;
          const clean = sanitizeLinkSlim({ repoUrl: row[0], branch: row[1], updatedAt: row[2] });
          if (clean) folders[k] = clean;
        }
        for (const [k, row] of Object.entries(acc.c || {})) {
          const key = canonicalKey(k);
          if (!key || !Array.isArray(row)) continue;
          const clean = sanitizeLinkSlim({ repoUrl: row[0], branch: row[1], updatedAt: row[2] });
          if (clean) chats[key] = clean;
        }
        if (Object.keys(folders).length || Object.keys(chats).length) {
          githubAccounts[accKey] = { folders, chats };
        }
      }
    }

    return { prompts, tags, githubAccounts };
  }

  function mergeExtras(localSnap, remoteSnap) {
    // 1. Prompts (LWW by id)
    const promptMap = new Map();
    for (const p of localSnap.prompts || []) {
      if (p?.id) promptMap.set(p.id, { ...p });
    }
    for (const p of remoteSnap.prompts || []) {
      if (!p?.id) continue;
      const cur = promptMap.get(p.id);
      if (!cur || (Number(p.updatedAt) || 0) > (Number(cur.updatedAt) || 0)) {
        promptMap.set(p.id, { ...p });
      }
    }
    const prompts = Array.from(promptMap.values()).slice(0, 100);

    // 2. Tags (union per chat)
    const tags = createSafeMap();
    const allTagKeys = new Set([
      ...Object.keys(localSnap.tags || {}),
      ...Object.keys(remoteSnap.tags || {}),
    ]);
    for (const k of allTagKeys) {
      const key = canonicalKey(k);
      if (!key) continue;
      const combined = Array.from(
        new Set([...(localSnap.tags?.[key] || []), ...(remoteSnap.tags?.[key] || [])])
      ).slice(0, 8);
      if (combined.length > 0) tags[key] = combined;
    }

    // 3. GitHub links (LWW by updatedAt, preserving local lastSha/lastEtag)
    const localGh = localSnap.githubAccounts || createSafeMap();
    const remoteGh = remoteSnap.githubAccounts || createSafeMap();
    const githubAccounts = createSafeMap();
    for (const accKey of new Set([...Object.keys(localGh), ...Object.keys(remoteGh)])) {
      if (!isSafeKey(accKey)) continue;
      const la = localGh[accKey] || { folders: {}, chats: {} };
      const ra = remoteGh[accKey] || { folders: {}, chats: {} };
      const mergeMap = (lm, rm, keyFn) => {
        const out = createSafeMap();
        for (const k of new Set([...Object.keys(lm || {}), ...Object.keys(rm || {})])) {
          const ck = keyFn(k);
          if (!ck) continue;
          const lv = lm?.[ck];
          const rv = rm?.[ck];
          if (lv && rv) {
            out[ck] = (rv.updatedAt || 0) > (lv.updatedAt || 0) ? { ...lv, ...rv, lastSha: lv.lastSha || '', lastEtag: lv.lastEtag || '' } : { ...lv };
          } else if (lv) {
            out[ck] = { ...lv };
          } else if (rv) {
            out[ck] = { ...rv };
          }
        }
        return out;
      };
      githubAccounts[accKey] = {
        folders: mergeMap(la.folders, ra.folders, (k) => (isSafeKey(k) ? k : '')),
        chats: mergeMap(la.chats, ra.chats, canonicalKey),
      };
    }

    return { prompts, tags, githubAccounts };
  }

  function hasAnyUserData(snap) {
    for (const acc of Object.values(snap?.foldersAccounts || {})) {
      if ((acc?.folders?.length || 0) > 0 || Object.keys(acc?.items || {}).length > 0) return true;
    }
    for (const acc of Object.values(snap?.trashAccounts || {})) {
      if ((acc?.folders?.length || 0) > 0 || (acc?.conversations?.length || 0) > 0) return true;
    }
    if (Array.isArray(snap?.prompts) && snap.prompts.length > 0) return true;
    if (snap?.tags && Object.keys(snap.tags).length > 0) return true;
    for (const acc of Object.values(snap?.githubAccounts || {})) {
      if (Object.keys(acc?.folders || {}).length > 0 || Object.keys(acc?.chats || {}).length > 0) return true;
    }
    return false;
  }

  root.sync = Object.assign(root.sync || {}, {
    PROMPTS_KEY,
    TAGS_KEY,
    hasAnyUserData,
    sanitizeGithubAccountsSlim,
    packExtras,
    unpackExtras,
    mergeExtras,
  });
})();
