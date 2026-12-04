(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, showToast, syncTheme, log } = root.dom;
  const sel = root.selectors;
  const { GITHUB_URL_RE, findGithubDialogElements, runNativeGithubImport } = root.githubImport;
  const { GithubLinksStore, GithubCommitWatcher, buildGithubLinkModal } = root.githubRefresh;

  class GithubRefreshFeature {
    constructor() {
      this.store = new GithubLinksStore();
      this.watcher = new GithubCommitWatcher(this);
      this.settings = { ...root.settings.DEFAULTS };
      this.mounted = false;
      this.isRefreshing = false;
      this.modalEl = null;

      this._onCaptureDialogSubmit = this._onCaptureDialogSubmit.bind(this);
      this._onKeyDown = this._onKeyDown.bind(this);
    }

    async init(initialSettings = {}) {
      if (this.mounted) return;
      this.mounted = true;
      this.settings = { ...this.settings, ...initialSettings };
      await this.store.load();
      document.addEventListener('click', this._onCaptureDialogSubmit, true);
      document.addEventListener('keydown', this._onKeyDown, true);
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

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (event.key === 'Escape' && this.isModalOpen()) {
        event.preventDefault();
        this.closeModal();
        return;
      }
      if (event.key === 'Enter' && !this.isRefreshing) {
        this._tryCaptureFromNativeDialog(event.target);
      }
    }

    _onCaptureDialogSubmit(event) {
      if (!event.isTrusted || this.isRefreshing) return;
      this._tryCaptureFromNativeDialog(event.target);
    }

    _tryCaptureFromNativeDialog(target) {
      if (!(target instanceof Element) || sel.isOwnedByExtension(target)) return;
      const dlgParts = findGithubDialogElements();
      if (!dlgParts || !dlgParts.dialog.contains(target)) return;

      const clickedSubmit =
        target === dlgParts.submitBtn ||
        dlgParts.submitBtn.contains(target) ||
        target === dlgParts.urlInput ||
        target === dlgParts.branchInput;
      if (!clickedSubmit) return;

      const repoUrl = String(dlgParts.urlInput.value || '').trim();
      if (!GITHUB_URL_RE.test(repoUrl)) return;
      const branch = dlgParts.branchInput ? String(dlgParts.branchInput.value || '').trim() : '';

      this._rememberActiveImport({ repoUrl, branch });
    }

    async _rememberActiveImport({ repoUrl, branch = '' }) {
      const curInfo = sel.getCurrentConversationInfo();
      const convKey = curInfo ? canonicalKey(curInfo.id) : null;
      const foldersApi = root.features?.folders;
      const folderInfo =
        curInfo && foldersApi?.isEnabled?.()
          ? foldersApi.getFolderInfoForConversation(curInfo.id)
          : null;

      let changed = false;
      if (convKey) {
        this.store.setChatLink(convKey, { repoUrl, branch });
        changed = true;
      }
      if (folderInfo?.folderId) {
        this.store.setFolderLink(folderInfo.folderId, { repoUrl, branch });
        changed = true;
      }
      if (changed) {
        await this.store.save();
        this._notifyUI();
      }
    }

    _notifyUI() {
      root.features?.folders?.renderSection?.();
      root.features?.handoff?.triggers?.syncFabVisibility?.();
    }

    getLinkForFolder(folderId) {
      const foldersStore = root.features?.folders?.store || null;
      return this.store.resolveEffectiveFolderLink(folderId, foldersStore);
    }

    getLinkForCurrentChat() {
      const curInfo = sel.getCurrentConversationInfo();
      const convKey = curInfo ? canonicalKey(curInfo.id) : null;
      const foldersApi = root.features?.folders;
      const folderInfo =
        curInfo && foldersApi?.isEnabled?.()
          ? foldersApi.getFolderInfoForConversation(curInfo.id)
          : null;
      return this.store.resolveForContext({
        convKey,
        folderId: folderInfo?.folderId || null,
        foldersStore: foldersApi?.store || null,
      });
    }

    async setLinkForCurrentChat({ repoUrl, branch = '' }) {
      const cleanUrl = String(repoUrl || '').trim();
      if (!GITHUB_URL_RE.test(cleanUrl)) {
        return { ok: false, error: 'Invalid GitHub URL (https://github.com/owner/repo).' };
      }
      const curInfo = sel.getCurrentConversationInfo();
      const convKey = curInfo ? canonicalKey(curInfo.id) : null;
      const foldersApi = root.features?.folders;
      const folderInfo =
        curInfo && foldersApi?.isEnabled?.()
          ? foldersApi.getFolderInfoForConversation(curInfo.id)
          : null;

      let saved = null;
      if (convKey) {
        saved = this.store.setChatLink(convKey, { repoUrl: cleanUrl, branch });
      }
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
      const curInfo = sel.getCurrentConversationInfo();
      const convKey = curInfo ? canonicalKey(curInfo.id) : null;
      const foldersApi = root.features?.folders;
      const folderInfo =
        curInfo && foldersApi?.isEnabled?.()
          ? foldersApi.getFolderInfoForConversation(curInfo.id)
          : null;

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

    async _executeRefresh(link, { toastMessage = '' } = {}) {
      if (this.isRefreshing) return;
      this.isRefreshing = true;
      this._notifyUI();

      try {
        showToast(toastMessage || `Refreshing GitHub repo "${link.label}"…`, 'info', 2500);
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

    async refreshForFolder(folderId, { configure = false } = {}) {
      if (!sel.isGeminiAppPage() || this.isRefreshing) return;
      const foldersApi = root.features?.folders;
      const folder = foldersApi?.getFolderById?.(folderId);
      if (!folder) return;

      const existing = this.getLinkForFolder(folderId);
      if (existing && !configure) {
        await this._executeRefresh(existing);
        return;
      }

      syncTheme();
      this.closeModal();
      const { backdrop, focusInitial } = buildGithubLinkModal(this, {
        title: `GitHub link · ${folder.name}`,
        subtitle: 'Linked repository for 1-click refresh in Gemini chats.',
        existing,
        onSave: async ({ repoUrl, branch }) => {
          const saved = this.store.setFolderLink(folderId, { repoUrl, branch });
          const curInfo = sel.getCurrentConversationInfo();
          if (curInfo) {
            this.store.setChatLink(canonicalKey(curInfo.id), { repoUrl, branch });
          }
          await this.store.save();
          this.closeModal();
          this._notifyUI();
          if (saved) await this._executeRefresh(saved);
        },
        onUnlink: async () => {
          this.store.removeFolderLink(folderId);
          await this.store.save();
          this.closeModal();
          this._notifyUI();
          showToast(`Removed GitHub link from "${folder.name}".`, 'info');
        },
      });
      this.modalEl = backdrop;
      document.body.appendChild(backdrop);
      root.features?.handoff?.triggers?.syncFabVisibility?.();
      focusInitial();
    }

    async refreshForCurrentChat({ configure = false } = {}) {
      if (!sel.isGeminiAppPage() || this.isRefreshing) return;
      const existing = this.getLinkForCurrentChat();
      if (existing && !configure) {
        await this._executeRefresh(existing);
        return;
      }

      const curInfo = sel.getCurrentConversationInfo();
      const convKey = curInfo ? canonicalKey(curInfo.id) : null;
      const foldersApi = root.features?.folders;
      const folderInfo =
        curInfo && foldersApi?.isEnabled?.()
          ? foldersApi.getFolderInfoForConversation(curInfo.id)
          : null;

      syncTheme();
      this.closeModal();
      const { backdrop, focusInitial } = buildGithubLinkModal(this, {
        title: existing ? 'Edit GitHub link' : 'Link GitHub repository',
        subtitle: folderInfo
          ? `Linked to this chat & folder "${folderInfo.folderName}".`
          : '1-click refresh for Gemini\'s native GitHub code import.',
        existing,
        onSave: async ({ repoUrl, branch }) => {
          let saved = null;
          if (convKey) {
            saved = this.store.setChatLink(convKey, { repoUrl, branch });
          }
          if (folderInfo?.folderId) {
            saved = this.store.setFolderLink(folderInfo.folderId, { repoUrl, branch }) || saved;
          }
          await this.store.save();
          this.closeModal();
          this._notifyUI();
          if (saved) {
            await this._executeRefresh(saved);
          } else {
            await this._executeRefresh({
              repoUrl,
              branch,
              label: root.githubImport.parseGithubRepoLabel(repoUrl),
            });
          }
        },
        onUnlink: async () => {
          if (convKey) this.store.removeChatLink(convKey);
          if (folderInfo?.folderId) this.store.removeFolderLink(folderInfo.folderId);
          await this.store.save();
          this.closeModal();
          this._notifyUI();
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
