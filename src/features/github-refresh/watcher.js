(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { showToast, log } = root.dom;
  const sel = root.selectors;
  const { GITHUB_URL_RE } = root.githubImport;

  const POLL_INTERVAL_MS = 45000;
  const FOCUS_DEBOUNCE_MS = 450;

  function splitOwnerRepo(repoUrl) {
    const m = String(repoUrl || '').trim().match(GITHUB_URL_RE);
    if (!m) return null;
    return { owner: m[1], repo: m[2].replace(/\.git$/i, '') };
  }

  class GithubCommitWatcher {
    constructor(controller) {
      this.ctrl = controller;
      this.enabled = false;
      this.intervalId = null;
      this.focusTimer = null;
      this.checking = false;
      this.warnedErrorKey = null;

      this._onVisibilityChange = this._onVisibilityChange.bind(this);
      this._onWindowFocus = this._onWindowFocus.bind(this);
    }

    init(enabled) {
      document.addEventListener('visibilitychange', this._onVisibilityChange);
      window.addEventListener('focus', this._onWindowFocus);
      this.setEnabled(enabled);
    }

    setEnabled(enabled) {
      const next = Boolean(enabled);
      if (this.enabled === next) return;
      this.enabled = next;
      this.warnedErrorKey = null;

      if (this.intervalId !== null) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
      if (this.focusTimer !== null) {
        clearTimeout(this.focusTimer);
        this.focusTimer = null;
      }

      if (this.enabled) {
        this.intervalId = setInterval(() => {
          if (!document.hidden) this.checkNow();
        }, POLL_INTERVAL_MS);
        this.scheduleQuickCheck();
      }
    }

    onRouteChange() {
      if (this.enabled) this.scheduleQuickCheck();
    }

    _onVisibilityChange() {
      if (this.enabled && !document.hidden) {
        this.scheduleQuickCheck();
      }
    }

    _onWindowFocus() {
      if (this.enabled && !document.hidden) {
        this.scheduleQuickCheck();
      }
    }

    scheduleQuickCheck() {
      if (!this.enabled || this.focusTimer !== null) return;
      this.focusTimer = setTimeout(() => {
        this.focusTimer = null;
        this.checkNow();
      }, FOCUS_DEBOUNCE_MS);
    }

    async checkNow() {
      if (!this.enabled || this.checking || document.hidden) return;
      if (root.isBulkOperationActive || this.ctrl.isRefreshing || !sel.isGeminiAppPage()) return;

      const link = this.ctrl.getLinkForCurrentChat();
      if (!link) return;

      const parsed = splitOwnerRepo(link.repoUrl);
      const api = root.extApi;
      if (!parsed || !api?.runtime?.sendMessage) return;

      this.checking = true;
      try {
        const res = await api.runtime.sendMessage({
          type: 'RGI_GITHUB_CHECK_COMMIT',
          owner: parsed.owner,
          repo: parsed.repo,
          branch: link.branch || '',
          etag: link.lastEtag || '',
        });

        if (!res || !res.ok) {
          this._handleCheckError(res, link);
          return;
        }

        this.warnedErrorKey = null;
        if (res.unchanged) return;

        const prevSha = link.lastSha || '';
        const newSha = res.sha || '';
        if (!newSha) return;

        this.ctrl.store.updateCommitState(link.repoUrl, link.branch || '', {
          sha: newSha,
          etag: res.etag || '',
        });
        await this.ctrl.store.save();

        if (!prevSha) {
          log('debug', 'Recorded baseline GitHub commit:', link.label, newSha.slice(0, 7));
          return;
        }

        if (prevSha !== newSha) {
          const shortSha = newSha.slice(0, 7);
          log('debug', 'New GitHub commit detected:', link.label, shortSha);
          await this.ctrl.triggerAutoRefresh(link, shortSha);
        }
      } catch (err) {
        log('debug', 'GitHub commit check failed:', err);
      } finally {
        this.checking = false;
      }
    }

    _handleCheckError(res, link) {
      const reason = res?.reason || 'unknown';
      const errKey = `${link.label}:${reason}`;
      if (this.warnedErrorKey === errKey) return;
      this.warnedErrorKey = errKey;

      if (reason === 'not_found_or_private') {
        showToast(
          `GitHub Auto-Refresh: "${link.label}" is private or not found — add a read-only token in Groupir popup.`,
          'info',
          5200
        );
      } else if (reason === 'invalid_token') {
        showToast(
          'GitHub Auto-Refresh: your GitHub token was rejected (401). Update it in the Groupir popup.',
          'error',
          5200
        );
      } else if (reason === 'permission_missing') {
        log('debug', 'GitHub API host permission not granted yet.');
      }
    }
  }

  root.githubRefresh = Object.assign(root.githubRefresh || {}, { GithubCommitWatcher });
})();
