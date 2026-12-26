(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { isPersistableConvKey, isSafeKey, createSafeMap } = root.dom;
  const { STORAGE_KEYS, TOMBSTONE_TTL_MS, sanitizeTombstones, clampTimestamp } = root.schema;

  const PROMPTS_KEY = STORAGE_KEYS.PROMPTS;
  const TAGS_KEY = STORAGE_KEYS.TAGS;
  const EXTRAS_TOMBSTONES_KEY = STORAGE_KEYS.EXTRAS_TOMBSTONES;
  const GITHUB_URL_RE = /^https:\/\/github\.com\/([a-zA-Z0-9_.-]+)\/([a-zA-Z0-9_.-]+)(?:\/[^\s]*)?$/i;
  const BRANCH_RE = /^[a-zA-Z0-9_./-]{1,128}$/;

  function emptyExtrasTombstones() {
    return { prompts: createSafeMap(), tagTs: createSafeMap(), tagDel: createSafeMap(), ghFolders: createSafeMap(), ghChats: createSafeMap() };
  }

  function sanitizeExtrasTombstones(raw, ttlMs = TOMBSTONE_TTL_MS) {
    const out = emptyExtrasTombstones();
    if (!raw || typeof raw !== 'object') return out;
    const safeId = (k) => (isSafeKey(k) ? k.slice(0, 64) : '');
    const safeAcc = (k) => (isSafeKey(k) && k.length <= 160 ? k : '');
    out.prompts = sanitizeTombstones(raw.prompts, safeId, ttlMs);
    out.tagTs = sanitizeTombstones(raw.tagTs, isPersistableConvKey, ttlMs);
    out.tagDel = sanitizeTombstones(raw.tagDel, isPersistableConvKey, ttlMs);
    out.ghFolders = sanitizeTombstones(raw.ghFolders, safeAcc, ttlMs);
    out.ghChats = sanitizeTombstones(raw.ghChats, safeAcc, ttlMs);
    return out;
  }

  async function mutateExtraTombstones(api, mutator) {
    if (!api?.storage?.local) return;
    try {
      const res = await api.storage.local.get(EXTRAS_TOMBSTONES_KEY);
      const cur = sanitizeExtrasTombstones(res?.[EXTRAS_TOMBSTONES_KEY]);
      mutator(cur, Date.now());
      await api.storage.local.set({ [EXTRAS_TOMBSTONES_KEY]: cur });
    } catch { /* ignore */ }
  }

  function sanitizeTagListStrict(rawList) {
    if (!Array.isArray(rawList)) return [];
    const out = [], seen = new Set();
    for (const item of rawList) {
      if (out.length >= 8) break;
      const t = String(item || '').trim().replace(/^#+/, '').toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 24);
      if (t && !seen.has(t)) { seen.add(t); out.push(t); }
    }
    return out;
  }

  function sanitizeTagsMapStrict(rawMap) {
    const out = createSafeMap();
    if (!rawMap || typeof rawMap !== 'object' || Array.isArray(rawMap)) return out;
    let count = 0;
    for (const [k, v] of Object.entries(rawMap)) {
      if (count >= 1000) break;
      const key = isPersistableConvKey(k);
      if (!key) continue;
      const list = sanitizeTagListStrict(v);
      if (list.length > 0) { out[key] = list; count += 1; }
    }
    return out;
  }

  function sanitizePromptsStrict(rawList) {
    if (!Array.isArray(rawList)) return null;
    const out = [];
    const seen = new Set();
    for (const r of rawList) {
      if (out.length >= 100) break;
      const a = Array.isArray(r);
      const id = String(a ? r[0] : r?.id || '').trim().slice(0, 48);
      const title = String(a ? r[1] : r?.title || '').trim().slice(0, 80);
      const category = String(a ? r[2] : r?.category || 'General').trim().slice(0, 24) || 'General';
      const body = String(a ? r[3] : r?.body || '').trim().slice(0, 4000);
      const updatedAt = clampTimestamp(a ? r[4] : r?.updatedAt, 0);
      if (!id || !title || !body || seen.has(id)) continue;
      seen.add(id);
      out.push({ id, title, category, body, updatedAt });
    }
    return out;
  }

  function sanitizeLinkSlim(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const repoUrl = String(raw.repoUrl || '').trim().slice(0, 300);
    const match = repoUrl.match(GITHUB_URL_RE);
    if (!match || match[1] === '.' || match[1] === '..' || match[2] === '.' || match[2] === '..') return null;
    const rawBranch = String(raw.branch || '').trim().slice(0, 128);
    const branch = rawBranch && BRANCH_RE.test(rawBranch) && !rawBranch.split('/').some((s) => s === '.' || s === '..') ? rawBranch : '';
    return { repoUrl, branch, label: `${match[1]}/${match[2].replace(/\.git$/i, '')}`, lastSha: '', lastEtag: '', updatedAt: clampTimestamp(raw.updatedAt) };
  }

  function sanitizeGithubAccountsSlim(rawAccounts) {
    const out = createSafeMap();
    if (!rawAccounts || typeof rawAccounts !== 'object') return out;
    for (const [rawKey, acc] of Object.entries(rawAccounts)) {
      const accKey = rawKey === 'u/0' ? 'default' : rawKey;
      if (!isSafeKey(accKey) || !acc || typeof acc !== 'object') continue;
      const target = out[accKey] || { folders: createSafeMap(), chats: createSafeMap() };
      for (const [fid, val] of Object.entries(acc.folders || {})) {
        const clean = isSafeKey(fid) ? sanitizeLinkSlim(val) : null;
        if (clean) target.folders[fid] = clean;
      }
      for (const [ck, val] of Object.entries(acc.chats || {})) {
        const key = isPersistableConvKey(ck);
        const clean = key ? sanitizeLinkSlim(val) : null;
        if (clean) target.chats[key] = clean;
      }
      if (Object.keys(target.folders).length || Object.keys(target.chats).length) out[accKey] = target;
    }
    return out;
  }

  function packExtras(snap, ttlMs = TOMBSTONE_TTL_MS) {
    const out = {};
    const prompts = sanitizePromptsStrict(snap.prompts);
    if (prompts && prompts.length > 0) out.p = prompts.map((p) => [p.id, p.title, p.category, p.body, p.updatedAt || 0]);
    const tags = sanitizeTagsMapStrict(snap.tags);
    if (Object.keys(tags).length > 0) out.g = tags;
    const gh = sanitizeGithubAccountsSlim(snap.githubAccounts);
    if (Object.keys(gh).length > 0) {
      const compactGh = {};
      for (const [accKey, acc] of Object.entries(gh)) {
        const f = {}, c = {};
        for (const [k, v] of Object.entries(acc.folders)) f[k] = [v.repoUrl, v.branch, v.updatedAt];
        for (const [k, v] of Object.entries(acc.chats)) c[k] = [v.repoUrl, v.branch, v.updatedAt];
        compactGh[accKey] = { f, c };
      }
      out.gh = compactGh;
    }
    const et = sanitizeExtrasTombstones(snap.extrasTombstones, ttlMs);
    if (Object.keys(et.prompts).length) out.pt = et.prompts;
    if (Object.keys(et.tagTs).length) out.gts = et.tagTs;
    if (Object.keys(et.tagDel).length) out.gt = et.tagDel;
    if (Object.keys(et.ghFolders).length) out.ghft = et.ghFolders;
    if (Object.keys(et.ghChats).length) out.ghct = et.ghChats;
    return out;
  }

  function unpackExtras(payload) {
    const prompts = sanitizePromptsStrict(payload?.p);
    const tags = sanitizeTagsMapStrict(payload?.g);
    const githubAccounts = createSafeMap();
    if (payload?.gh && typeof payload.gh === 'object') {
      for (const [rawKey, acc] of Object.entries(payload.gh)) {
        const accKey = rawKey === 'u/0' ? 'default' : rawKey;
        if (!isSafeKey(accKey) || !acc || typeof acc !== 'object') continue;
        const target = githubAccounts[accKey] || { folders: createSafeMap(), chats: createSafeMap() };
        for (const [k, r] of Object.entries(acc.f || {})) {
          const clean = isSafeKey(k) && Array.isArray(r) ? sanitizeLinkSlim({ repoUrl: r[0], branch: r[1], updatedAt: r[2] }) : null;
          if (clean) target.folders[k] = clean;
        }
        for (const [k, r] of Object.entries(acc.c || {})) {
          const key = isPersistableConvKey(k);
          const clean = key && Array.isArray(r) ? sanitizeLinkSlim({ repoUrl: r[0], branch: r[1], updatedAt: r[2] }) : null;
          if (clean) target.chats[key] = clean;
        }
        if (Object.keys(target.folders).length || Object.keys(target.chats).length) githubAccounts[accKey] = target;
      }
    }
    const extrasTombstones = sanitizeExtrasTombstones({
      prompts: payload?.pt, tagTs: payload?.gts, tagDel: payload?.gt, ghFolders: payload?.ghft, ghChats: payload?.ghct,
    });
    return { prompts, tags, githubAccounts, extrasTombstones };
  }

  function mergeExtras(localSnap, remoteSnap) {
    const lt = sanitizeExtrasTombstones(localSnap.extrasTombstones);
    const rt = sanitizeExtrasTombstones(remoteSnap.extrasTombstones);
    const mergedT = emptyExtrasTombstones();

    const pMap = new Map();
    for (const p of sanitizePromptsStrict(localSnap.prompts) || []) pMap.set(p.id, p);
    for (const p of sanitizePromptsStrict(remoteSnap.prompts) || []) {
      const cur = pMap.get(p.id);
      if (!cur || (p.updatedAt || 0) > (cur.updatedAt || 0)) pMap.set(p.id, p);
    }
    const prompts = [];
    for (const id of new Set([...pMap.keys(), ...Object.keys(lt.prompts), ...Object.keys(rt.prompts)])) {
      const delTs = Math.max(lt.prompts[id] || 0, rt.prompts[id] || 0);
      const item = pMap.get(id);
      if (delTs > (item?.updatedAt || 0)) mergedT.prompts[id] = delTs;
      else if (item) prompts.push(item);
    }

    const lTags = sanitizeTagsMapStrict(localSnap.tags), rTags = sanitizeTagsMapStrict(remoteSnap.tags);
    const tags = createSafeMap();
    for (const key of new Set([...Object.keys(lTags), ...Object.keys(rTags), ...Object.keys(lt.tagDel), ...Object.keys(rt.tagDel)])) {
      const delTs = Math.max(lt.tagDel[key] || 0, rt.tagDel[key] || 0);
      const lTs = lt.tagTs[key] || 0, rTs = rt.tagTs[key] || 0, liveTs = Math.max(lTs, rTs);
      if (delTs > liveTs) { mergedT.tagDel[key] = delTs; continue; }
      const list = lTs !== rTs
        ? (rTs > lTs ? (rTags[key] || []) : (lTags[key] || []))
        : Array.from(new Set([...(lTags[key] || []), ...(rTags[key] || [])])).slice(0, 8);
      if (list.length > 0) { tags[key] = list; if (liveTs > 0) mergedT.tagTs[key] = liveTs; }
    }

    const localGh = sanitizeGithubAccountsSlim(localSnap.githubAccounts);
    const remoteGh = sanitizeGithubAccountsSlim(remoteSnap.githubAccounts);
    const githubAccounts = createSafeMap();
    const ghAccs = new Set([...Object.keys(localGh), ...Object.keys(remoteGh)]);
    for (const tk of [...Object.keys(lt.ghFolders), ...Object.keys(rt.ghFolders), ...Object.keys(lt.ghChats), ...Object.keys(rt.ghChats)]) {
      const idx = tk.indexOf(':');
      if (idx > 0) ghAccs.add(tk.slice(0, idx));
    }
    for (const accKey of ghAccs) {
      if (!isSafeKey(accKey)) continue;
      const la = localGh[accKey] || { folders: {}, chats: {} }, ra = remoteGh[accKey] || { folders: {}, chats: {} };
      const mergeMap = (lm, rm, tL, tR, tOut, keyFn) => {
        const out = createSafeMap();
        const keys = new Set([...Object.keys(lm || {}), ...Object.keys(rm || {})]);
        for (const tk of [...Object.keys(tL), ...Object.keys(tR)]) if (tk.startsWith(`${accKey}:`)) keys.add(tk.slice(accKey.length + 1));
        for (const k of keys) {
          const ck = keyFn(k);
          if (!ck) continue;
          const tk = `${accKey}:${ck}`, delTs = Math.max(tL[tk] || 0, tR[tk] || 0);
          const lv = lm?.[ck], rv = rm?.[ck];
          const win = lv && rv ? ((rv.updatedAt || 0) > (lv.updatedAt || 0) ? { ...lv, ...rv, lastSha: lv.lastSha || '', lastEtag: lv.lastEtag || '' } : { ...lv }) : (lv ? { ...lv } : rv ? { ...rv } : null);
          if (delTs > (win?.updatedAt || 0)) tOut[tk] = delTs;
          else if (win) out[ck] = win;
        }
        return out;
      };
      githubAccounts[accKey] = {
        folders: mergeMap(la.folders, ra.folders, lt.ghFolders, rt.ghFolders, mergedT.ghFolders, (k) => (isSafeKey(k) ? k : '')),
        chats: mergeMap(la.chats, ra.chats, lt.ghChats, rt.ghChats, mergedT.ghChats, isPersistableConvKey),
      };
    }

    return { prompts: prompts.slice(0, 100), tags, githubAccounts, extrasTombstones: mergedT };
  }

  function hasAnyUserData(snap) {
    for (const acc of Object.values(snap?.foldersAccounts || {})) if ((acc?.folders?.length || 0) > 0 || Object.keys(acc?.items || {}).length > 0) return true;
    for (const acc of Object.values(snap?.trashAccounts || {})) if ((acc?.folders?.length || 0) > 0 || (acc?.conversations?.length || 0) > 0) return true;
    if (Array.isArray(snap?.prompts) && snap.prompts.length > 0) return true;
    if (snap?.tags && Object.keys(snap.tags).length > 0) return true;
    for (const acc of Object.values(snap?.githubAccounts || {})) if (Object.keys(acc?.folders || {}).length > 0 || Object.keys(acc?.chats || {}).length > 0) return true;
    return false;
  }

  root.sync = Object.assign(root.sync || {}, {
    PROMPTS_KEY, TAGS_KEY, EXTRAS_TOMBSTONES_KEY,
    emptyExtrasTombstones, sanitizeExtrasTombstones, mutateExtraTombstones,
    hasAnyUserData, sanitizeGithubAccountsSlim, packExtras, unpackExtras, mergeExtras,
  });
})();
