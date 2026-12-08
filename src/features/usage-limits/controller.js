(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, showToast, log, ensureBottomDock, syncTelemetryDock } = root.dom;
  const sel = root.selectors;
  const {
    isUsagePage,
    isBgUsageTab,
    normalizedAccountKey,
    scrapeUsageFromDoc,
    formatAge,
    requestBackgroundUsageRefresh,
    notifyBackgroundUsageDone,
  } = root.usageLimits;

  const USAGE_STORAGE_KEY = 'regroupini_usage_limits_v1';
  const AUTO_REFRESH_MS = 10 * 60 * 1000;
  const POST_PROMPT_MIN_GAP_MS = 3 * 60 * 1000;
  const MANUAL_COOLDOWN_MS = 15 * 1000;

  class UsageLimitsFeature {
    constructor() {
      this.mounted = false;
      this.enabled = true;
      this.pillEl = null;
      this.dataByAccount = Object.create(null);
      this.scrapeTimer = null;
      this.scrapeAttempts = 0;
      this.scrapeObserver = null;
      this.lastScrapedSig = null;

      this.isRefreshing = false;
      this.lastRefreshRequestAt = 0;
      this.postPromptTimer = null;

      this._onStorageChanged = this._onStorageChanged.bind(this);
      this._onVisibilityChange = this._onVisibilityChange.bind(this);
      this._onPromptActivity = this._onPromptActivity.bind(this);
    }

    async init(initialSettings = {}) {
      if (this.mounted) return;
      this.mounted = true;
      this.enabled = initialSettings.showUsageLimits !== false;

      await this._load();
      root.extApi?.storage?.onChanged?.addListener(this._onStorageChanged);
      document.addEventListener('visibilitychange', this._onVisibilityChange);

      if (isUsagePage()) {
        this._startUsageWatcher();
      } else {
        this.render();
        document.addEventListener('keydown', this._onPromptActivity, true);
        const snap = this._getBestSnapshot();
        if (!snap || Date.now() - (snap.updatedAt || 0) > AUTO_REFRESH_MS) {
          setTimeout(() => this.refreshInBackground(), 1500);
        }
        setInterval(() => {
          if (!document.hidden && this.enabled && !isUsagePage()) {
            const cur = this._getBestSnapshot();
            if (!cur || Date.now() - (cur.updatedAt || 0) >= AUTO_REFRESH_MS) {
              this.refreshInBackground();
            }
          }
        }, 60 * 1000);
      }
      log('debug', 'UsageLimitsFeature initialized');
    }

    updateSettings(nextSettings = {}) {
      this.enabled = nextSettings.showUsageLimits !== false;
      this.render();
    }

    onRouteChange() {
      if (isUsagePage()) {
        this.scrapeAttempts = 0;
        this.lastScrapedSig = null;
        this._startUsageWatcher();
      } else {
        this._stopUsageWatcher();
      }
      this.render();
    }

    _onPromptActivity(event) {
      if (!this.enabled || isUsagePage()) return;
      if (event.key !== 'Enter' || event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element) || sel.isOwnedByExtension(target)) return;
      if (this.postPromptTimer) clearTimeout(this.postPromptTimer);
      this.postPromptTimer = setTimeout(() => {
        this.postPromptTimer = null;
        const cur = this._getBestSnapshot();
        if (!cur || Date.now() - (cur.updatedAt || 0) >= POST_PROMPT_MIN_GAP_MS) {
          this.refreshInBackground();
        }
      }, 6000);
    }

    async _onVisibilityChange() {
      if (document.hidden) return;
      if (isUsagePage()) {
        this._tryScrapeNow();
      } else {
        await this._load();
        this.render();
      }
    }

    async _load() {
      try {
        const res = await root.extApi?.storage?.local?.get(USAGE_STORAGE_KEY);
        const raw = res?.[USAGE_STORAGE_KEY];
        if (raw && typeof raw === 'object') this.dataByAccount = Object.assign(Object.create(null), raw);
      } catch {
        // Ignore storage read failure
      }
    }

    async _saveSnapshot(snapshot) {
      this.dataByAccount[normalizedAccountKey()] = snapshot;
      try {
        await root.extApi?.storage?.local?.set({ [USAGE_STORAGE_KEY]: { ...this.dataByAccount } });
      } catch {
        // Ignore storage write failure
      }
    }

    _getBestSnapshot() {
      const key = normalizedAccountKey();
      return this.dataByAccount[key] || this.dataByAccount.default || Object.values(this.dataByAccount)[0] || null;
    }

    _onStorageChanged(changes, areaName) {
      if (areaName !== 'local' || !Object.prototype.hasOwnProperty.call(changes, USAGE_STORAGE_KEY)) return;
      const next = changes[USAGE_STORAGE_KEY]?.newValue;
      if (next && typeof next === 'object') {
        this.dataByAccount = Object.assign(Object.create(null), next);
        this.isRefreshing = false;
        this.render();
      }
    }

    _startUsageWatcher() {
      this._stopUsageWatcher();
      this._scheduleScrape();
      if (typeof MutationObserver !== 'undefined' && document.body) {
        this.scrapeObserver = new MutationObserver(() => this._scheduleScrape());
        this.scrapeObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
      }
    }

    _stopUsageWatcher() {
      if (this.scrapeTimer) clearTimeout(this.scrapeTimer);
      this.scrapeTimer = null;
      if (this.scrapeObserver) this.scrapeObserver.disconnect();
      this.scrapeObserver = null;
    }

    _scheduleScrape() {
      if (this.scrapeTimer) clearTimeout(this.scrapeTimer);
      this.scrapeTimer = setTimeout(() => {
        this.scrapeTimer = null;
        this._tryScrapeNow();
      }, 350);
    }

    async _tryScrapeNow() {
      if (!isUsagePage()) return;
      const snapshot = scrapeUsageFromDoc(document);
      if (snapshot) {
        const sig = `${snapshot.currentPct}|${snapshot.weeklyPct}|${snapshot.currentReset}|${snapshot.weeklyReset}`;
        await this._saveSnapshot(snapshot);
        if (isBgUsageTab()) {
          this._stopUsageWatcher();
          notifyBackgroundUsageDone();
          return;
        }
        if (sig !== this.lastScrapedSig) {
          this.lastScrapedSig = sig;
          const parts = [];
          if (snapshot.currentPct !== null) parts.push(`5h: ${snapshot.currentPct}%`);
          if (snapshot.weeklyPct !== null) parts.push(`7d: ${snapshot.weeklyPct}%`);
          showToast(`Groupir synced usage (${parts.join(' · ')})`, 'success', 3000);
        }
        return;
      }
      this.scrapeAttempts += 1;
      if (this.scrapeAttempts < 24) this._scheduleScrape();
      else if (isBgUsageTab()) notifyBackgroundUsageDone();
    }

    async refreshInBackground({ force = false } = {}) {
      if (!this.enabled || isUsagePage() || this.isRefreshing) return;
      if (!force && Date.now() - this.lastRefreshRequestAt < MANUAL_COOLDOWN_MS) return;
      this.isRefreshing = true;
      this.lastRefreshRequestAt = Date.now();
      const ok = await requestBackgroundUsageRefresh();
      setTimeout(() => {
        this.isRefreshing = false;
      }, ok ? 10000 : 2000);
    }

    render() {
      if (!this.enabled || !sel.isGeminiAppPage() || isUsagePage()) {
        if (this.pillEl && this.pillEl.isConnected) this.pillEl.hidden = true;
        syncTelemetryDock();
        return;
      }

      if (!this.pillEl) {
        this.pillEl = el('button', {
          className: 'rgi-usage-pill',
          dataset: { rgiOwned: 'true' },
          attrs: { type: 'button', 'aria-label': 'Gemini usage limits (click to refresh)' },
          events: {
            click: (e) => {
              if (e.shiftKey) {
                window.open(`https://gemini.google.com${sel.getAccountPrefix()}/usage`, '_blank', 'noopener,noreferrer');
                return;
              }
              this.refreshInBackground({ force: true });
            },
          },
        });
      }

      const snap = this._getBestSnapshot();
      this.pillEl.classList.remove('rgi-usage-empty');

      if (!snap || (snap.currentPct === null && snap.weeklyPct === null)) {
        this.pillEl.classList.add('rgi-usage-empty');
        this.pillEl.textContent = 'Usage ↻';
        this.pillEl.title = 'Click to sync your 5h & weekly limits (Shift+Click: open /usage)';
      } else {
        const frag = document.createDocumentFragment();
        const tipLines = [];
        const addGauge = (shortLbl, longLbl, pct, resetText) => {
          if (pct === null) return;
          const levelClass = pct >= 90 ? ' rgi-usage-danger' : pct >= 70 ? ' rgi-usage-warn' : '';
          frag.appendChild(
            el('span', { className: 'rgi-usage-row' }, [
              el('span', { className: 'rgi-usage-lbl', text: shortLbl }),
              el('span', { className: 'rgi-usage-track' }, [
                el('span', {
                  className: `rgi-usage-fill${levelClass}`,
                  style: { width: `${Math.max(0, Math.min(100, pct))}%` },
                }),
              ]),
              el('span', { className: 'rgi-usage-pct', text: `${pct}%` }),
            ])
          );
          tipLines.push(
            `${longLbl}: ${pct}% used (${100 - pct}% left)${resetText ? ` · ${resetText}` : ''}`
          );
        };
        addGauge('5h', 'Current (5h)', snap.currentPct, snap.currentReset);
        addGauge('7d', 'Weekly', snap.weeklyPct, snap.weeklyReset);
        tipLines.push(`Updated ${formatAge(snap.updatedAt)} · Click to refresh (Shift+Click: open /usage)`);
        this.pillEl.replaceChildren(frag);
        this.pillEl.title = tipLines.join('\n');
      }

      const slot = ensureBottomDock()?.usageSlot;
      if (slot && this.pillEl.parentElement !== slot) slot.appendChild(this.pillEl);
      this.pillEl.hidden = false;
      syncTelemetryDock();
    }
  }

  root.features = root.features || {};
  root.features.usageLimits = new UsageLimitsFeature();
})();
