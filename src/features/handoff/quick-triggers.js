(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;

  class HandoffQuickTriggers {
    constructor(controller) {
      this.ctrl = controller;
      this.fabEl = null;
    }

    hasActiveConversation() {
      if (sel.getCurrentConversationInfo()) return true;
      const turns = sel.extractConversationTurns();
      return turns.length > 0;
    }

    syncFabVisibility() {
      if (!sel.isGeminiAppPage()) {
        if (this.fabEl && this.fabEl.isConnected) this.fabEl.remove();
        return;
      }

      const showFab = this.hasActiveConversation() && !this.ctrl.isModalOpen();
      if (!showFab) {
        if (this.fabEl && this.fabEl.isConnected) {
          this.fabEl.hidden = true;
        }
        return;
      }

      if (!this.fabEl) {
        this.fabEl = el(
          'button',
          {
            className: 'rgi-handoff-fab',
            attrs: {
              type: 'button',
              title: 'Send this conversation to Antigravity (Alt+Shift+H)',
              'aria-label': 'Send this conversation to Antigravity',
            },
            dataset: { rgiOwned: 'true' },
            events: { click: () => this.ctrl.openModal() },
          },
          [
            svgIcon(UI_ICONS.spark, 15),
            el('span', { className: 'rgi-handoff-fab-label', text: 'Antigravity' }),
          ]
        );
      }

      if (!this.fabEl.isConnected && document.body) {
        document.body.appendChild(this.fabEl);
      }
      this.fabEl.hidden = false;
    }

    syncAll() {
      this.syncFabVisibility();
    }
  }

  root.handoff = Object.assign(root.handoff || {}, { HandoffQuickTriggers });
})();
