(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { hasExternalMutations, showToast, syncTheme, log } = root.dom;
  const sel = root.selectors;
  const { CONSOLIDATE_PROMPT, PATCH_PREPARE_PROMPT, buildHandoffModal, HandoffQuickTriggers } =
    root.handoff;

  class HandoffFeature {
    constructor() {
      this.mounted = false;
      this.modalEl = null;
      this.triggers = new HandoffQuickTriggers(this);
      this.observer = null;
      this.syncTimer = null;
      this._onKeyDown = this._onKeyDown.bind(this);
      this._onMutations = this._onMutations.bind(this);
    }

    init() {
      if (this.mounted) return;
      this.mounted = true;
      document.addEventListener('keydown', this._onKeyDown, true);
      this.observer = new MutationObserver(this._onMutations);
      if (document.body) {
        this.observer.observe(document.body, { childList: true, subtree: true });
      }
      this.syncUI();
      log('debug', 'HandoffFeature initialized');
    }

    isModalOpen() {
      return Boolean(this.modalEl && this.modalEl.isConnected);
    }

    closeModal() {
      if (this.modalEl && this.modalEl.isConnected) {
        this.modalEl.remove();
      }
      this.modalEl = null;
      this.triggers.syncFabVisibility();
    }

    onRouteChange() {
      this.scheduleSync();
    }

    scheduleSync() {
      if (!this.mounted || this.syncTimer) return;
      this.syncTimer = setTimeout(() => {
        this.syncTimer = null;
        this.syncUI();
      }, 180);
    }

    _onMutations(mutations) {
      if (root.isBulkOperationActive) return;
      if (hasExternalMutations(mutations, sel.isOwnedByExtension)) {
        this.scheduleSync();
      }
    }

    syncUI() {
      if (!sel.isGeminiAppPage()) return;
      syncTheme();
      this.triggers.syncAll();
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (event.key === 'Escape' && this.isModalOpen()) {
        event.preventDefault();
        this.closeModal();
        return;
      }

      if (
        event.altKey &&
        event.shiftKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        event.key.toLowerCase() === 'h'
      ) {
        const active = document.activeElement;
        const isTyping =
          active &&
          (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable);
        if (!isTyping && sel.isGeminiAppPage()) {
          event.preventDefault();
          this.openModal();
        }
      }
    }

    openModal() {
      if (!sel.isGeminiAppPage()) return;
      syncTheme();

      const turns = sel.extractConversationTurns();
      if (turns.length === 0) {
        showToast('Open a Gemini conversation with at least one message first.', 'info');
        return;
      }

      const title = sel.getActiveChatTitle(turns);
      const curInfo = sel.getCurrentConversationInfo();
      const foldersApi = root.features?.folders;

      let folderPath = '';
      let folderInstructions = '';
      if (curInfo && foldersApi?.isEnabled?.()) {
        const folder = foldersApi.getFolderInfoForConversation(curInfo.id);
        if (folder) {
          folderPath = foldersApi.getFolderPathLabel(folder.folderId);
          const effective = foldersApi.store?.getEffectiveInstructions?.(folder.folderId);
          if (effective?.text) folderInstructions = effective.text;
        }
      }

      const githubLink = root.features?.githubRefresh?.getLinkForCurrentChat?.() || null;

      this.closeModal();
      const { backdrop, focusInitial } = buildHandoffModal(this, {
        title,
        url: window.location.href,
        folderPath,
        folderInstructions,
        turns,
        githubLink,
      });
      this.modalEl = backdrop;
      document.body.appendChild(backdrop);
      this.triggers.syncFabVisibility();
      focusInitial();
    }

    insertConsolidatePrompt() {
      this.closeModal();
      const ok = sel.fillPromptEditor(CONSOLIDATE_PROMPT);
      if (ok) {
        showToast(
          'Consolidation prompt inserted — send it, then open Send to Antigravity (Alt+Shift+H).',
          'info',
          4800
        );
      } else {
        showToast('Could not locate the Gemini prompt box.', 'error');
      }
    }

    insertPatchPrompt() {
      this.closeModal();
      const ok = sel.fillPromptEditor(PATCH_PREPARE_PROMPT);
      if (ok) {
        showToast(
          'Patch prompt inserted — send it, then export Code Patch (Alt+Shift+H).',
          'info',
          4800
        );
      } else {
        showToast('Could not locate the Gemini prompt box.', 'error');
      }
    }
  }

  root.features = root.features || {};
  root.features.handoff = new HandoffFeature();
})();
