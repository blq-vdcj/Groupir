(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const api = root.extApi || (typeof browser !== 'undefined' ? browser : chrome);
  const { canonicalKey, showToast, syncTheme, log } = root.dom;
  const sel = root.selectors;
  const {
    GITHUB_URL_RE,
    parseGithubRepoLabel,
    runNativeGithubImport,
    attachTextFileToPrompt,
  } = root.githubImport;
  const { GithubLinksStore, GithubCommitWatcher, GithubDialogCapture, buildGithubLinkModal } =
    root.githubRefresh;

  class GithubRefreshFeature {
    constructor() {
      this.store = new GithubLinksStore();
      this.watcher = new GithubCommitWatcher(this);
      this.capture = new GithubDialogCapture(this);
      this.settings = { ...root.settings.DEFAULTS };
      this.mounted = false;
      this.isRefreshing = false;
      this.modalEl = null;
      this.refreshedChats = new Set();
    }

    async init(initialSettings = {}) {
      if (this.mounted) return;
      this.mounted = true;
      this.settings = { ...this.settings, ...initialSettings };
      await this.store.load();
      this.capture.init();
      this.watcher.init(this.settings.enableGithubAutoRefresh);
      log('debug', 'GithubRefreshFeature initialized');
    }

    updateSettings(nextSettings) {
      this.settings = { ...this.settings, ...nextSettings };
      this.watcher.setEnabled(this.settings.enableGithubAutoRefresh);
    }

    onRouteChange() {
      this.watcher.onRouteChange();
    }

    isModalOpen() {
      return Boolean(this.modalEl && this.modalEl.isConnected);
    }

    closeModal() {
      if (this.modalEl && this.modalEl.isConnected) {
        this.modalEl.remove();
      }
      this.modalEl = null;
      root.features?.handoff?.triggers?.syncFabVisibility?.();
    }

    _notifyUI() {
      root.features?.folders?.renderSection?.();
      root.features?.handoff?.triggers?.syncFabVisibility?.();
    }

    _getActiveContext() {
      const curInfo = sel.getCurrentConversationInfo();
      const convKey = curInfo ? canonicalKey(curInfo.id) : null;
      const foldersApi = root.features?.folders;
      const folderInfo =
        curInfo && foldersApi?.isEnabled?.()
          ? foldersApi.getFolderInfoForConversation(curInfo.id)
          : null;
      return { convKey, folderInfo, foldersStore: foldersApi?.store || null };
    }

    getLinkForCurrentChat() {
      const { convKey, folderInfo, foldersStore } = this._getActiveContext();
      return this.store.resolveForContext({
        convKey,
        folderId: folderInfo?.folderId || null,
        foldersStore,
      });
    }

    async setLinkForCurrentChat({ repoUrl, branch = '' }) {
      const cleanUrl = String(repoUrl || '').trim();
      if (!GITHUB_URL_RE.test(cleanUrl)) {
        return { ok: false, error: 'Invalid GitHub URL (https://github.com/owner/repo).' };
      }
      const { convKey, folderInfo } = this._getActiveContext();

      let saved = null;
      if (convKey) saved = this.store.setChatLink(convKey, { repoUrl: cleanUrl, branch });
      if (folderInfo?.folderId) {
        saved = this.store.setFolderLink(folderInfo.folderId, { repoUrl: cleanUrl, branch }) || saved;
      }
      await this.store.save();
      this._notifyUI();
      if (this.settings.enableGithubAutoRefresh) {
        this.watcher.scheduleQuickCheck();
      }
      return { ok: true, link: saved || this.getLinkForCurrentChat() };
    }

    async clearLinkForCurrentChat() {
      const { convKey, folderInfo } = this._getActiveContext();
      if (convKey) this.store.removeChatLink(convKey);
      if (folderInfo?.folderId) this.store.removeFolderLink(folderInfo.folderId);
      await this.store.save();
      this._notifyUI();
      return { ok: true, link: null };
    }

    async triggerAutoRefresh(link, shortSha = '') {
      await this._executeRefresh(link, {
        toastMessage: shortSha
          ? `New commit (${shortSha}) on "${link.label}" — refreshing…`
          : `New commit on "${link.label}" — refreshing…`,
      });
    }

    async _tryDirectCodebaseImport(link, { preferDiff = false } = {}) {
      if (!api?.runtime?.sendMessage) return { ok: false, reason: 'no_runtime' };
      const match = String(link?.repoUrl || '').match(GITHUB_URL_RE);
      if (!match) return { ok: false, reason: 'invalid_repo' };
      const owner = match[1];
      const repo = match[2].replace(/\.git$/i, '');

      const targets = preferDiff ? ['DIFF.md', 'CODEBASE.md'] : ['CODEBASE.md'];
      let resp = null;
      for (const targetFile of targets) {
        try {
          resp = await api.runtime.sendMessage({
            type: 'RGI_GITHUB_FETCH_CODEBASE',
            owner,
            repo,
            branch: link.branch || 'gemini',
            targetFile,
          });
        } catch {
          return { ok: false, reason: 'runtime_error' };
        }
        if (resp && resp.ok && resp.markdown) break;
        if (resp?.reason !== 'not_found') break;
      }

      if (!resp || !resp.ok || !resp.markdown) {
        return { ok: false, reason: resp?.reason || 'fetch_failed', error: resp?.error || '' };
      }

      const filename = resp.filename || 'CODEBASE.md';
      const attached = await attachTextFileToPrompt({
        filename,
        content: resp.markdown,
      });
      if (attached.ok) {
        return {
          ok: true,
          mode: 'attached',
          isDiff: filename === 'DIFF.md',
          filename,
          fileCount: attached.fileCount || 1,
          kb: Math.max(1, Math.round((resp.byteLength || 0) / 1024)),
        };
      }

      if (root.handoff?.downloadTextFile) {
        const parts = Array.isArray(attached.chunks) && attached.chunks.length
          ? attached.chunks
          : [{ filename, content: resp.markdown }];
        for (const part of parts) {
          root.handoff.downloadTextFile(part.filename, part.content);
        }
        return {
          ok: true,
          mode: 'downloaded',
          isDiff: filename === 'DIFF.md',
          filename,
          fileCount: parts.length,
          kb: Math.max(1, Math.round((resp.byteLength || 0) / 1024)),
        };
      }

      return { ok: false, reason: 'attach_failed', error: attached.error || '' };
    }

    async _executeRefresh(link, { toastMessage = '', forceFull = false } = {}) {
      if (this.isRefreshing) return;
      this.isRefreshing = true;
      this._notifyUI();

      try {
        const { convKey } = this._getActiveContext();
        const preferDiff = Boolean(!forceFull && convKey && this.refreshedChats.has(convKey));
        showToast(toastMessage || `Refreshing GitHub repo "${link.label}"…`, 'info', 2500);
        const direct = await this._tryDirectCodebaseImport(link, { preferDiff });
        if (direct.ok) {
          if (convKey) this.refreshedChats.add(convKey);
          const partInfo =
            direct.fileCount > 1
              ? `${direct.fileCount} parts (${direct.kb} KB total)`
              : `"${direct.filename}" (${direct.kb} KB)`;
          const suffix = direct.isDiff
            ? 'Diff-Only update (Alt+Click for full snapshot).'
            : '100% readable by Gemini.';
          const msg =
            direct.mode === 'attached'
              ? `Attached ${partInfo} — ${suffix}`
              : `Downloaded ${partInfo} — drop into Gemini's prompt.`;
          showToast(msg, 'success', 4200);
          if (this.settings.enableGithubAutoRefresh) {
            this.watcher.scheduleQuickCheck();
          }
          return;
        }

        log('warn', 'CODEBASE.md direct import unavailable:', direct.reason, direct.error || '');
        if (direct.reason === 'permission_missing') {
          showToast(
            'Enable "Auto-refresh on push" in the Groupir popup to fetch CODEBASE.md without ZIP.',
            'info',
            5000
          );
          return;
        }
        if (direct.reason !== 'not_found') {
          showToast(
            `Could not fetch CODEBASE.md (${direct.reason}). Check repo URL or GitHub token.`,
            'error',
            4800
          );
          return;
        }

        const res = await runNativeGithubImport(link);
        if (res.ok) {
          showToast(`Refreshed GitHub repo "${res.label}".`, 'success', 3200);
          if (this.settings.enableGithubAutoRefresh) {
            this.watcher.scheduleQuickCheck();
          }
        } else {
          showToast(res.error || 'Could not refresh GitHub import.', 'error', 4600);
        }
      } finally {
        this.isRefreshing = false;
        this._notifyUI();
      }
    }

    async refreshForCurrentChat({ configure = false, forceFull = false } = {}) {
      if (!sel.isGeminiAppPage() || this.isRefreshing) return;
      const existing = this.getLinkForCurrentChat();
      if (existing && !configure) {
        await this._executeRefresh(existing, { forceFull });
        return;
      }

      const { folderInfo } = this._getActiveContext();
      syncTheme();
      this.closeModal();
      const { backdrop, focusInitial } = buildGithubLinkModal(this, {
        title: existing ? 'Edit GitHub link' : 'Link GitHub repository',
        subtitle: folderInfo
          ? `Linked to this chat & folder "${folderInfo.folderName}".`
          : '1-click refresh for Gemini\'s native GitHub code import.',
        existing,
        onSave: async ({ repoUrl, branch }) => {
          const res = await this.setLinkForCurrentChat({ repoUrl, branch });
          this.closeModal();
          const target = res.link || { repoUrl, branch, label: parseGithubRepoLabel(repoUrl) };
          await this._executeRefresh(target);
        },
        onUnlink: async () => {
          await this.clearLinkForCurrentChat();
          this.closeModal();
          showToast('Removed saved GitHub link.', 'info');
        },
      });
      this.modalEl = backdrop;
      document.body.appendChild(backdrop);
      root.features?.handoff?.triggers?.syncFabVisibility?.();
      focusInitial();
    }
  }

  root.features = root.features || {};
  root.features.githubRefresh = new GithubRefreshFeature();
})();
