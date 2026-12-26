(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { createSafeMap, log } = root.dom;
  const { sanitizeIconValue } = root.icons;
  const {
    STORAGE_KEYS,
    MAX_DEPTH,
    emptyFolderAccount,
    sanitizeFolderAccount,
    sanitizeAccountsMap,
  } = root.schema;
  const sel = root.selectors;
  const { storeHierarchyMethods, storeMutationMethods } = root.folders;

  class FoldersStore {
    constructor() {
      this.allAccountsData = createSafeMap();
      this.revision = 0;
    }

    get accountKey() {
      return sel.getAccountKey();
    }

    get state() {
      const key = this.accountKey;
      if (!this.allAccountsData[key]) {
        this.allAccountsData[key] = emptyFolderAccount();
      }
      return this.allAccountsData[key];
    }

    async load() {
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.local) {
        const init = createSafeMap();
        init[this.accountKey] = emptyFolderAccount();
        this.allAccountsData = init;
        return;
      }
      try {
        const res = await api.storage.local.get(STORAGE_KEYS.FOLDERS);
        const accounts = res?.[STORAGE_KEYS.FOLDERS]?.accounts;
        this.allAccountsData = sanitizeAccountsMap(accounts, sanitizeFolderAccount);
        this.revision += 1;
      } catch (err) {
        log('warn', 'Failed to load folders store:', err);
        this.allAccountsData = createSafeMap();
      }
    }

    async save(options = {}) {
      const { sync = true } = options;
      this.revision += 1;
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.local) return;
      try {
        await api.storage.local.set({
          [STORAGE_KEYS.FOLDERS]: { accounts: this.allAccountsData },
        });
      } catch (err) {
        log('warn', 'Failed to save folders store:', err);
      }
      if (sync && root.syncEngine && typeof root.syncEngine.schedulePush === 'function') {
        root.syncEngine.schedulePush();
      }
    }

    listenToChanges(onChange) {
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.onChanged) return;
      api.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== 'local') return;
        if (!Object.prototype.hasOwnProperty.call(changes, STORAGE_KEYS.FOLDERS)) return;
        const accounts = changes[STORAGE_KEYS.FOLDERS].newValue?.accounts;
        this.allAccountsData = sanitizeAccountsMap(accounts, sanitizeFolderAccount);
        this.revision += 1;
        if (typeof onChange === 'function') onChange();
      });
    }
  }

  Object.assign(FoldersStore.prototype, storeHierarchyMethods, storeMutationMethods);

  root.folders = Object.assign(root.folders || {}, {
    MAX_DEPTH,
    sanitizeIconValue,
    FoldersStore,
  });
})();
