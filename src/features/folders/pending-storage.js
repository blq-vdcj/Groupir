(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey } = root.dom;

  const PENDING_STORAGE_KEY = root.schema.STORAGE_KEYS.PENDING_CHAT;
  const LEGACY_SESSION_KEY = 'rgi_pending_folder_v1';
  const TAB_SESSION_KEY = 'rgi_tab_session_id_v1';
  const PENDING_MAX_AGE_MS = 30 * 60 * 1000;
  const MAX_KNOWN_KEYS = 5000;

  function getTabSessionId() {
    try {
      let id = sessionStorage.getItem(TAB_SESSION_KEY);
      if (!id) {
        id = `tab_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
        sessionStorage.setItem(TAB_SESSION_KEY, id);
      }
      return id;
    } catch {
      return '';
    }
  }

  function scrubLegacyPendingKey() {
    try {
      sessionStorage.removeItem(LEGACY_SESSION_KEY);
    } catch {
      // Ignore restricted storage contexts
    }
  }

  async function loadPendingChat(store) {
    const api = root.extApi;
    if (!api || !api.storage || !api.storage.local) return null;
    try {
      const res = await api.storage.local.get(PENDING_STORAGE_KEY);
      const parsed = res ? res[PENDING_STORAGE_KEY] : null;
      if (!parsed || typeof parsed !== 'object') return null;

      const startedAt = Number(parsed.startedAt);
      const expired = !Number.isFinite(startedAt) || Date.now() - startedAt > PENDING_MAX_AGE_MS;
      if (expired) {
        await api.storage.local.remove(PENDING_STORAGE_KEY);
        return null;
      }
      if (parsed.accountKey !== store.accountKey) return null;
      const myTabId = getTabSessionId();
      if (myTabId && parsed.tabSessionId && parsed.tabSessionId !== myTabId) return null;

      const folderId = typeof parsed.folderId === 'string' ? parsed.folderId : '';
      if (!folderId || !store.getFolderById(folderId)) {
        await api.storage.local.remove(PENDING_STORAGE_KEY);
        return null;
      }

      const rawKeys = Array.isArray(parsed.knownKeys) ? parsed.knownKeys.slice(0, MAX_KNOWN_KEYS) : [];
      const knownKeys = rawKeys.map(canonicalKey).filter(Boolean);

      return {
        accountKey: store.accountKey,
        folderId,
        startedAt,
        knownKeys,
        instructionsApplied: Boolean(parsed.instructionsApplied),
        tabSessionId: parsed.tabSessionId || myTabId,
      };
    } catch {
      return null;
    }
  }

  async function savePendingChat(pending) {
    const api = root.extApi;
    if (!api || !api.storage || !api.storage.local) return;
    try {
      if (pending) {
        await api.storage.local.set({
          [PENDING_STORAGE_KEY]: { ...pending, tabSessionId: pending.tabSessionId || getTabSessionId() },
        });
      } else {
        await api.storage.local.remove(PENDING_STORAGE_KEY);
      }
    } catch {
      // Ignore storage write errors
    }
  }

  root.folders = Object.assign(root.folders || {}, {
    PENDING_MAX_AGE_MS,
    MAX_KNOWN_KEYS,
    scrubLegacyPendingKey,
    loadPendingChat,
    savePendingChat,
  });
})();
