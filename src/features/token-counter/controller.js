(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, log } = root.dom;
  const sel = root.selectors;

  function estimateTokens(text) {
    const len = String(text || '').trim().length;
    return len === 0 ? 0 : Math.max(1, Math.round(len / 4));
  }

  function formatCompact(n) {
    if (n >= 100000) return `${Math.round(n / 1000)}k`;
    if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
    return String(n);
  }

  class TokenCounterFeature {
    constructor() {
      this.mounted = false;
      this.enabled = true;
      this.pillEl = null;
      this.timer = null;
      this._onInput = this._onInput.bind(this);
    }

    init(initialSettings = {}) {
      if (this.mounted) return;
      this.mounted = true;
      this.enabled = initialSettings.showTokenCounter !== false;
      document.addEventListener('input', this._onInput, true);
      this.scheduleUpdate();
      log('debug', 'TokenCounterFeature initialized');
    }

    updateSettings(nextSettings = {}) {
      this.enabled = nextSettings.showTokenCounter !== false;
      if (!this.enabled) {
        if (this.pillEl && this.pillEl.isConnected) this.pillEl.hidden = true;
        return;
      }
      this.scheduleUpdate();
    }

    onRouteChange() {
      this.scheduleUpdate();
    }

    _onInput(event) {
      if (!this.enabled || root.isBulkOperationActive) return;
      const target = event.target;
      if (target instanceof Element && !sel.isOwnedByExtension(target)) {
        this.scheduleUpdate();
      }
    }

    scheduleUpdate() {
      if (!this.mounted || !this.enabled) return;
      if (this.timer) clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        this.timer = null;
        this.render();
      }, 350);
    }

    render() {
      if (!this.enabled || !sel.isGeminiAppPage()) {
        if (this.pillEl && this.pillEl.isConnected) this.pillEl.hidden = true;
        return;
      }

      const editor = sel.findPromptEditor();
      const draftText = editor ? editor.value ?? editor.textContent ?? '' : '';
      const draftTok = estimateTokens(draftText);

      const turns = sel.extractConversationTurns();
      let chatChars = 0;
      for (const t of turns) chatChars += (t.markdown || '').length;
      const chatTok = chatChars > 0 ? Math.max(1, Math.round(chatChars / 4)) : 0;

      if (draftTok === 0 && chatTok === 0) {
        if (this.pillEl && this.pillEl.isConnected) this.pillEl.hidden = true;
        return;
      }

      if (!this.pillEl) {
        this.pillEl = el('div', {
          className: 'rgi-token-pill',
          dataset: { rgiOwned: 'true' },
          attrs: { role: 'status', 'aria-live': 'off' },
        });
      }

      const label =
        draftTok > 0 && chatTok > 0
          ? `~${formatCompact(draftTok)} + ${formatCompact(chatTok)} tok`
          : draftTok > 0
            ? `~${formatCompact(draftTok)} tok`
            : `~${formatCompact(chatTok)} tok`;

      this.pillEl.textContent = label;
      this.pillEl.title = `Estimated tokens — Draft prompt: ~${draftTok.toLocaleString()} · Active chat (${turns.length} msgs): ~${chatTok.toLocaleString()}`;

      if (!this.pillEl.isConnected && document.body) {
        document.body.appendChild(this.pillEl);
      }
      this.pillEl.hidden = false;
    }
  }

  root.features = root.features || {};
  root.features.tokenCounter = new TokenCounterFeature();
})();
