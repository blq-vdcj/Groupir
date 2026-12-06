(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, showToast, syncTheme, log } = root.dom;
  const sel = root.selectors;
  const { TagsStore, buildTagsModal } = root.tags;

  class TagsFeature {
    constructor() {
      this.store = new TagsStore();
      this.mounted = false;
      this.modalEl = null;
      this._onKeyDown = this._onKeyDown.bind(this);
    }

    async init() {
      if (this.mounted) return;
      this.mounted = true;
      await this.store.load();
      document.addEventListener('keydown', this._onKeyDown, true);
      log('debug', 'TagsFeature initialized');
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

    getTagsForChat(convKey) {
      return this.store.getTagsForChat(convKey);
    }

    async toggleTagOnChat(convKey, tag) {
      this.store.toggleTag(convKey, tag);
      await this.store.save();
    }

    openModal() {
      if (!sel.isGeminiAppPage()) return;
      const cur = sel.getCurrentConversationInfo();
      const convKey = cur ? canonicalKey(cur.id) : null;
      if (!convKey) {
        showToast('Open a saved Gemini conversation to manage its tags.', 'info');
        return;
      }
      syncTheme();
      this.closeModal();
      const title = sel.getActiveChatTitle();
      const { backdrop, focusInitial } = buildTagsModal(this, { convKey, title });
      this.modalEl = backdrop;
      document.body.appendChild(backdrop);
      focusInitial();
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
        event.key.toLowerCase() === 't'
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
  root.features.tags = new TagsFeature();
})();
