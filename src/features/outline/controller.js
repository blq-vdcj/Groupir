(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, showToast, syncTheme, log } = root.dom;
  const sel = root.selectors;
  const UI_ICONS = root.icons.UI;

  class OutlineFeature {
    constructor() {
      this.mounted = false;
      this.popoverEl = null;
      this.previousFocus = null;
      this.highlightTimer = null;
      this._onKeyDown = this._onKeyDown.bind(this);
      this._onDocClick = this._onDocClick.bind(this);
    }

    init() {
      if (this.mounted) return;
      this.mounted = true;
      document.addEventListener('keydown', this._onKeyDown, true);
      document.addEventListener('click', this._onDocClick, true);
      log('debug', 'OutlineFeature initialized');
    }

    isOpen() {
      return Boolean(this.popoverEl && this.popoverEl.isConnected);
    }

    close() {
      const wasOpen = this.isOpen();
      if (wasOpen) {
        this.popoverEl.remove();
      }
      this.popoverEl = null;
      if (wasOpen && this.previousFocus && this.previousFocus.isConnected && typeof this.previousFocus.focus === 'function') {
        try {
          this.previousFocus.focus({ preventScroll: true });
        } catch {
          // Ignore focus restore error
        }
      }
      this.previousFocus = null;
    }

    onRouteChange() {
      this.close();
    }

    togglePopover() {
      if (this.isOpen()) {
        this.close();
      } else {
        this.openPopover();
      }
    }

    _jumpToElement(node) {
      if (!node || !node.isConnected) return;
      node.scrollIntoView({ behavior: 'smooth', block: 'center' });
      node.classList.add('rgi-turn-highlight');
      if (this.highlightTimer) clearTimeout(this.highlightTimer);
      this.highlightTimer = setTimeout(() => {
        if (node.isConnected) node.classList.remove('rgi-turn-highlight');
      }, 1500);
    }

    openPopover() {
      if (!sel.isGeminiAppPage()) return;
      syncTheme();

      const turns = sel.extractConversationTurns().filter((t) => t.role === 'user');
      if (turns.length === 0) {
        showToast('No user messages found in the active chat.', 'info');
        return;
      }

      this.close();
      this.previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;

      const list = el('div', { className: 'rgi-outline-list rgi-scroll-list' });
      turns.forEach((turn, idx) => {
        list.appendChild(
          el(
            'button',
            {
              className: 'rgi-outline-row',
              attrs: { type: 'button', title: turn.preview },
              events: {
                click: () => {
                  this._jumpToElement(turn.element);
                  this.close();
                },
              },
            },
            [
              el('span', { className: 'rgi-outline-num', text: String(idx + 1) }),
              el('span', { className: 'rgi-outline-text', text: turn.preview }),
            ]
          )
        );
      });

      this.popoverEl = el(
        'section',
        {
          className: 'rgi-panel rgi-outline-popover',
          dataset: { rgiOwned: 'true' },
          attrs: { role: 'dialog', 'aria-label': 'Jump to Turn' },
        },
        [
          el('div', { className: 'rgi-outline-head' }, [
            el('span', { className: 'rgi-outline-title', text: `Jump to Turn (${turns.length})` }),
            el(
              'button',
              {
                className: 'rgi-icon-btn rgi-icon-btn-sm',
                attrs: { type: 'button', 'aria-label': 'Close outline' },
                events: { click: () => this.close() },
              },
              [svgIcon(UI_ICONS.close, 14)]
            ),
          ]),
          list,
          el('div', { className: 'rgi-outline-foot', text: 'Shortcut: Alt+Shift+O' }),
        ]
      );

      document.body.appendChild(this.popoverEl);
      const firstRow = list.querySelector('.rgi-outline-row');
      if (firstRow) firstRow.focus({ preventScroll: true });
    }

    _onDocClick(event) {
      if (!this.isOpen()) return;
      const target = event.target;
      if (target instanceof Node && this.popoverEl.contains(target)) return;
      if (target instanceof Element && target.closest('.rgi-outline-fab')) return;
      this.close();
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (event.key === 'Escape' && this.isOpen()) {
        event.preventDefault();
        event.stopImmediatePropagation();
        this.close();
        return;
      }
      if (
        event.altKey &&
        event.shiftKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        event.key.toLowerCase() === 'o'
      ) {
        const active = document.activeElement;
        const isTyping =
          active &&
          (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable);
        if (!isTyping && sel.isGeminiAppPage()) {
          event.preventDefault();
          this.togglePopover();
        }
      }
    }
  }

  root.features = root.features || {};
  root.features.outline = new OutlineFeature();
})();
