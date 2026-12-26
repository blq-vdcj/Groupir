(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const api = root.extApi || (typeof browser !== 'undefined' ? browser : chrome);
  const settingsApi = root.settings;
  const gistEngine = root.gistSyncEngine;
  const { STORAGE_KEYS } = root.schema;
  const GITHUB_ORIGIN = 'https://api.github.com/*';

  const DIR_LABELS = {
    pull: 'Pulled',
    push: 'Pushed',
    merge: 'Merged',
    idle: 'Up to date',
  };

  class PopupGistPanel {
    constructor(tabBridge) {
      this.tabBridge = tabBridge;
      this.optEnable = document.getElementById('opt-enable-gist-sync');
      this.hint = document.getElementById('gist-sync-hint');
      this.box = document.getElementById('popup-gist-box');
      this.tokenInput = document.getElementById('opt-popup-gist-token');
      this.btnSaveToken = document.getElementById('btn-save-popup-gist-token');
      this.btnClearToken = document.getElementById('btn-clear-popup-gist-token');
      this.btnSyncNow = document.getElementById('btn-gist-sync-now');
      this.tokenHint = document.getElementById('popup-gist-token-hint');
    }

    init() {
      if (!this.optEnable) return;
      this.optEnable.addEventListener('change', () => this._onToggle());
      this.btnSaveToken.addEventListener('click', () => this._onSaveToken());
      this.btnClearToken.addEventListener('click', () => this._onClearToken());
      this.btnSyncNow.addEventListener('click', () => this._onSyncNow());
      this.tokenInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this._onSaveToken();
        }
      });
    }

    async load() {
      if (!this.optEnable || !gistEngine) return;
      const st = await gistEngine.getStatus();
      const active = Boolean(st.enabled && st.hasPermission);
      this.optEnable.checked = active;
      this.box.hidden = !active;
      this.btnSyncNow.disabled = !active || !st.hasToken;

      this.tokenInput.value = '';
      this.tokenInput.placeholder = st.hasToken
        ? '•••••••••••••••• (saved locally)'
        : 'GitHub token (Gists: Read & Write)';
      this.btnClearToken.hidden = !st.hasToken;
      this.tokenHint.textContent = st.hasToken
        ? 'Token saved locally · auto-discovers groupir-sync.json'
        : 'Paste a GitHub token with Gists (Read & Write) permission.';

      if (!active) {
        this.hint.textContent = 'Private Secret Gist · Chrome, Firefox & Android';
      } else if (!st.hasToken) {
        this.hint.textContent = 'Enabled · paste your GitHub Gist token below';
      } else if (st.lastError) {
        this.hint.textContent = `Gist Sync error: ${st.lastError}`;
      } else {
        const kb = (st.bytesUsed / 1024).toFixed(1);
        const dir = DIR_LABELS[st.lastSyncDirection] || (st.lastSyncAt ? 'Synced' : 'Ready');
        const idTag = st.gistId ? ` · #${st.gistId.slice(0, 7)}` : '';
        this.hint.textContent = `${dir} · ${kb} KB${idTag}`;
      }
    }

    _onToggle() {
      const wantEnable = this.optEnable.checked;
      if (wantEnable) {
        if (!api?.permissions?.request) {
          this.optEnable.checked = false;
          this.box.hidden = true;
          this.hint.textContent = 'Permissions API unavailable';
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
          this.box.hidden = true;
          this.hint.textContent = 'Could not request api.github.com permission';
          return;
        }
        Promise.resolve(reqPromise)
          .then(async (granted) => {
            if (!granted) {
              this.optEnable.checked = false;
              this.box.hidden = true;
              this.hint.textContent = 'Permission for api.github.com was not granted';
              return;
            }
            const next = await settingsApi.save({ enableGistSync: true });
            await this.tabBridge.syncSettingsToTab(next);
            await this.load();
          })
          .catch(() => {
            this.optEnable.checked = false;
            this.box.hidden = true;
            this.hint.textContent = 'Permission request failed';
          });
        return;
      }

      settingsApi.save({ enableGistSync: false }).then(async (next) => {
        await this.tabBridge.syncSettingsToTab(next);
        await this.load();
      });
    }

    async _onSaveToken() {
      const val = this.tokenInput.value.trim();
      if (!val || val.length < 10 || val.length > 256 || /\s/.test(val)) {
        this.tokenHint.textContent = 'Enter a valid GitHub Personal Access Token.';
        return;
      }
      if (api?.storage?.local) {
        await api.storage.local.set({ [STORAGE_KEYS.GIST_TOKEN]: val });
      }
      await this.load();
      await this._onSyncNow();
    }

    async _onClearToken() {
      if (api?.storage?.local) {
        await api.storage.local.remove([STORAGE_KEYS.GIST_TOKEN, STORAGE_KEYS.GIST_META]);
      }
      await this.load();
    }

    async _onSyncNow() {
      this.btnSyncNow.disabled = true;
      this.btnSyncNow.textContent = 'Syncing…';
      const res = await gistEngine.syncNow();
      this.btnSyncNow.textContent = res.ok ? (DIR_LABELS[res.direction] || 'Synced') : 'Failed';
      await this.load();
      await this.tabBridge.refreshTabStatus();
      setTimeout(() => {
        this.btnSyncNow.textContent = 'Gist Sync now';
        this.load();
      }, 1500);
    }
  }

  root.popup = Object.assign(root.popup || {}, { PopupGistPanel });
})();
