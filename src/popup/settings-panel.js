(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const api = root.extApi || (typeof browser !== 'undefined' ? browser : chrome);
  const settingsApi = root.settings;
  const syncEngine = root.syncEngine;

  function formatKb(bytes) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  class PopupSettingsPanel {
    constructor(tabBridge) {
      this.tabBridge = tabBridge;

      this.versionBadge = document.getElementById('version-badge');
      this.optEnableFolders = document.getElementById('opt-enable-folders');
      this.optHideFoldered = document.getElementById('opt-hide-foldered');
      this.rowHideFoldered = document.getElementById('row-hide-foldered');
      this.optFolderSort = document.getElementById('opt-folder-sort');
      this.rowFolderSort = document.getElementById('row-folder-sort');
      this.optSidebarLayout = document.getElementById('opt-sidebar-layout');
      this.rowSidebarLayout = document.getElementById('row-sidebar-layout');
      this.optEnableTrash = document.getElementById('opt-enable-trash');
      this.optTrashPurge = document.getElementById('opt-trash-purge');
      this.rowTrashPurge = document.getElementById('row-trash-purge');
      this.optEnableSync = document.getElementById('opt-enable-sync');
      this.syncHint = document.getElementById('sync-hint');
      this.syncActionsRow = document.getElementById('popup-sync-actions');
      this.btnSyncNow = document.getElementById('btn-sync-now');
      this.backupHint = document.getElementById('backup-hint');
      this.btnOpenBackup = document.getElementById('btn-open-backup');
      this.optExcludePinned = document.getElementById('opt-exclude-pinned');
      this.optSidebarTrigger = document.getElementById('opt-sidebar-trigger');
      this.optTokenCounter = document.getElementById('opt-token-counter');
      this.optUsageLimits = document.getElementById('opt-usage-limits');
      this.optReadingWidth = document.getElementById('opt-reading-width');
      this.optZenMode = document.getElementById('opt-zen-mode');
      this.optDelay = document.getElementById('opt-delay');
      this.optDebug = document.getElementById('opt-debug');
      this.isFirefoxAndroid =
        Boolean(root.i18n?.getBrowserBrand?.()?.isFirefox) && /Android/i.test(navigator.userAgent || '');
    }

    init() {
      const onChange = () => this.handleSettingChange();
      this.optEnableFolders.addEventListener('change', onChange);
      this.optHideFoldered.addEventListener('change', onChange);
      this.optFolderSort.addEventListener('change', onChange);
      this.optSidebarLayout.addEventListener('change', onChange);
      this.optEnableTrash.addEventListener('change', onChange);
      this.optTrashPurge.addEventListener('change', onChange);
      this.optEnableSync.addEventListener('change', async () => {
        await this.handleSettingChange();
        if (this.optEnableSync.checked) {
          await syncEngine.syncNow();
          await this.refreshSyncSummary();
        }
      });
      this.optExcludePinned.addEventListener('change', onChange);
      this.optSidebarTrigger.addEventListener('change', onChange);
      if (this.optTokenCounter) this.optTokenCounter.addEventListener('change', onChange);
      if (this.optUsageLimits) this.optUsageLimits.addEventListener('change', onChange);
      if (this.optReadingWidth) this.optReadingWidth.addEventListener('change', onChange);
      if (this.optZenMode) this.optZenMode.addEventListener('change', onChange);
      this.optDelay.addEventListener('change', onChange);
      this.optDebug.addEventListener('change', onChange);

      this.btnSyncNow.addEventListener('click', () => this._onSyncNow());
      this.btnOpenBackup.addEventListener('click', async () => {
        if (api.runtime && typeof api.runtime.openOptionsPage === 'function') {
          await api.runtime.openOptionsPage();
          window.close();
        }
      });
    }

    updateDependentControls() {
      const foldersOn = this.optEnableFolders.checked;
      this.optHideFoldered.disabled = !foldersOn;
      this.rowHideFoldered.classList.toggle('is-disabled', !foldersOn);
      this.optFolderSort.disabled = !foldersOn;
      this.rowFolderSort.classList.toggle('is-disabled', !foldersOn);

      const trashOn = this.optEnableTrash.checked;
      this.optTrashPurge.disabled = !trashOn;
      this.rowTrashPurge.classList.toggle('is-disabled', !trashOn);

      const hasSidebarSections = foldersOn || trashOn;
      this.optSidebarLayout.disabled = !hasSidebarSections;
      this.rowSidebarLayout.classList.toggle('is-disabled', !hasSidebarSections);

      const syncChecked = this.optEnableSync.checked;
      if (this.syncActionsRow) this.syncActionsRow.hidden = !syncChecked;
      this.btnSyncNow.disabled = !syncChecked || !syncEngine.hasSyncApi();
    }

    async refreshSyncSummary() {
      if (!syncEngine) return;
      const st = await syncEngine.getSyncStatus();
      this.optEnableSync.disabled = !st.available;
      if (this.syncActionsRow) this.syncActionsRow.hidden = !st.enabled;
      this.btnSyncNow.disabled = !st.available || !st.enabled;

      const thirtyDays = 30 * 24 * 60 * 60 * 1000;
      const backupDue = !st.lastBackupAt || Date.now() - st.lastBackupAt > thirtyDays;
      if (this.backupHint && backupDue) {
        this.backupHint.textContent = st.lastBackupAt
          ? 'Last JSON backup was over 30 days ago'
          : 'No JSON backup exported yet — recommended';
      }

      if (!st.available) {
        this.syncHint.textContent = 'Unavailable in this context';
      } else if (this.isFirefoxAndroid && st.enabled) {
        this.syncHint.textContent = 'Firefox Android: local-only (use Gist Sync)';
      } else if (!st.enabled) {
        this.syncHint.textContent = 'Paused on this device (local only)';
      } else if (st.lastError === 'quota_exceeded') {
        this.syncHint.textContent = `Quota exceeded (${formatKb(st.bytesUsed)} / 100 KB)`;
      } else if (st.lastError) {
        this.syncHint.textContent = `Sync warning: ${st.lastError}`;
      } else {
        this.syncHint.textContent = `${st.lastSyncAt ? 'Synced' : 'Active'} · ${formatKb(st.bytesUsed)} / ${formatKb(st.quotaBytes)} (${st.percentUsed}%)`;
      }
    }

    async load() {
      const manifest = api.runtime.getManifest ? api.runtime.getManifest() : null;
      if (manifest?.version && this.versionBadge) {
        this.versionBadge.textContent = `v${manifest.version}`;
      }

      const s = await settingsApi.load();
      this.optEnableFolders.checked = s.enableFolders;
      this.optHideFoldered.checked = s.hideFolderedFromRecent;
      this.optFolderSort.value = s.folderSortMode || 'manual';
      this.optSidebarLayout.value = s.sidebarLayout || 'folders-trash-recent';
      this.optEnableTrash.checked = s.enableTrash;
      this.optTrashPurge.value = s.trashAutoPurge;
      this.optEnableSync.checked = s.enableSync;
      this.optExcludePinned.checked = s.excludePinned;
      this.optSidebarTrigger.checked = s.showSidebarTrigger;
      if (this.optTokenCounter) this.optTokenCounter.checked = s.showTokenCounter !== false;
      if (this.optUsageLimits) this.optUsageLimits.checked = s.showUsageLimits !== false;
      if (this.optReadingWidth) this.optReadingWidth.value = s.readingWidth || 'standard';
      if (this.optZenMode) this.optZenMode.checked = Boolean(s.zenMode);
      this.optDelay.value = String([150, 300, 450, 800].includes(s.deleteDelayMs) ? s.deleteDelayMs : 450);
      this.optDebug.checked = s.debugLogs;
      this.updateDependentControls();
      await this.refreshSyncSummary();
    }

    async handleSettingChange() {
      this.updateDependentControls();
      const next = await settingsApi.save({
        enableFolders: this.optEnableFolders.checked,
        hideFolderedFromRecent: this.optHideFoldered.checked,
        folderSortMode: this.optFolderSort.value,
        sidebarLayout: this.optSidebarLayout.value,
        enableTrash: this.optEnableTrash.checked,
        trashAutoPurge: this.optTrashPurge.value,
        enableSync: this.optEnableSync.checked,
        excludePinned: this.optExcludePinned.checked,
        showSidebarTrigger: this.optSidebarTrigger.checked,
        showTokenCounter: this.optTokenCounter ? this.optTokenCounter.checked : true,
        showUsageLimits: this.optUsageLimits ? this.optUsageLimits.checked : true,
        readingWidth: this.optReadingWidth ? this.optReadingWidth.value : 'standard',
        zenMode: this.optZenMode ? this.optZenMode.checked : false,
        deleteDelayMs: Number(this.optDelay.value),
        debugLogs: this.optDebug.checked,
      });
      await this.tabBridge.syncSettingsToTab(next);
      await this.refreshSyncSummary();
    }

    async _onSyncNow() {
      this.btnSyncNow.disabled = true;
      this.btnSyncNow.textContent = 'Syncing…';
      const res = await syncEngine.syncNow();
      this.btnSyncNow.textContent = res.ok ? 'Synced' : 'Failed';
      await this.refreshSyncSummary();
      await this.tabBridge.refreshTabStatus();
      setTimeout(() => {
        this.btnSyncNow.textContent = root.i18n?.t?.('popupSyncNow', 'Sync now') || 'Sync now';
        this.updateDependentControls();
      }, 1500);
    }
  }

  root.popup = Object.assign(root.popup || {}, { PopupSettingsPanel });
})();
