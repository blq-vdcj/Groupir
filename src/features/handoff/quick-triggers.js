(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;

  class HandoffQuickTriggers {
    constructor(controller) {
      this.ctrl = controller;
      this.dockEl = null;
      this.githubBtnEl = null;
      this.antigravityBtnEl = null;
    }

    hasActiveConversation() {
      if (sel.getCurrentConversationInfo()) return true;
      const turns = sel.extractConversationTurns();
      return turns.length > 0;
    }

    syncFabVisibility() {
      if (!sel.isGeminiAppPage()) {
        if (this.dockEl && this.dockEl.isConnected) this.dockEl.remove();
        return;
      }

      const ghApi = root.features?.githubRefresh;
      const anyModalOpen = this.ctrl.isModalOpen() || Boolean(ghApi?.isModalOpen?.());
      const showDock = this.hasActiveConversation() && !anyModalOpen;

      if (!showDock) {
        if (this.dockEl && this.dockEl.isConnected) {
          this.dockEl.hidden = true;
        }
        return;
      }

      if (!this.dockEl) {
        this.githubBtnEl = ghApi
          ? el(
              'button',
              {
                className: 'rgi-handoff-fab rgi-github-fab',
                attrs: {
                  type: 'button',
                  title: 'Refresh GitHub repo in Gemini (Shift+Click to edit)',
                  'aria-label': 'Refresh GitHub repository in Gemini',
                },
                events: {
                  click: (e) => {
                    ghApi.refreshForCurrentChat({ configure: Boolean(e.shiftKey) });
                  },
                },
              },
              [
                svgIcon(UI_ICONS.refresh, 15),
                el('span', { className: 'rgi-handoff-fab-label', text: 'GitHub' }),
              ]
            )
          : null;

        this.antigravityBtnEl = el(
          'button',
          {
            className: 'rgi-handoff-fab',
            attrs: {
              type: 'button',
              title: 'Send this conversation to Antigravity (Alt+Shift+H)',
              'aria-label': 'Send this conversation to Antigravity',
            },
            events: { click: () => this.ctrl.openModal() },
          },
          [
            svgIcon(UI_ICONS.spark, 15),
            el('span', { className: 'rgi-handoff-fab-label', text: 'Antigravity' }),
          ]
        );

        this.dockEl = el(
          'div',
          {
            className: 'rgi-fab-dock',
            dataset: { rgiOwned: 'true' },
          },
          [this.githubBtnEl, this.antigravityBtnEl]
        );
      }

      if (this.githubBtnEl && ghApi) {
        const link = ghApi.getLinkForCurrentChat();
        this.githubBtnEl.classList.toggle('rgi-linked', Boolean(link));
        this.githubBtnEl.classList.toggle('rgi-spinning', Boolean(ghApi.isRefreshing));
        this.githubBtnEl.disabled = Boolean(ghApi.isRefreshing);
        this.githubBtnEl.title = link
          ? `Refresh GitHub: ${link.label} (Shift+Click to edit)`
          : 'Link & refresh GitHub repo in Gemini';
      }

      if (!this.dockEl.isConnected && document.body) {
        document.body.appendChild(this.dockEl);
      }
      this.dockEl.hidden = false;
    }

    syncAll() {
      this.syncFabVisibility();
    }
  }

  root.handoff = Object.assign(root.handoff || {}, { HandoffQuickTriggers });
})();
