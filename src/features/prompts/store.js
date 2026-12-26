(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { log } = root.dom;

  const STORAGE_KEY = 'regroupini_prompts_v1';
  const MAX_PROMPTS = 100;
  const MAX_TITLE_LEN = 80;
  const MAX_BODY_LEN = 4000;

  const STARTER_PROMPTS = [
    {
      id: 'p_audit',
      title: 'Security & Code Audit',
      category: 'Review',
      body: 'Audit the attached code for security vulnerabilities, edge cases, race conditions, and maintainability issues. Group findings by severity (Critical / High / Medium / Low) with concrete fixes.',
      updatedAt: 1,
    },
    {
      id: 'p_refactor',
      title: 'Modular Refactor (< 250 lines)',
      category: 'Code',
      body: 'Refactor this module into clean, single-responsibility files (each under 250 lines) with zero external dependencies and no behavior regressions. List the exact file split first.',
      updatedAt: 1,
    },
    {
      id: 'p_tests',
      title: 'Write Unit & Edge-Case Tests',
      category: 'Test',
      body: 'Write focused unit tests covering happy paths, boundary conditions, invalid inputs, and regression edge cases for the target module.',
      updatedAt: 1,
    },
    {
      id: 'p_diff',
      title: 'Explain Diff & Impact',
      category: 'Review',
      body: 'Summarize the attached diff concisely: what changed, why it matters, potential side effects, and what should be tested before merging.',
      updatedAt: 1,
    },
  ];

  function sanitizePrompt(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const id = String(raw.id || '').trim().slice(0, 48);
    const title = String(raw.title || '').trim().slice(0, MAX_TITLE_LEN);
    const body = String(raw.body || '').trim().slice(0, MAX_BODY_LEN);
    const category = String(raw.category || 'General').trim().slice(0, 24) || 'General';
    if (!id || !title || !body) return null;
    return {
      id,
      title,
      category,
      body,
      updatedAt: Number(raw.updatedAt) || Date.now(),
    };
  }

  function sanitizePromptsList(rawList) {
    if (!Array.isArray(rawList)) return STARTER_PROMPTS.map((p) => ({ ...p }));
    const out = [];
    const seen = new Set();
    for (const item of rawList) {
      if (out.length >= MAX_PROMPTS) break;
      const clean = sanitizePrompt(item);
      if (!clean || seen.has(clean.id)) continue;
      seen.add(clean.id);
      out.push(clean);
    }
    return out;
  }

  class PromptsStore {
    constructor() {
      this.items = STARTER_PROMPTS.map((p) => ({ ...p }));
      this._listening = false;
    }

    async load() {
      const api = root.extApi;
      if (!api?.storage?.local) return;
      this.listenToChanges();
      try {
        const res = await api.storage.local.get(STORAGE_KEY);
        if (Array.isArray(res?.[STORAGE_KEY])) {
          this.items = sanitizePromptsList(res[STORAGE_KEY]);
        }
      } catch (err) {
        log('warn', 'Failed to load prompts store:', err);
      }
    }

    listenToChanges() {
      if (this._listening) return;
      const api = root.extApi;
      if (!api?.storage?.onChanged) return;
      this._listening = true;
      api.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== 'local' || !Object.prototype.hasOwnProperty.call(changes, STORAGE_KEY)) return;
        const val = changes[STORAGE_KEY].newValue;
        this.items = Array.isArray(val) ? sanitizePromptsList(val) : STARTER_PROMPTS.map((p) => ({ ...p }));
      });
    }

    async save() {
      const api = root.extApi;
      if (!api?.storage?.local) return;
      try {
        await api.storage.local.set({ [STORAGE_KEY]: this.items });
        root.syncEngine?.schedulePush?.();
      } catch (err) {
        log('warn', 'Failed to save prompts store:', err);
      }
    }

    getAll() {
      return this.items;
    }

    getById(id) {
      return this.items.find((p) => p.id === id) || null;
    }

    upsert({ id = '', title, category = 'General', body }) {
      const targetId = id || `p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
      const clean = sanitizePrompt({ id: targetId, title, category, body, updatedAt: Date.now() });
      if (!clean) return null;
      const idx = this.items.findIndex((p) => p.id === targetId);
      if (idx >= 0) {
        this.items[idx] = clean;
      } else if (this.items.length < MAX_PROMPTS) {
        this.items.unshift(clean);
      }
      root.sync?.mutateExtraTombstones?.(root.extApi, (t) => { delete t.prompts[targetId]; });
      return clean;
    }

    remove(id) {
      const before = this.items.length;
      this.items = this.items.filter((p) => p.id !== id);
      if (this.items.length !== before) {
        root.sync?.mutateExtraTombstones?.(root.extApi, (t, now) => { t.prompts[id] = now; });
        return true;
      }
      return false;
    }
  }

  root.prompts = Object.assign(root.prompts || {}, {
    STORAGE_KEY,
    sanitizePromptsList,
    PromptsStore,
  });
})();
