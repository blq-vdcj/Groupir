(() => {
  'use strict';

  const api = typeof browser !== 'undefined' ? browser : chrome;
  const SAFE_PREFIX_RE = /^(?:\/u\/\d+)?$/;
  const BG_USAGE_HASH = '#rgi-bg-usage';
  const BG_TAB_TIMEOUT_MS = 12000;
  const SESSION_KEY = 'rgi_bg_usage_tabs';

  const tabTimers = new Map();

  function isAllowedSender(sender) {
    if (!sender || !api?.runtime?.id || sender.id !== api.runtime.id) return false;
    const url = sender.url || sender.tab?.url || '';
    if (!url) return !sender.tab;
    const extOrigin = api.runtime.getURL?.('') || '';
    return (extOrigin && url.startsWith(extOrigin)) || url.startsWith('https://gemini.google.com/');
  }

  function isBgUsageUrl(rawUrl) {
    if (typeof rawUrl !== 'string' || !rawUrl) return false;
    try {
      const parsed = new URL(rawUrl);
      return parsed.protocol === 'https:' && parsed.hostname === 'gemini.google.com' && parsed.hash === BG_USAGE_HASH;
    } catch {
      return false;
    }
  }

  async function readTrackedMap() {
    try {
      const res = await api?.storage?.session?.get?.(SESSION_KEY);
      const val = res?.[SESSION_KEY];
      if (val && typeof val === 'object' && !Array.isArray(val)) return { ...val };
    } catch {
      // storage.session unavailable
    }
    return {};
  }

  async function writeTrackedMap(map) {
    try {
      await api?.storage?.session?.set?.({ [SESSION_KEY]: map });
    } catch {
      // storage.session unavailable
    }
  }

  async function sweepExpiredTabs() {
    const map = await readTrackedMap();
    const now = Date.now();
    let changed = false;
    for (const [idStr, expiresAt] of Object.entries(map)) {
      if (now >= Number(expiresAt || 0)) {
        const tabId = Number(idStr);
        delete map[idStr];
        changed = true;
        clearTimer(tabId);
        try {
          api.tabs?.remove?.(tabId)?.catch?.(() => {});
        } catch {
          // Tab already closed
        }
      }
    }
    if (changed) await writeTrackedMap(map);
    return map;
  }

  function clearTimer(tabId) {
    const timer = tabTimers.get(tabId);
    if (timer) clearTimeout(timer);
    tabTimers.delete(tabId);
  }

  async function isTrackedBgTab(tabId, tabUrl = '') {
    if (tabTimers.has(tabId) || isBgUsageUrl(tabUrl)) return true;
    const map = await readTrackedMap();
    return Object.prototype.hasOwnProperty.call(map, String(tabId));
  }

  async function closeTrackedTab(tabId) {
    clearTimer(tabId);
    const map = await readTrackedMap();
    if (Object.prototype.hasOwnProperty.call(map, String(tabId))) {
      delete map[String(tabId)];
      await writeTrackedMap(map);
    }
    try {
      api.tabs?.remove?.(tabId)?.catch?.(() => {});
    } catch {
      // Tab may already be closed
    }
  }

  async function startBackgroundUsageRefresh(prefix = '') {
    if (!api?.tabs?.create) return { ok: false, reason: 'unavailable' };
    const activeMap = await sweepExpiredTabs();
    if (Object.keys(activeMap).length > 0 || tabTimers.size > 0) {
      return { ok: false, reason: 'busy' };
    }
    const cleanPrefix = SAFE_PREFIX_RE.test(String(prefix || '')) ? String(prefix || '') : '';
    const url = `https://gemini.google.com${cleanPrefix}/usage${BG_USAGE_HASH}`;
    try {
      const tab = await api.tabs.create({ url, active: false });
      if (!tab || typeof tab.id !== 'number') {
        return { ok: false, reason: 'create_failed' };
      }
      activeMap[String(tab.id)] = Date.now() + BG_TAB_TIMEOUT_MS;
      await writeTrackedMap(activeMap);
      const timer = setTimeout(() => {
        closeTrackedTab(tab.id);
      }, BG_TAB_TIMEOUT_MS);
      tabTimers.set(tab.id, timer);
      return { ok: true, tabId: tab.id };
    } catch {
      return { ok: false, reason: 'create_error' };
    }
  }

  if (api?.tabs?.onRemoved) {
    api.tabs.onRemoved.addListener((tabId) => {
      clearTimer(tabId);
      readTrackedMap().then((map) => {
        if (!Object.prototype.hasOwnProperty.call(map, String(tabId))) return;
        delete map[String(tabId)];
        writeTrackedMap(map);
      });
    });
  }

  sweepExpiredTabs();

  if (api?.runtime?.onMessage) {
    api.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (!isAllowedSender(sender)) return undefined;
      if (!message || typeof message !== 'object') return undefined;

      if (message.type === 'RGI_USAGE_BG_REFRESH') {
        startBackgroundUsageRefresh(message.prefix).then(sendResponse, () =>
          sendResponse({ ok: false, reason: 'internal_error' })
        );
        return true;
      }
      if (message.type === 'RGI_USAGE_BG_DONE') {
        const tabId = sender?.tab?.id;
        const senderUrl = sender?.url || sender?.tab?.url || '';
        if (typeof tabId === 'number') {
          isTrackedBgTab(tabId, senderUrl)
            .then((allowed) => (allowed ? closeTrackedTab(tabId) : undefined))
            .then(() => sendResponse({ ok: true }), () => sendResponse({ ok: true }));
          return true;
        }
        sendResponse({ ok: true });
        return false;
      }
      return undefined;
    });
  }
})();
