(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const settingsApi = root.settings;
  const syncEngine = root.syncEngine;

  function formatKb(bytes) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  function formatTimestamp(ts) {
    if (!ts) return 'Never';
    try {
      return new Date(ts).toLocaleString();
    } catch {
      return 'Recently';
    }
  }

  class OptionsSyncCard {
    constructor({ showBanner, refreshAll }) {
      this.showBanner = showBanner;
      this.refreshAll = refreshAll;

      this.optEnableSync = document.getElementById('opt-enable-sync');
      this.syncDot = document.getElementById('sync-dot');
      this.syncStatusText = document.getElementById('sync-status-text');
      this.syncMetaPill = document.getElementById('sync-meta-pill');
      this.syncQuotaFill = document.getElementById('sync-quota-fill');
      this.syncDetails = document.getElementById('sync-details');
      this.btnSyncNow = document.getElementById('btn-sync-now');
    }

    init() {
      this.optEnableSync.addEventListener('change', () => this._onToggleSync());
      this.btnSyncNow.addEventListener('click', () => this._onSyncNow());
    }

    render(status) {
      this.optEnableSync.checked = status.enabled;
      this.optEnableSync.disabled = !status.available;
      this.btnSyncNow.disabled = !status.available || !status.enabled;

      this.syncMetaPill.textContent = `${formatKb(status.bytesUsed)} / ${formatKb(status.quotaBytes)}`;
      this.syncQuotaFill.style.width = `${status.percentUsed}%`;
      this.syncQuotaFill.className = `quota-fill${
        status.percentUsed >= 90 ? ' danger' : status.percentUsed >= 70 ? ' warn' : ''
      }`;

      if (!status.available) {
        this.syncDot.className = 'status-dot error';
        this.syncStatusText.textContent = 'Firefox Sync unavailable in this context';
        this.syncDetails.textContent = 'Your data remains safely stored in local extension storage.';
      } else if (!status.enabled) {
        this.syncDot.className = 'status-dot';
        this.syncStatusText.textContent = 'Firefox Sync is paused on this device';
        this.syncDetails.textContent = status.hasRemoteData
          ? `Cloud copy holds ${formatKb(status.bytesUsed)} (${status.chunkCount} chunk${status.chunkCount === 1 ? '' : 's'}).`
          : 'Enable the switch above to sync across your Firefox devices.';
      } else if (status.lastError === 'quota_exceeded') {
        this.syncDot.className = 'status-dot error';
        this.syncStatusText.textContent = 'Sync quota exceeded (> 100 KB)';
        this.syncDetails.textContent = 'All data is safely kept locally. Use Export JSON or trim very long folder instructions.';
      } else if (status.lastError) {
        this.syncDot.className = 'status-dot warn';
        this.syncStatusText.textContent = 'Sync warning';
        this.syncDetails.textContent = `Last error: ${status.lastError}`;
      } else {
        this.syncDot.className = 'status-dot ok';
        this.syncStatusText.textContent = status.lastSyncAt ? 'Firefox Sync active' : 'Firefox Sync enabled';
        const bits = [`Last sync: ${formatTimestamp(status.lastSyncAt)}`];
        if (status.chunkCount > 0) {
          bits.push(`${status.chunkCount} chunk${status.chunkCount === 1 ? '' : 's'}${status.compressed ? ' · gzip' : ''}`);
        }
        this.syncDetails.textContent = bits.join(' · ');
      }
    }

    async _onToggleSync() {
      const enabled = this.optEnableSync.checked;
      await settingsApi.save({ enableSync: enabled }, { fromSync: true });
      if (enabled) {
        this.btnSyncNow.disabled = true;
        this.btnSyncNow.textContent = 'Syncing…';
        const res = await syncEngine.syncNow();
        this.btnSyncNow.textContent = 'Sync now';
        if (res.ok) {
          this.showBanner('Firefox Sync enabled and synchronized.', 'ok');
        } else {
          this.showBanner(`Firefox Sync enabled, but sync reported: ${res.error}.`, 'error');
        }
      } else {
        this.showBanner('Firefox Sync paused on this device. Local storage remains active.', 'info');
      }
      await this.refreshAll();
    }

    async _onSyncNow() {
      this.btnSyncNow.disabled = true;
      this.btnSyncNow.textContent = 'Syncing…';
      const res = await syncEngine.syncNow();
      this.btnSyncNow.textContent = 'Sync now';
      if (res.ok) {
        const label =
          res.direction === 'merge'
            ? 'Merged local and remote Firefox Sync changes.'
            : res.direction === 'pull'
              ? 'Pulled latest changes from Firefox Sync.'
              : res.direction === 'push'
                ? 'Pushed local changes to Firefox Sync.'
                : 'Already up to date with Firefox Sync.';
        this.showBanner(label, 'ok');
      } else if (res.error === 'quota_exceeded') {
        this.showBanner(
          'Sync data exceeds the 100 KB Firefox Sync limit. Local data is untouched — use Export JSON.',
          'error',
          7000
        );
      } else {
        this.showBanner(`Sync failed: ${res.error || 'unknown error'}.`, 'error');
      }
      await this.refreshAll();
    }
  }

  root.options = Object.assign(root.options || {}, { OptionsSyncCard, formatTimestamp });
})();
