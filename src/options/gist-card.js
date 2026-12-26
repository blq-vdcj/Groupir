(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const api = root.extApi || (typeof browser !== 'undefined' ? browser : chrome);
  const settingsApi = root.settings;
  const gistEngine = root.gistSyncEngine;
  const { STORAGE_KEYS } = root.schema;
  const { formatTimestamp } = root.options;
  const GITHUB_ORIGIN = 'https://api.github.com/*';

  const DIR_LABELS = {
    pull: 'Pulled from Gist',
    push: 'Pushed to Gist',
    merge: 'Merged with Gist',
    idle: 'Up to date',
  };

  class OptionsGistCard {
    constructor({ showBanner, refreshAll }) {
      this.showBanner = showBanner;
      this.refreshAll = refreshAll;

      this.optEnable = document.getElementById('opt-enable-gist-sync');
      this.dot = document.getElementById('gist-dot');
      this.statusText = document.getElementById('gist-status-text');
      this.metaPill = document.getElementById('gist-meta-pill');
      this.details = document.getElementById('gist-details');
      this.btnSyncNow = document.getElementById('btn-gist-sync-now');
      this.tokenInput = document.getElementById('opt-gist-token');
      this.btnSaveToken = document.getElementById('btn-save-gist-token');
      this.btnClearToken = document.getElementById('btn-clear-gist-token');
      this.tokenHint = document.getElementById('gist-token-hint');
    }

    init() {
      this.optEnable.addEventListener('change', () => this._onToggle());
      this.btnSyncNow.addEventListener('click', () => this._onSyncNow());
      this.btnSaveToken.addEventListener('click', () => this._onSaveToken());
      this.btnClearToken.addEventListener('click', () => this._onClearToken());
      this.tokenInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this._onSaveToken();
        }
      });
    }

    render(status) {
      const active = Boolean(status.enabled && status.hasPermission);
      this.optEnable.checked = active;
      this.btnSyncNow.disabled = !active || !status.hasToken;

      this.tokenInput.value = '';
      this.tokenInput.placeholder = status.hasToken
        ? '•••••••••••••••• (saved locally)'
        : 'GitHub token (Gists: Read & Write)';
      this.btnClearToken.hidden = !status.hasToken;
      this.tokenHint.textContent = status.hasToken
        ? 'Token saved locally only (auto-discovers groupir-sync.json on any device).'
        : 'Create a GitHub token with Gists (Read & Write) permission — stored locally only.';

      const kb = (status.bytesUsed / 1024).toFixed(1);
      this.metaPill.textContent = status.gistId
        ? `${kb} KB · #${status.gistId.slice(0, 7)}`
        : `${kb} KB · Secret Gist`;

      if (!active) {
        this.dot.className = 'status-dot warn';
        this.statusText.textContent = 'GitHub Gist Sync disabled';
        this.details.textContent = 'Enable to sync across Chrome, Firefox & Android via a private GitHub Gist.';
        return;
      }

      if (!status.hasToken) {
        this.dot.className = 'status-dot warn';
        this.statusText.textContent = 'GitHub token required';
        this.details.textContent = 'Paste your GitHub token (Gists: Read & Write) below to start syncing.';
        return;
      }

      if (status.lastError) {
        this.dot.className = 'status-dot error';
        this.statusText.textContent = `Gist Sync error: ${status.lastError}`;
        this.details.textContent = 'Verify your token has Gists (Read & Write) permission.';
        return;
      }

      this.dot.className = 'status-dot ok';
      this.statusText.textContent = 'GitHub Gist Sync active';
      if (status.lastSyncAt) {
        const dir = DIR_LABELS[status.lastSyncDirection] || 'Synced';
        this.details.textContent = `Last sync: ${formatTimestamp(status.lastSyncAt)} · ${dir}`;
      } else {
        this.details.textContent = 'Ready — click Sync now to pull or create your private Gist.';
      }
    }

    _onToggle() {
      const wantEnable = this.optEnable.checked;
      if (wantEnable) {
        if (!api?.permissions?.request) {
          this.optEnable.checked = false;
          this.showBanner('Permissions API unavailable in this browser.', 'error');
          return;
        }
        // Record intent fire-and-forget before synchronous permissions.request()
        const permStore = api?.storage?.session || api?.storage?.local;
        permStore?.set?.({ rgi_pending_gh_perm: { target: 'gist', at: Date.now() } })?.catch?.(() => {});
        let reqPromise;
        try {
          reqPromise = api.permissions.request({ origins: [GITHUB_ORIGIN] });
        } catch {
          this.optEnable.checked = false;
          this.showBanner('Could not request permission for api.github.com.', 'error');
          return;
        }
        Promise.resolve(reqPromise)
          .then(async (granted) => {
            if (!granted) {
              this.optEnable.checked = false;
              this.showBanner('Permission for api.github.com was not granted.', 'error');
              return;
            }
            await settingsApi.save({ enableGistSync: true });
            const st = await gistEngine.getStatus();
            if (st.hasToken) {
              const res = await gistEngine.syncNow();
              this.showBanner(
                res.ok ? `GitHub Gist Sync enabled (${DIR_LABELS[res.direction] || 'synced'}).` : `Gist Sync warning: ${res.error}`,
                res.ok ? 'ok' : 'error'
              );
            } else {
              this.showBanner('GitHub Gist Sync enabled — paste your GitHub token below.', 'info');
            }
            await this.refreshAll();
          })
          .catch(() => {
            this.optEnable.checked = false;
            this.showBanner('Permission request for api.github.com failed.', 'error');
          });
        return;
      }

      settingsApi.save({ enableGistSync: false }).then(async () => {
        this.showBanner('GitHub Gist Sync disabled on this device.', 'info');
        await this.refreshAll();
      });
    }

    async _onSaveToken() {
      const val = this.tokenInput.value.trim();
      if (!val || val.length < 10 || val.length > 256 || /\s/.test(val)) {
        this.showBanner('Enter a valid GitHub Personal Access Token.', 'error');
        return;
      }
      if (api?.storage?.local) {
        await api.storage.local.set({ [STORAGE_KEYS.GIST_TOKEN]: val });
      }
      this.tokenInput.value = '';
      this.showBanner('GitHub Gist token saved locally.', 'ok');
      const st = await gistEngine.getStatus();
      if (st.enabled && st.hasPermission) {
        const res = await gistEngine.syncNow();
        if (res.ok) {
          this.showBanner(`Synced with private GitHub Gist (${DIR_LABELS[res.direction] || 'ok'}).`, 'ok');
        } else {
          this.showBanner(`Gist Sync failed: ${res.error}`, 'error');
        }
      }
      await this.refreshAll();
    }

    async _onClearToken() {
      if (api?.storage?.local) {
        await api.storage.local.remove([STORAGE_KEYS.GIST_TOKEN, STORAGE_KEYS.GIST_META]);
      }
      this.showBanner('Removed local GitHub Gist token.', 'info');
      await this.refreshAll();
    }

    async _onSyncNow() {
      this.btnSyncNow.disabled = true;
      this.btnSyncNow.textContent = 'Syncing…';
      const res = await gistEngine.syncNow();
      this.btnSyncNow.textContent = 'Sync now';
      if (res.ok) {
        this.showBanner(`GitHub Gist Sync complete (${DIR_LABELS[res.direction] || 'ok'}).`, 'ok');
      } else {
        this.showBanner(`GitHub Gist Sync failed: ${res.error || 'unknown error'}.`, 'error');
      }
      await this.refreshAll();
    }
  }

  root.options = Object.assign(root.options || {}, { OptionsGistCard });
})();
