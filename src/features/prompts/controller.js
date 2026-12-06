(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { showToast, syncTheme, log } = root.dom;
  const sel = root.selectors;
  const { PromptsStore, buildPromptsModal } = root.prompts;

  class PromptsFeature {
    constructor() {
      this.store = new PromptsStore();
      this.mounted = false;
      this.modalEl = null;
      this._onKeyDown = this._onKeyDown.bind(this);
    }

    async init() {
      if (this.mounted) return;
      this.mounted = true;
      await this.store.load();
      document.addEventListener('keydown', this._onKeyDown, true);
      log('debug', 'PromptsFeature initialized');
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

    openModal() {
      if (!sel.isGeminiAppPage()) return;
      syncTheme();
      this.closeModal();
      const { backdrop, focusInitial } = buildPromptsModal(this);
      this.modalEl = backdrop;
      document.body.appendChild(backdrop);
      focusInitial();
    }

    insertPrompt(id) {
      const item = this.store.getById(id);
      if (!item) return false;
      this.closeModal();
      const ok = sel.fillPromptEditor(item.body);
      if (ok) {
        showToast(`Inserted prompt "${item.title}".`, 'success', 2600);
      } else {
        showToast('Could not locate the Gemini prompt box.', 'error');
      }
      return ok;
    }

    async savePrompt({ id = '', title, category = 'General', body }) {
      const saved = this.store.upsert({ id, title, category, body });
      if (!saved) {
        showToast('Please enter both a title and prompt text.', 'error');
        return false;
      }
      await this.store.save();
      showToast(`Saved prompt "${saved.title}".`, 'success', 2400);
      return true;
    }

    async deletePrompt(id) {
      if (this.store.remove(id)) {
        await this.store.save();
        showToast('Prompt snippet deleted.', 'info', 2200);
      }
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
        event.key.toLowerCase() === 'p'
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
  }

  root.features = root.features || {};
  root.features.prompts = new PromptsFeature();
})();
