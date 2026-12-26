(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});

  const TRASH_PURGE_POLICIES = Object.freeze({
    '30m': 30 * 60 * 1000,
    '1h': 60 * 60 * 1000,
    '1d': 24 * 60 * 60 * 1000,
    manual: null,
  });

  const FOLDER_SORT_MODES = Object.freeze(['manual', 'alpha-asc', 'alpha-desc']);
  const SIDEBAR_LAYOUTS = Object.freeze([
    'folders-trash-recent',
    'folders-recent-trash',
    'recent-folders-trash',
  ]);
  const READING_WIDTHS = Object.freeze(['standard', 'wide', 'full']);

  const DEFAULTS = Object.freeze({
    enableFolders: true,
    hideFolderedFromRecent: true,
    folderSortMode: 'manual',
    sidebarLayout: 'folders-trash-recent',
    enableTrash: true,
    trashAutoPurge: '1h',
    excludePinned: true,
    deleteDelayMs: 450,
    showSidebarTrigger: true,
    enableSync: true,
    enableGistSync: false,
    enableGithubAutoRefresh: false,
    showTokenCounter: true,
    showUsageLimits: true,
    readingWidth: 'standard',
    zenMode: false,
    debugLogs: false,
  });

  const STORAGE_KEY = 'regroupini_settings_v1';
  const SETTINGS_META_KEY = 'regroupini_settings_ts_v1';
  const LOCAL_ONLY_KEYS = new Set([
    'enableSync',
    'enableGistSync',
    'enableGithubAutoRefresh',
    'zenMode',
  ]);

  function getExtApi() {
    if (typeof browser !== 'undefined' && browser && browser.storage) {
      return browser;
    }
    if (typeof chrome !== 'undefined' && chrome && chrome.storage) {
      return chrome;
    }
    return null;
  }

  function sanitize(raw) {
    const src = raw && typeof raw === 'object' ? raw : {};
    const merged = {};
    for (const key of Object.keys(DEFAULTS)) {
      merged[key] = Object.prototype.hasOwnProperty.call(src, key) ? src[key] : DEFAULTS[key];
    }
    merged.enableFolders = Boolean(merged.enableFolders);
    merged.hideFolderedFromRecent = Boolean(merged.hideFolderedFromRecent);
    merged.folderSortMode = FOLDER_SORT_MODES.includes(merged.folderSortMode)
      ? merged.folderSortMode
      : DEFAULTS.folderSortMode;
    merged.sidebarLayout = SIDEBAR_LAYOUTS.includes(merged.sidebarLayout)
      ? merged.sidebarLayout
      : DEFAULTS.sidebarLayout;
    merged.enableTrash = Boolean(merged.enableTrash);
    merged.trashAutoPurge = Object.prototype.hasOwnProperty.call(
      TRASH_PURGE_POLICIES,
      merged.trashAutoPurge
    )
      ? merged.trashAutoPurge
      : DEFAULTS.trashAutoPurge;
    merged.excludePinned = Boolean(merged.excludePinned);
    merged.showSidebarTrigger = Boolean(merged.showSidebarTrigger);
    merged.enableSync = Boolean(merged.enableSync);
    merged.enableGistSync = Boolean(merged.enableGistSync);
    merged.enableGithubAutoRefresh = Boolean(merged.enableGithubAutoRefresh);
    merged.showTokenCounter = Boolean(merged.showTokenCounter);
    merged.showUsageLimits = Boolean(merged.showUsageLimits);
    merged.readingWidth = READING_WIDTHS.includes(merged.readingWidth)
      ? merged.readingWidth
      : DEFAULTS.readingWidth;
    merged.zenMode = Boolean(merged.zenMode);
    merged.debugLogs = Boolean(merged.debugLogs);
    const delay = Number(merged.deleteDelayMs);
    merged.deleteDelayMs = Number.isFinite(delay)
      ? Math.min(3000, Math.max(100, Math.round(delay)))
      : DEFAULTS.deleteDelayMs;
    return merged;
  }

  async function load() {
    const api = getExtApi();
    if (!api || !api.storage || !api.storage.local) {
      return { ...DEFAULTS };
    }
    try {
      const result = await api.storage.local.get(STORAGE_KEY);
      return sanitize(result ? result[STORAGE_KEY] : null);
    } catch {
      return { ...DEFAULTS };
    }
  }

  async function save(partial, options = {}) {
    const { fromSync = false } = options;
    const current = await load();
    const next = sanitize({ ...current, ...partial });
    const syncableChanged = Object.keys(DEFAULTS).some(
      (k) => !LOCAL_ONLY_KEYS.has(k) && current[k] !== next[k]
    );
    const api = getExtApi();
    if (api && api.storage && api.storage.local) {
      try {
        const payload = { [STORAGE_KEY]: next };
        if (!fromSync && syncableChanged) {
          payload[SETTINGS_META_KEY] = Date.now();
        }
        await api.storage.local.set(payload);
      } catch {
        // Ignore storage write errors in restricted contexts
      }
    }
    if (!fromSync && syncableChanged) {
      if (next.enableSync && root.syncEngine && typeof root.syncEngine.schedulePush === 'function') {
        root.syncEngine.schedulePush();
      } else if (next.enableGistSync && root.gistSyncEngine && typeof root.gistSyncEngine.schedulePush === 'function') {
        root.gistSyncEngine.schedulePush();
      }
    }
    return next;
  }

  function onChange(listener) {
    const api = getExtApi();
    if (!api || !api.storage || !api.storage.onChanged) {
      return () => {};
    }
    const handler = (changes, areaName) => {
      if (areaName !== 'local') return;
      if (!Object.prototype.hasOwnProperty.call(changes, STORAGE_KEY)) return;
      listener(sanitize(changes[STORAGE_KEY].newValue));
    };
    api.storage.onChanged.addListener(handler);
    return () => {
      try {
        api.storage.onChanged.removeListener(handler);
      } catch {
        // Ignore
      }
    };
  }

  root.extApi = getExtApi();
  root.settings = {
    DEFAULTS,
    TRASH_PURGE_POLICIES,
    FOLDER_SORT_MODES,
    SIDEBAR_LAYOUTS,
    STORAGE_KEY,
    SETTINGS_META_KEY,
    sanitize,
    load,
    save,
    onChange,
  };
})();
