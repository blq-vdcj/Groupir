(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, log } = root.dom;
  const sel = root.selectors;

  const USAGE_STORAGE_KEY = 'regroupini_usage_limits_v1';
  const USAGE_PATH_RE = /^(?:\/u\/\d+)?\/usage(?:\/|$)/i;

  function isUsagePage(urlString = window.location.href) {
    try {
      const url = new URL(urlString);
      return url.hostname === 'gemini.google.com' && USAGE_PATH_RE.test(url.pathname || '');
    } catch {
      return false;
    }
  }

  function extractSectionMetric(fullText, headingRe, stopRe) {
    const match = headingRe.exec(fullText);
    if (!match) return null;
    let slice = fullText.slice(match.index, match.index + 320);
    if (stopRe) {
      const rest = slice.slice(match[0].length);
      const stop = stopRe.exec(rest);
      if (stop) slice = slice.slice(0, match[0].length + stop.index);
    }
    const pctMatch = slice.match(/(\d{1,3})\s*%/);
    if (!pctMatch) return null;
    const pct = Math.max(0, Math.min(100, Number(pctMatch[1])));
    const resetMatch = slice.match(
      /(?:r[eé]initialisation|resets?|resetting|zur[uü]ckgesetzt|restablece)[^\n]{0,60}/i
    );
    const resetText = resetMatch ? resetMatch[0].replace(/\s+/g, ' ').trim() : '';
    return { pct, resetText };
  }

  function scrapeUsageFromDocument() {
    const text = document.body?.innerText || '';
    if (!text) return null;

    const current = extractSectionMetric(
      text,
      /(?:utilisation\s+actuelle|current\s+usage)/i,
      /(?:limite\s+hebdomadaire|weekly\s+limit)/i
    );
    const weekly = extractSectionMetric(
      text,
      /(?:limite\s+hebdomadaire|weekly\s+limit)/i,
      /(?:param[eè]tres|usage\s+settings|profitez|get\s+up\s+to)/i
    );

    if (!current && !weekly) return null;
    return {
      currentPct: current ? current.pct : null,
      currentReset: current ? current.resetText : '',
      weeklyPct: weekly ? weekly.pct : null,
      weeklyReset: weekly ? weekly.resetText : '',
      updatedAt: Date.now(),
    };
  }

  function formatAge(ts) {
    if (!ts) return '';
    const mins = Math.max(0, Math.round((Date.now() - ts) / 60000));
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.round(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.round(hrs / 24)}d ago`;
  }

  class UsageLimitsFeature {
    constructor() {
      this.mounted = false;
      this.enabled = true;
      this.pillEl = null;
      this.dataByAccount = Object.create(null);
      this.scrapeTimer = null;
      this.scrapeAttempts = 0;
      this._onStorageChanged = this._onStorageChanged.bind(this);
    }

    async init(initialSettings = {}) {
      if (this.mounted) return;
      this.mounted = true;
      this.enabled = initialSettings.showUsageLimits !== false;

      await this._load();
      const api = root.extApi;
      if (api?.storage?.onChanged) {
        api.storage.onChanged.addListener(this._onStorageChanged);
      }

      if (isUsagePage()) {
        this._scheduleScrape();
      } else {
        this.render();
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
        this._scheduleScrape();
      }
      this.render();
    }

    async _load() {
      const api = root.extApi;
      if (!api?.storage?.local) return;
      try {
        const res = await api.storage.local.get(USAGE_STORAGE_KEY);
        const raw = res?.[USAGE_STORAGE_KEY];
        if (raw && typeof raw === 'object') {
          this.dataByAccount = Object.assign(Object.create(null), raw);
        }
      } catch {
        // Ignore storage read failure
      }
    }

    async _saveSnapshot(snapshot) {
      const key = sel.getAccountKey();
      this.dataByAccount[key] = snapshot;
      const api = root.extApi;
      if (!api?.storage?.local) return;
      try {
        await api.storage.local.set({ [USAGE_STORAGE_KEY]: { ...this.dataByAccount } });
      } catch {
        // Ignore storage write failure
      }
    }

    _onStorageChanged(changes, areaName) {
      if (areaName !== 'local') return;
      if (!Object.prototype.hasOwnProperty.call(changes, USAGE_STORAGE_KEY)) return;
      const next = changes[USAGE_STORAGE_KEY]?.newValue;
      if (next && typeof next === 'object') {
        this.dataByAccount = Object.assign(Object.create(null), next);
        this.render();
      }
    }

    _scheduleScrape() {
      if (this.scrapeTimer) clearTimeout(this.scrapeTimer);
      this.scrapeTimer = setTimeout(async () => {
        this.scrapeTimer = null;
        if (!isUsagePage()) return;
        const snapshot = scrapeUsageFromDocument();
        if (snapshot) {
          await this._saveSnapshot(snapshot);
          return;
        }
        this.scrapeAttempts += 1;
        if (this.scrapeAttempts < 12) {
          this._scheduleScrape();
        }
      }, 500);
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
            click: () => {
              const prefix = sel.getAccountPrefix();
              window.open(`https://gemini.google.com${prefix}/usage`, '_blank', 'noopener,noreferrer');
            },
          },
        });
      }

      const snap = this.dataByAccount[sel.getAccountKey()] || null;
      this.pillEl.classList.remove('rgi-usage-warn', 'rgi-usage-danger');

      if (!snap || (snap.currentPct === null && snap.weeklyPct === null)) {
        this.pillEl.textContent = 'Usage: --';
        this.pillEl.title = 'Click to open gemini.google.com/usage and sync your 5h & weekly limits';
      } else {
        const parts = [];
        const tipLines = [];
        if (snap.currentPct !== null) {
          parts.push(`5h: ${snap.currentPct}%`);
          tipLines.push(
            `Current (5h): ${snap.currentPct}% used (${100 - snap.currentPct}% left)${
              snap.currentReset ? ` · ${snap.currentReset}` : ''
            }`
          );
        }
        if (snap.weeklyPct !== null) {
          parts.push(`7d: ${snap.weeklyPct}%`);
          tipLines.push(
            `Weekly: ${snap.weeklyPct}% used (${100 - snap.weeklyPct}% left)${
              snap.weeklyReset ? ` · ${snap.weeklyReset}` : ''
            }`
          );
        }
        tipLines.push(`Updated ${formatAge(snap.updatedAt)} · Click to refresh on /usage`);
        this.pillEl.textContent = parts.join(' · ');
        this.pillEl.title = tipLines.join('\n');

        const peak = Math.max(snap.currentPct ?? 0, snap.weeklyPct ?? 0);
        if (peak >= 90) this.pillEl.classList.add('rgi-usage-danger');
        else if (peak >= 70) this.pillEl.classList.add('rgi-usage-warn');
      }

      if (!this.pillEl.isConnected && document.body) {
        document.body.appendChild(this.pillEl);
      }
      this.pillEl.hidden = false;
    }
  }

  root.features = root.features || {};
  root.features.usageLimits = new UsageLimitsFeature();
})();
