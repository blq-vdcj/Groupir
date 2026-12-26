(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, createSafeMap, log } = root.dom;

  const STORAGE_KEY = 'regroupini_tags_v1';
  const MAX_CHATS = 1000;
  const MAX_TAGS_PER_CHAT = 8;
  const PRESET_TAGS = ['bug', 'archi', 'todo', 'review', 'spec', 'done'];

  function normalizeTag(raw) {
    const clean = String(raw || '')
      .trim()
      .replace(/^#+/, '')
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 24);
    return clean;
  }

  function sanitizeTagList(rawList) {
    if (!Array.isArray(rawList)) return [];
    const out = [];
    const seen = new Set();
    for (const item of rawList) {
      if (out.length >= MAX_TAGS_PER_CHAT) break;
      const t = normalizeTag(item);
      if (!t || seen.has(t)) continue;
      seen.add(t);
      out.push(t);
    }
    return out;
  }

  function sanitizeTagsMap(rawMap) {
    const out = createSafeMap();
    if (!rawMap || typeof rawMap !== 'object') return out;
    let count = 0;
    for (const [k, v] of Object.entries(rawMap)) {
      if (count >= MAX_CHATS) break;
      const key = canonicalKey(k);
      if (!key) continue;
      const list = sanitizeTagList(v);
      if (list.length > 0) {
        out[key] = list;
        count += 1;
      }
    }
    return out;
  }

  class TagsStore {
    constructor() {
      this.byChat = createSafeMap();
      this._listening = false;
    }

    async load() {
      const api = root.extApi;
      if (!api?.storage?.local) return;
      this.listenToChanges();
      try {
        const res = await api.storage.local.get(STORAGE_KEY);
        this.byChat = sanitizeTagsMap(res?.[STORAGE_KEY]);
      } catch (err) {
        log('warn', 'Failed to load tags store:', err);
      }
    }

    listenToChanges() {
      if (this._listening) return;
      const api = root.extApi;
      if (!api?.storage?.onChanged) return;
      this._listening = true;
      api.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== 'local' || !Object.prototype.hasOwnProperty.call(changes, STORAGE_KEY)) return;
        this.byChat = sanitizeTagsMap(changes[STORAGE_KEY].newValue);
      });
    }

    async save() {
      const api = root.extApi;
      if (!api?.storage?.local) return;
      try {
        await api.storage.local.set({ [STORAGE_KEY]: this.byChat });
        root.syncEngine?.schedulePush?.();
      } catch (err) {
        log('warn', 'Failed to save tags store:', err);
      }
    }

    getTagsForChat(convKey) {
      const key = canonicalKey(convKey);
      return key && Array.isArray(this.byChat[key]) ? [...this.byChat[key]] : [];
    }

    setTagsForChat(convKey, tags) {
      const key = canonicalKey(convKey);
      if (!key) return [];
      const clean = sanitizeTagList(tags);
      if (clean.length === 0) {
        delete this.byChat[key];
        root.sync?.mutateExtraTombstones?.(root.extApi, (t, now) => {
          t.tagDel[key] = now;
          delete t.tagTs[key];
        });
      } else {
        this.byChat[key] = clean;
        root.sync?.mutateExtraTombstones?.(root.extApi, (t, now) => {
          t.tagTs[key] = now;
          delete t.tagDel[key];
        });
      }
      return clean;
    }

    toggleTag(convKey, rawTag) {
      const tag = normalizeTag(rawTag);
      if (!tag) return this.getTagsForChat(convKey);
      const cur = this.getTagsForChat(convKey);
      const next = cur.includes(tag) ? cur.filter((t) => t !== tag) : [...cur, tag];
      return this.setTagsForChat(convKey, next);
    }

    getAllKnownTags() {
      const set = new Set(PRESET_TAGS);
      for (const list of Object.values(this.byChat)) {
        for (const t of list) set.add(t);
      }
      return Array.from(set).sort();
    }
  }

  root.tags = Object.assign(root.tags || {}, {
    STORAGE_KEY,
    PRESET_TAGS,
    normalizeTag,
    sanitizeTagsMap,
    TagsStore,
  });
})();
