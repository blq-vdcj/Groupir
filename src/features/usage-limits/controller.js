(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, showToast, log } = root.dom;
  const sel = root.selectors;
  const { isUsagePage, normalizedAccountKey, scrapeUsageFromDoc, formatAge, runSilentUsageRefresh } =
    root.usageLimits;

  const USAGE_STORAGE_KEY = 'regroupini_usage_limits_v1';
  const AUTO_REFRESH_MS = 5 * 60 * 1000;
  const MIN_SILENT_INTERVAL_MS = 30 * 1000;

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

      this.iframeBlocked = false;
      this.isSilentRefreshing = false;
      this.lastSilentAttemptAt = 0;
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
        setTimeout(() => this.refreshSilently(), 1800);
        setInterval(() => {
          if (!document.hidden && this.enabled && !isUsagePage()) this.refreshSilently();
        }, AUTO_REFRESH_MS);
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
        this.refreshSilently();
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
      }, 450);
    }

    async _tryScrapeNow() {
      if (!isUsagePage()) return;
      const snapshot = scrapeUsageFromDoc(document);
      if (snapshot) {
        const sig = `${snapshot.currentPct}|${snapshot.weeklyPct}|${snapshot.currentReset}|${snapshot.weeklyReset}`;
        await this._saveSnapshot(snapshot);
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
      if (this.scrapeAttempts < 20) this._scheduleScrape();
    }

    refreshSilently({ force = false, openTabOnFail = false } = {}) {
      if (!this.enabled || isUsagePage() || !document.body) return;
      const openUsageTab = () => {
        window.open(`https://gemini.google.com${sel.getAccountPrefix()}/usage`, '_blank', 'noopener,noreferrer');
      };
      if (this.iframeBlocked) {
        if (openTabOnFail) openUsageTab();
        return;
      }
      if (this.isSilentRefreshing) return;
      if (!force && Date.now() - this.lastSilentAttemptAt < MIN_SILENT_INTERVAL_MS) return;

      this.isSilentRefreshing = true;
      this.lastSilentAttemptAt = Date.now();
      runSilentUsageRefresh({
        onSnapshot: async (snap) => { await this._saveSnapshot(snap); this.render(); },
        onBlocked: () => { this.iframeBlocked = true; },
        onDone: (ok) => { this.isSilentRefreshing = false; if (!ok && openTabOnFail) openUsageTab(); },
      });
    }

    render() {
      if (!this.enabled || !sel.isGeminiAppPage() || isUsagePage()) {
        if (this.pillEl && this.pillEl.isConnected) this.pillEl.hidden = true;
        return;
      }

      if (!this.pillEl) {
        this.pillEl = el('button', {
          className: 'rgi-usage-pill',
          dataset: { rgiOwned: 'true' },
          attrs: { type: 'button', 'aria-label': 'Gemini usage limits (click to refresh)' },
          events: {
            click: (e) => {
              if (e.shiftKey || this.iframeBlocked) {
                window.open(`https://gemini.google.com${sel.getAccountPrefix()}/usage`, '_blank', 'noopener,noreferrer');
                return;
              }
              this.refreshSilently({ force: true, openTabOnFail: true });
            },
          },
        });
      }

      const snap = this._getBestSnapshot();
      this.pillEl.classList.remove('rgi-usage-warn', 'rgi-usage-danger');

      if (!snap || (snap.currentPct === null && snap.weeklyPct === null)) {
        this.pillEl.textContent = 'Usage ↻';
        this.pillEl.title = 'Click to refresh your 5h & weekly limits (Shift+Click: open /usage)';
      } else {
        const parts = [];
        const tipLines = [];
        if (snap.currentPct !== null) {
          parts.push(`5h: ${snap.currentPct}%`);
          tipLines.push(`Current (5h): ${snap.currentPct}% used (${100 - snap.currentPct}% left)${snap.currentReset ? ` · ${snap.currentReset}` : ''}`);
        }
        if (snap.weeklyPct !== null) {
          parts.push(`7d: ${snap.weeklyPct}%`);
          tipLines.push(`Weekly: ${snap.weeklyPct}% used (${100 - snap.weeklyPct}% left)${snap.weeklyReset ? ` · ${snap.weeklyReset}` : ''}`);
        }
        tipLines.push(`Updated ${formatAge(snap.updatedAt)} · Click to refresh (Shift+Click: open /usage)`);
        this.pillEl.textContent = parts.join(' · ');
        this.pillEl.title = tipLines.join('\n');

        const peak = Math.max(snap.currentPct ?? 0, snap.weeklyPct ?? 0);
        if (peak >= 90) this.pillEl.classList.add('rgi-usage-danger');
        else if (peak >= 70) this.pillEl.classList.add('rgi-usage-warn');
      }

      if (!this.pillEl.isConnected && document.body) document.body.appendChild(this.pillEl);
      this.pillEl.hidden = false;
    }
  }

  root.features = root.features || {};
  root.features.usageLimits = new UsageLimitsFeature();
})();
