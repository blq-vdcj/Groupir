(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const api = root.extApi || (typeof browser !== 'undefined' ? browser : chrome);
  const settingsApi = root.settings;
  const TOKEN_STORAGE_KEY = root.schema.STORAGE_KEYS.GITHUB_TOKEN;
  const GITHUB_ORIGIN = 'https://api.github.com/*';

  class PopupGithubPanel {
    constructor(tabBridge) {
      this.tabBridge = tabBridge;
      this.optAuto = document.getElementById('opt-github-auto');
      this.autoHint = document.getElementById('gh-auto-hint');
      this.tokenBox = document.getElementById('gh-token-box');
      this.tokenInput = document.getElementById('opt-github-token');
      this.tokenHint = document.getElementById('gh-token-hint');
      this.btnSaveToken = document.getElementById('btn-save-gh-token');
      this.btnClearToken = document.getElementById('btn-clear-gh-token');
    }

    init() {
      this.optAuto.addEventListener('change', () => this._onToggleAuto());
      this.btnSaveToken.addEventListener('click', () => this._onSaveToken());
      this.btnClearToken.addEventListener('click', () => this._onClearToken());
      this.tokenInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this._onSaveToken();
        }
      });
    }

    async _hasPermission() {
      if (!api?.permissions?.contains) return false;
      try {
        return await api.permissions.contains({ origins: [GITHUB_ORIGIN] });
      } catch {
        return false;
      }
    }

    async _readToken() {
      if (!api?.storage?.local) return '';
      try {
        const res = await api.storage.local.get(TOKEN_STORAGE_KEY);
        return typeof res?.[TOKEN_STORAGE_KEY] === 'string' ? res[TOKEN_STORAGE_KEY].trim() : '';
      } catch {
        return '';
      }
    }

    async load() {
      const [s, permitted, token] = await Promise.all([
        settingsApi.load(),
        this._hasPermission(),
        this._readToken(),
      ]);

      const active = Boolean(s.enableGithubAutoRefresh && permitted);
      this.optAuto.checked = active;
      this.tokenBox.hidden = !active;
      this.autoHint.textContent = active
        ? 'Active · checks on tab focus & every 45s (ETag)'
        : 'Checks api.github.com via ETag when tab is active';

      this._renderTokenState(Boolean(token));
    }

    _renderTokenState(hasToken) {
      this.tokenInput.value = '';
      this.tokenInput.placeholder = hasToken
        ? '•••••••••••••••• (saved locally)'
        : 'GitHub token (private repos only)';
      this.btnClearToken.hidden = !hasToken;
      this.tokenHint.textContent = hasToken
        ? 'Token saved locally (private repos enabled · never synced).'
        : 'Optional — stored locally only (Contents: Read-only).';
    }

    async _onToggleAuto() {
      const wantEnable = this.optAuto.checked;

      if (wantEnable) {
        let granted = await this._hasPermission();
        if (!granted && api?.permissions?.request) {
          try {
            granted = await api.permissions.request({ origins: [GITHUB_ORIGIN] });
          } catch {
            granted = false;
          }
        }
        if (!granted) {
          this.optAuto.checked = false;
          this.tokenBox.hidden = true;
          this.autoHint.textContent = 'Permission for api.github.com was not granted';
          return;
        }
      }

      const next = await settingsApi.save({ enableGithubAutoRefresh: wantEnable });
      this.tokenBox.hidden = !wantEnable;
      this.autoHint.textContent = wantEnable
        ? 'Active · checks on tab focus & every 45s (ETag)'
        : 'Checks api.github.com via ETag when tab is active';
      await this.tabBridge.syncSettingsToTab(next);
    }

    async _onSaveToken() {
      const val = this.tokenInput.value.trim();
      if (!val || val.length < 10 || val.length > 256 || /\s/.test(val)) {
        this.tokenHint.textContent = 'Enter a valid GitHub Personal Access Token.';
        return;
      }
      if (api?.storage?.local) {
        await api.storage.local.set({ [TOKEN_STORAGE_KEY]: val });
      }
      this._renderTokenState(true);
      this.tokenHint.textContent = 'Token saved locally (private repos enabled · never synced).';
    }

    async _onClearToken() {
      if (api?.storage?.local) {
        await api.storage.local.remove(TOKEN_STORAGE_KEY);
      }
      this._renderTokenState(false);
    }
  }

  root.popup = Object.assign(root.popup || {}, { PopupGithubPanel });
})();
