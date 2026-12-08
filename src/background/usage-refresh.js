(() => {
  'use strict';

  const api = typeof browser !== 'undefined' ? browser : chrome;
  const SAFE_PREFIX_RE = /^(?:\/u\/\d+)?$/;
  const BG_TAB_TIMEOUT_MS = 12000;

  const trackedBgTabs = new Map();
  let inflightRefresh = false;

  function closeTrackedTab(tabId) {
    if (!trackedBgTabs.has(tabId)) return;
    const timer = trackedBgTabs.get(tabId);
    if (timer) clearTimeout(timer);
    trackedBgTabs.delete(tabId);
    inflightRefresh = trackedBgTabs.size > 0;
    try {
      api.tabs?.remove?.(tabId)?.catch?.(() => {});
    } catch {
      // Tab may already be closed
    }
  }

  async function startBackgroundUsageRefresh(prefix = '') {
    if (inflightRefresh || !api?.tabs?.create) return { ok: false, reason: 'busy_or_unavailable' };
    const cleanPrefix = SAFE_PREFIX_RE.test(String(prefix || '')) ? String(prefix || '') : '';
    const url = `https://gemini.google.com${cleanPrefix}/usage#rgi-bg-usage`;
    inflightRefresh = true;
    try {
      const tab = await api.tabs.create({ url, active: false });
      if (!tab || typeof tab.id !== 'number') {
        inflightRefresh = false;
        return { ok: false, reason: 'create_failed' };
      }
      const timer = setTimeout(() => closeTrackedTab(tab.id), BG_TAB_TIMEOUT_MS);
      trackedBgTabs.set(tab.id, timer);
      return { ok: true, tabId: tab.id };
    } catch {
      inflightRefresh = false;
      return { ok: false, reason: 'create_error' };
    }
  }

  if (api?.tabs?.onRemoved) {
    api.tabs.onRemoved.addListener((tabId) => {
      if (!trackedBgTabs.has(tabId)) return;
      const timer = trackedBgTabs.get(tabId);
      if (timer) clearTimeout(timer);
      trackedBgTabs.delete(tabId);
      inflightRefresh = trackedBgTabs.size > 0;
    });
  }

  if (api?.runtime?.onMessage) {
    api.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (sender && api.runtime.id && sender.id && sender.id !== api.runtime.id) return undefined;
      if (!message || typeof message !== 'object') return undefined;

      if (message.type === 'RGI_USAGE_BG_REFRESH') {
        startBackgroundUsageRefresh(message.prefix).then(sendResponse, () =>
          sendResponse({ ok: false, reason: 'internal_error' })
        );
        return true;
      }
      if (message.type === 'RGI_USAGE_BG_DONE') {
        if (sender?.tab?.id && trackedBgTabs.has(sender.tab.id)) {
          closeTrackedTab(sender.tab.id);
        }
        sendResponse({ ok: true });
        return false;
      }
      return undefined;
    });
  }
})();
