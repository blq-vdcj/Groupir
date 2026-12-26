(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, ensureBottomDock } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;

  class HandoffQuickTriggers {
    constructor(controller) {
      this.ctrl = controller;
      this.dockEl = null;
      this.outlineBtnEl = null;
      this.githubBtnEl = null;
      this.antigravityBtnEl = null;
    }

    hasActiveConversation() {
      if (sel.getCurrentConversationInfo()) return true;
      return Boolean(
        document.querySelector(
          'user-query, model-response, [data-test-id="user-query"], [data-test-id="model-response"]'
        )
      );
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
        const outlineApi = root.features?.outline;
        const forkApi = root.features?.forkChat;
        this.outlineBtnEl = outlineApi
          ? el(
              'button',
              {
                className: 'rgi-handoff-fab rgi-outline-fab',
                attrs: {
                  type: 'button',
                  title: 'Jump to Turn — chat outline (Alt+Shift+O)',
                  'aria-label': 'Jump to Turn chat outline',
                },
                events: { click: () => outlineApi.togglePopover() },
              },
              [svgIcon(UI_ICONS.checklist, 15)]
            )
          : null;

        this.forkBtnEl = forkApi
          ? el(
              'button',
              {
                className: 'rgi-handoff-fab rgi-outline-fab',
                attrs: {
                  type: 'button',
                  title: 'Fork / Continue in a fresh chat (Alt+Shift+F)',
                  'aria-label': 'Fork conversation into a new chat',
                },
                events: { click: () => forkApi.forkCurrentChat() },
              },
              [svgIcon(UI_ICONS.fork, 15)]
            )
          : null;

        this.githubBtnEl = ghApi
          ? el(
              'button',
              {
                className: 'rgi-handoff-fab rgi-github-fab',
                attrs: {
                  type: 'button',
                  title: 'Refresh GitHub repo (Shift+Click: edit · Alt+Click: full snapshot)',
                  'aria-label': 'Refresh GitHub repository in Gemini',
                },
                events: {
                  click: (e) => {
                    ghApi.refreshForCurrentChat({
                      configure: Boolean(e.shiftKey),
                      forceFull: Boolean(e.altKey),
                    });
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

        const segSep = () => el('span', { className: 'rgi-seg-sep', attrs: { 'aria-hidden': 'true' } });
        const dockChildren = [];
        if (this.outlineBtnEl) dockChildren.push(this.outlineBtnEl);
        if (this.forkBtnEl) {
          if (dockChildren.length) dockChildren.push(segSep());
          dockChildren.push(this.forkBtnEl);
        }
        if (this.githubBtnEl) {
          if (dockChildren.length) dockChildren.push(segSep());
          dockChildren.push(this.githubBtnEl);
        }
        if (dockChildren.length) dockChildren.push(segSep());
        dockChildren.push(this.antigravityBtnEl);

        this.dockEl = el(
          'div',
          {
            className: 'rgi-fab-dock',
            dataset: { rgiOwned: 'true' },
          },
          dockChildren
        );
      }

      if (this.githubBtnEl && ghApi) {
        const link = ghApi.getLinkForCurrentChat();
        this.githubBtnEl.classList.toggle('rgi-linked', Boolean(link));
        this.githubBtnEl.classList.toggle('rgi-spinning', Boolean(ghApi.isRefreshing));
        this.githubBtnEl.disabled = Boolean(ghApi.isRefreshing);
        this.githubBtnEl.title = link
          ? `Refresh GitHub: ${link.label} (Shift+Click: edit · Alt+Click: full snapshot)`
          : 'Link & refresh GitHub repo in Gemini';
      }

      const host = ensureBottomDock()?.dock || document.body;
      if (host && this.dockEl.parentElement !== host) {
        host.appendChild(this.dockEl);
      }
      this.dockEl.hidden = false;
    }

    syncAll() {
      this.syncFabVisibility();
    }
  }

  root.handoff = Object.assign(root.handoff || {}, { HandoffQuickTriggers });
})();
