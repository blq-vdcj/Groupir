(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { syncTheme, log } = root.dom;
  const sel = root.selectors;
  const { buildPaletteModal } = root.palette;

  class PaletteFeature {
    constructor() {
      this.mounted = false;
      this.modalEl = null;
      this._onKeyDown = this._onKeyDown.bind(this);
    }

    init() {
      if (this.mounted) return;
      this.mounted = true;
      document.addEventListener('keydown', this._onKeyDown, true);
      log('debug', 'PaletteFeature initialized');
    }

    isOpen() {
      return Boolean(this.modalEl && this.modalEl.isConnected);
    }

    close() {
      if (this.modalEl && this.modalEl.isConnected) {
        this.modalEl.remove();
      }
      this.modalEl = null;
    }

    open() {
      if (!sel.isGeminiAppPage()) return;
      syncTheme();
      this.close();
      const { backdrop, focusInitial } = buildPaletteModal(this);
      this.modalEl = backdrop;
      document.body.appendChild(backdrop);
      focusInitial();
    }

    toggle() {
      if (this.isOpen()) this.close();
      else this.open();
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (event.key === 'Escape' && this.isOpen()) {
        event.preventDefault();
        this.close();
        return;
      }

      if (
        event.altKey &&
        event.shiftKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        event.key.toLowerCase() === 'k'
      ) {
        if (sel.isGeminiAppPage()) {
          event.preventDefault();
          this.toggle();
        }
      }
    }
  }

  root.features = root.features || {};
  root.features.palette = new PaletteFeature();
})();
