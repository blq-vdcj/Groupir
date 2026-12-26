(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, log, ensureBottomDock, syncTelemetryDock } = root.dom;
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

  const TURN_NODE_SELECTOR =
    'user-query, model-response, [data-test-id="user-query"], [data-test-id="model-response"]';

  class TokenCounterFeature {
    constructor() {
      this.mounted = false;
      this.enabled = true;
      this.pillEl = null;
      this.timer = null;
      this.pollTimer = null;
      this._cachedTurnCount = -1;
      this._cachedLastLen = -1;
      this._cachedChatTok = 0;
      this._onInput = this._onInput.bind(this);
    }

    init(initialSettings = {}) {
      if (this.mounted) return;
      this.mounted = true;
      this.enabled = initialSettings.showTokenCounter !== false;
      document.addEventListener('input', this._onInput, true);
      this.pollTimer = setInterval(() => {
        if (!document.hidden && this.enabled && !root.isBulkOperationActive) {
          this.render({ refreshThread: true });
        }
      }, 4000);
      this.scheduleUpdate(true);
      log('debug', 'TokenCounterFeature initialized');
    }

    updateSettings(nextSettings = {}) {
      this.enabled = nextSettings.showTokenCounter !== false;
      if (!this.enabled) {
        if (this.pillEl && this.pillEl.isConnected) this.pillEl.hidden = true;
        syncTelemetryDock();
        return;
      }
      this.scheduleUpdate(true);
    }

    onRouteChange() {
      this._cachedTurnCount = -1;
      this._cachedLastLen = -1;
      this.scheduleUpdate(true);
    }

    _onInput(event) {
      if (!this.enabled || root.isBulkOperationActive) return;
      const target = event.target;
      if (target instanceof Element && !sel.isOwnedByExtension(target)) {
        this.scheduleUpdate(false);
      }
    }

    scheduleUpdate(refreshThread = false) {
      if (!this.mounted || !this.enabled) return;
      if (refreshThread) this._pendingThreadRefresh = true;
      if (this.timer) clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        this.timer = null;
        const doThread = Boolean(this._pendingThreadRefresh);
        this._pendingThreadRefresh = false;
        this.render({ refreshThread: doThread });
      }, 300);
    }

    _measureThreadTokens(force) {
      const nodes = document.querySelectorAll(TURN_NODE_SELECTOR);
      const count = nodes.length;
      const lastLen = count > 0 ? (nodes[count - 1].textContent || '').length : 0;
      if (!force && count === this._cachedTurnCount && lastLen === this._cachedLastLen) {
        return { chatTok: this._cachedChatTok, turnCount: count };
      }
      let chatChars = 0;
      for (const n of nodes) chatChars += (n.textContent || '').length;
      this._cachedTurnCount = count;
      this._cachedLastLen = lastLen;
      this._cachedChatTok = chatChars > 0 ? Math.max(1, Math.round(chatChars / 4)) : 0;
      return { chatTok: this._cachedChatTok, turnCount: count };
    }

    render({ refreshThread = false } = {}) {
      if (!this.enabled || !sel.isGeminiAppPage()) {
        if (this.pillEl && this.pillEl.isConnected) this.pillEl.hidden = true;
        syncTelemetryDock();
        return;
      }

      const editor = sel.findPromptEditor();
      const draftText = editor ? editor.value ?? editor.textContent ?? '' : '';
      const draftTok = estimateTokens(draftText);

      const { chatTok, turnCount } = this._measureThreadTokens(
        refreshThread || this._cachedTurnCount < 0
      );

      if (draftTok === 0 && chatTok === 0) {
        if (this.pillEl && this.pillEl.isConnected) this.pillEl.hidden = true;
        syncTelemetryDock();
        return;
      }

      if (!this.pillEl) {
        this.pillEl = el('span', {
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
      this.pillEl.title = `Estimated tokens — Draft prompt: ~${draftTok.toLocaleString()} · Active chat (${turnCount} msgs): ~${chatTok.toLocaleString()}`;

      const slot = ensureBottomDock()?.tokensSlot;
      if (slot && this.pillEl.parentElement !== slot) {
        slot.appendChild(this.pillEl);
      }
      this.pillEl.hidden = false;
      syncTelemetryDock();
    }
  }

  root.features = root.features || {};
  root.features.tokenCounter = new TokenCounterFeature();
})();
