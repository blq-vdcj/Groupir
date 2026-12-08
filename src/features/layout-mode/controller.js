(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, showToast, log } = root.dom;
  const sel = root.selectors;

  const WIDTH_MODES = ['standard', 'wide', 'full'];
  const WIDTH_LABELS = { standard: 'Standard', wide: 'Wide', full: 'Full width' };

  class LayoutModeFeature {
    constructor() {
      this.mounted = false;
      this.readingWidth = 'standard';
      this.zenMode = false;
      this.exitZenBtn = null;
      this._onKeyDown = this._onKeyDown.bind(this);
    }

    init(initialSettings = {}) {
      if (this.mounted) return;
      this.mounted = true;
      this.applySettings(initialSettings);
      document.addEventListener('keydown', this._onKeyDown, true);
      log('debug', 'LayoutModeFeature initialized');
    }

    applySettings(settings = {}) {
      this.readingWidth = WIDTH_MODES.includes(settings.readingWidth) ? settings.readingWidth : 'standard';
      this.zenMode = Boolean(settings.zenMode);
      this.syncDom();
    }

    onRouteChange() {
      this.syncDom();
    }

    syncDom() {
      const html = document.documentElement;
      if (!html) return;
      const onGemini = sel.isGeminiAppPage();
      html.classList.toggle('rgi-width-wide', onGemini && this.readingWidth === 'wide');
      html.classList.toggle('rgi-width-full', onGemini && this.readingWidth === 'full');
      html.classList.toggle('rgi-zen-mode', onGemini && this.zenMode);

      if (onGemini && this.zenMode) {
        if (!this.exitZenBtn) {
          this.exitZenBtn = el('button', {
            className: 'rgi-zen-exit-btn',
            text: 'Exit Zen (Alt+Shift+Z)',
            dataset: { rgiOwned: 'true' },
            attrs: { type: 'button', title: 'Exit Zen mode (Alt+Shift+Z)' },
            events: { click: () => this.toggleZenMode(false) },
          });
        }
        if (!this.exitZenBtn.isConnected && document.body) {
          document.body.appendChild(this.exitZenBtn);
        }
        this.exitZenBtn.hidden = false;
      } else if (this.exitZenBtn && this.exitZenBtn.isConnected) {
        this.exitZenBtn.hidden = true;
      }
    }

    async toggleZenMode(forceState) {
      const next = typeof forceState === 'boolean' ? forceState : !this.zenMode;
      this.zenMode = next;
      this.syncDom();
      await root.settings.save({ zenMode: next });
      showToast(next ? 'Zen mode enabled (Alt+Shift+Z to exit).' : 'Zen mode disabled.', 'info', 2400);
    }

    async cycleReadingWidth() {
      const idx = WIDTH_MODES.indexOf(this.readingWidth);
      const next = WIDTH_MODES[(idx + 1) % WIDTH_MODES.length];
      this.readingWidth = next;
      this.syncDom();
      await root.settings.save({ readingWidth: next });
      showToast(`Reading width: ${WIDTH_LABELS[next]}.`, 'info', 2200);
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (
        event.altKey &&
        event.shiftKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        event.key.toLowerCase() === 'z'
      ) {
        const active = document.activeElement;
        const isTyping =
          active &&
          (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable);
        if (!isTyping && sel.isGeminiAppPage()) {
          event.preventDefault();
          this.toggleZenMode();
        }
      }
    }
  }

  root.features = root.features || {};
  root.features.layoutMode = new LayoutModeFeature();
})();
