(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { showToast, syncTheme, log } = root.dom;
  const sel = root.selectors;
  const { CONSOLIDATE_PROMPT, buildHandoffModal } = root.handoff;

  class HandoffFeature {
    constructor() {
      this.mounted = false;
      this.modalEl = null;
      this._onKeyDown = this._onKeyDown.bind(this);
    }

    init() {
      if (this.mounted) return;
      this.mounted = true;
      document.addEventListener('keydown', this._onKeyDown, true);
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
          folderPath = foldersApi.getFolderPathLabel(folder.id);
          const effective = foldersApi.store?.getEffectiveInstructions?.(folder.id);
          if (effective?.text) folderInstructions = effective.text;
        }
      }

      this.closeModal();
      const { backdrop, focusInitial } = buildHandoffModal(this, {
        title,
        url: window.location.href,
        folderPath,
        folderInstructions,
        turns,
      });
      this.modalEl = backdrop;
      document.body.appendChild(backdrop);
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
  }

  root.features = root.features || {};
  root.features.handoff = new HandoffFeature();
})();
