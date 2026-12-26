(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const settingsApi = root.settings;
  const syncEngine = root.syncEngine;
  const brand = root.i18n?.getBrowserBrand?.() || {
    isFirefox: false,
    browserName: 'Browser',
    syncName: 'Browser Sync',
    accountName: 'browser account',
    syncToggleName: 'Extensions',
  };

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
      this.syncQuotaTrack = document.querySelector('.quota-track');
      this.syncQuotaFill = document.getElementById('sync-quota-fill');
      this.syncDetails = document.getElementById('sync-details');
      this.syncInfoNote = document.getElementById('sync-info-note');
      this.btnSyncNow = document.getElementById('btn-sync-now');
      this.isFirefoxAndroid = brand.isFirefox && /Android/i.test(navigator.userAgent || '');
    }

    init() {
      this._renderInfoNote();
      this.optEnableSync.addEventListener('change', () => this._onToggleSync());
      this.btnSyncNow.addEventListener('click', () => this._onSyncNow());
    }

    _renderInfoNote() {
      if (!this.syncInfoNote) return;
      if (this.isFirefoxAndroid) {
        this.syncInfoNote.textContent =
          'Firefox Android stores browser.storage.sync locally only (Mozilla platform limitation). Enable GitHub Gist Sync below for real cross-device sync.';
        return;
      }
      if (brand.isFirefox) return;
      const strong = document.createElement('strong');
      strong.textContent = brand.syncToggleName;
      this.syncInfoNote.replaceChildren(
        document.createTextNode(
          `Uses ${brand.browserName}'s built-in Sync storage (zero external servers, zero data collection). Make sure you are signed in to your ${brand.accountName} with `
        ),
        strong,
        document.createTextNode(` enabled in ${brand.syncName} settings.`)
      );
    }

    render(status) {
      this.optEnableSync.checked = status.enabled;
      this.optEnableSync.disabled = !status.available;
      this.btnSyncNow.disabled = !status.available || !status.enabled;

      this.syncMetaPill.textContent = `${formatKb(status.bytesUsed)} / ${formatKb(status.quotaBytes)}`;
      if (this.syncQuotaTrack) this.syncQuotaTrack.setAttribute('aria-valuenow', String(status.percentUsed));
      this.syncQuotaFill.style.width = `${status.percentUsed}%`;
      this.syncQuotaFill.className = `quota-fill${
        status.percentUsed >= 90 ? ' danger' : status.percentUsed >= 70 ? ' warn' : ''
      }`;

      if (!status.available) {
        this.syncDot.className = 'status-dot error';
        this.syncStatusText.textContent = `${brand.syncName} unavailable in this context`;
        this.syncDetails.textContent = 'Your data remains safely stored in local extension storage.';
      } else if (this.isFirefoxAndroid && status.enabled) {
        this.syncDot.className = 'status-dot warn';
        this.syncStatusText.textContent = 'Firefox Android: local-only storage.sync';
        this.syncDetails.textContent = 'Use GitHub Gist Sync below to sync between PC and Firefox Android.';
      } else if (!status.enabled) {
        this.syncDot.className = 'status-dot';
        this.syncStatusText.textContent = `${brand.syncName} is paused on this device`;
        this.syncDetails.textContent = status.hasRemoteData
          ? `Cloud copy holds ${formatKb(status.bytesUsed)} (${status.chunkCount} chunk${status.chunkCount === 1 ? '' : 's'}).`
          : `Enable the switch above to sync across your ${brand.browserName} devices.`;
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
        this.syncStatusText.textContent = status.lastSyncAt ? `${brand.syncName} active` : `${brand.syncName} enabled`;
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
          this.showBanner(`${brand.syncName} enabled and synchronized.`, 'ok');
        } else {
          this.showBanner(`${brand.syncName} enabled, but sync reported: ${res.error}.`, 'error');
        }
      } else {
        this.showBanner(`${brand.syncName} paused on this device. Local storage remains active.`, 'info');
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
            ? `Merged local and remote ${brand.syncName} changes.`
            : res.direction === 'pull'
              ? `Pulled latest changes from ${brand.syncName}.`
              : res.direction === 'push'
                ? `Pushed local changes to ${brand.syncName}.`
                : `Already up to date with ${brand.syncName}.`;
        this.showBanner(label, 'ok');
      } else if (res.error === 'quota_exceeded') {
        this.showBanner(
          `Sync data exceeds the 100 KB ${brand.syncName} limit. Local data is untouched — use Export JSON.`,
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
