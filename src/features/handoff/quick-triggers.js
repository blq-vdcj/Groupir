(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;

  class HandoffQuickTriggers {
    constructor(controller) {
      this.ctrl = controller;
      this.sidebarWrapEl = null;
      this.sidebarBtnEl = null;
      this.fabEl = null;
    }

    hasActiveConversation() {
      if (sel.getCurrentConversationInfo()) return true;
      const turns = sel.extractConversationTurns();
      return turns.length > 0;
    }

    ensureSidebarPill() {
      const sidebar = sel.findSidebarRoot();
      if (!sidebar) return;

      const sidebarWidth = sidebar.getBoundingClientRect().width;
      if (sidebarWidth > 0 && sidebarWidth < 150) {
        if (this.sidebarWrapEl && this.sidebarWrapEl.isConnected) {
          this.sidebarWrapEl.remove();
        }
        return;
      }

      const foldersSection = sidebar.querySelector('.rgi-folders-section[data-rgi-owned="true"]');
      const trashSection = sidebar.querySelector('.rgi-trash-section[data-rgi-owned="true"]');
      const recentHeader = sel.findRecentHeader(sidebar);
      const anchor =
        (foldersSection && foldersSection.parentNode && foldersSection) ||
        (trashSection && trashSection.parentNode && trashSection) ||
        (recentHeader && recentHeader.parentNode && recentHeader) ||
        null;

      if (!anchor || !anchor.parentNode) return;

      if (!this.sidebarWrapEl) {
        const btn = el(
          'button',
          {
            className: 'rgi-handoff-sidebar-btn',
            attrs: {
              type: 'button',
              title: 'Send active conversation to Antigravity (Alt+Shift+H)',
              'aria-label': 'Send to Antigravity',
            },
            events: { click: () => this.ctrl.openModal() },
          },
          [
            svgIcon(UI_ICONS.spark, 15),
            el('span', { className: 'rgi-handoff-sidebar-label', text: 'Send to Antigravity' }),
          ]
        );
        this.sidebarBtnEl = btn;
        this.sidebarWrapEl = el(
          'div',
          { className: 'rgi-handoff-sidebar-wrap', dataset: { rgiOwned: 'true' } },
          [btn]
        );
      }

      const alreadyInPlace =
        this.sidebarWrapEl.parentNode === anchor.parentNode &&
        this.sidebarWrapEl.nextElementSibling === anchor;

      if (!alreadyInPlace) {
        anchor.parentNode.insertBefore(this.sidebarWrapEl, anchor);
      }

      if (this.sidebarBtnEl) {
        this.sidebarBtnEl.classList.toggle('rgi-ready', this.hasActiveConversation());
      }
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
      this.ensureSidebarPill();
      this.syncFabVisibility();
    }
  }

  root.handoff = Object.assign(root.handoff || {}, { HandoffQuickTriggers });
})();
