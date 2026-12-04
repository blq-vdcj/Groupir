(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const api = root.extApi || (typeof browser !== 'undefined' ? browser : chrome);
  const settingsApi = root.settings;
  const TOKEN_STORAGE_KEY = root.schema.STORAGE_KEYS.GITHUB_TOKEN;
  const GITHUB_ORIGINS = ['https://api.github.com/*', 'https://codeload.github.com/*'];
  const GITHUB_URL_RE = /^https:\/\/github\.com\/([a-zA-Z0-9_.-]+)\/([a-zA-Z0-9_.-]+)(?:\/[^\s]*)?$/i;

  class PopupGithubPanel {
    constructor(tabBridge) {
      this.tabBridge = tabBridge;
      this.repoInput = document.getElementById('opt-github-repo');
      this.repoHint = document.getElementById('gh-repo-hint');
      this.btnSaveRepo = document.getElementById('btn-save-gh-repo');
      this.btnClearRepo = document.getElementById('btn-clear-gh-repo');

      this.optAuto = document.getElementById('opt-github-auto');
      this.autoHint = document.getElementById('gh-auto-hint');
      this.tokenBox = document.getElementById('gh-token-box');
      this.tokenInput = document.getElementById('opt-github-token');
      this.tokenHint = document.getElementById('gh-token-hint');
      this.btnSaveToken = document.getElementById('btn-save-gh-token');
      this.btnClearToken = document.getElementById('btn-clear-gh-token');
    }

    init() {
      this.btnSaveRepo.addEventListener('click', () => this._onSaveRepo());
      this.btnClearRepo.addEventListener('click', () => this._onClearRepo());
      this.repoInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this._onSaveRepo();
        }
      });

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

    syncFromTabStatus(status) {
      const connected = Boolean(status && status.ok && !status.needsReload);
      const hasChat = Boolean(connected && status.hasActiveChat);
      const link = connected ? status.githubLink || null : null;

      this.repoInput.disabled = !hasChat;
      this.btnSaveRepo.disabled = !hasChat;
      this.btnClearRepo.hidden = !hasChat || !link;

      if (!connected) {
        this.repoInput.value = '';
        this.repoHint.textContent = 'Open a Gemini chat to view or change its linked repo.';
        return;
      }

      if (!hasChat) {
        this.repoInput.value = '';
        this.repoHint.textContent = 'Open an existing Gemini conversation to link a GitHub repo.';
        return;
      }

      if (link) {
        this.repoInput.value = link.repoUrl || '';
        const shaNote = link.lastSha ? ` · commit ${link.lastSha.slice(0, 7)}` : '';
        this.repoHint.textContent = `Saved: ${link.label}${shaNote}`;
      } else {
        this.repoInput.value = '';
        this.repoHint.textContent = 'No GitHub repository linked to this chat yet.';
      }
    }

    async _onSaveRepo() {
      const repoUrl = this.repoInput.value.trim();
      if (!GITHUB_URL_RE.test(repoUrl)) {
        this.repoHint.textContent = 'Enter a valid URL (https://github.com/owner/repo).';
        return;
      }
      const resp = await this.tabBridge.sendToActiveTab({
        type: 'RGI_SET_GITHUB_LINK',
        repoUrl,
      });
      if (resp && resp.ok) {
        this.syncFromTabStatus(resp);
        this.repoHint.textContent = `Updated link: ${resp.githubLink?.label || repoUrl}`;
      } else {
        this.repoHint.textContent = resp?.error || 'Could not update GitHub link on active tab.';
      }
    }

    async _onClearRepo() {
      const resp = await this.tabBridge.sendToActiveTab({ type: 'RGI_CLEAR_GITHUB_LINK' });
      if (resp && resp.ok) {
        this.syncFromTabStatus(resp);
        this.repoHint.textContent = 'Removed remembered GitHub link for this chat.';
      }
    }

    async _hasPermission() {
      if (!api?.permissions?.contains) return false;
      try {
        return await api.permissions.contains({ origins: GITHUB_ORIGINS });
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
        ? 'Active · ETag auto-refresh + full .md source import'
        : 'Enables full .md source import & ETag auto-refresh on push';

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

    _onToggleAuto() {
      const wantEnable = this.optAuto.checked;

      if (wantEnable) {
        if (!api?.permissions?.request) {
          this.optAuto.checked = false;
          this.tokenBox.hidden = true;
          this.autoHint.textContent = 'Permissions API unavailable in this browser';
          return;
        }

        // MUST be called synchronously in the user input handler (before any await) for Firefox
        let reqPromise;
        try {
          reqPromise = api.permissions.request({ origins: GITHUB_ORIGINS });
        } catch {
          this.optAuto.checked = false;
          this.tokenBox.hidden = true;
          this.autoHint.textContent = 'Could not request GitHub host permissions';
          return;
        }

        Promise.resolve(reqPromise).then(async (granted) => {
          if (!granted) {
            this.optAuto.checked = false;
            this.tokenBox.hidden = true;
            this.autoHint.textContent = 'GitHub host permissions were not granted';
            return;
          }
          const next = await settingsApi.save({ enableGithubAutoRefresh: true });
          this.tokenBox.hidden = false;
          this.autoHint.textContent = 'Active · ETag auto-refresh + full .md source import';
          await this.tabBridge.syncSettingsToTab(next);
        });
        return;
      }

      settingsApi.save({ enableGithubAutoRefresh: false }).then(async (next) => {
        this.tokenBox.hidden = true;
        this.autoHint.textContent = 'Enables full .md source import & ETag auto-refresh on push';
        await this.tabBridge.syncSettingsToTab(next);
      });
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
