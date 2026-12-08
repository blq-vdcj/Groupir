(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const sel = root.selectors;

  async function requestBackgroundUsageRefresh() {
    const api = root.extApi;
    if (!api?.runtime?.sendMessage) return false;
    try {
      const res = await api.runtime.sendMessage({
        type: 'RGI_USAGE_BG_REFRESH',
        prefix: sel.getAccountPrefix(),
      });
      return Boolean(res?.ok);
    } catch {
      return false;
    }
  }

  function notifyBackgroundUsageDone() {
    const api = root.extApi;
    if (!api?.runtime?.sendMessage) return;
    try {
      api.runtime.sendMessage({ type: 'RGI_USAGE_BG_DONE' }).catch?.(() => {});
    } catch {
      // Ignore messaging error
    }
  }

  root.usageLimits = Object.assign(root.usageLimits || {}, {
    requestBackgroundUsageRefresh,
    notifyBackgroundUsageDone,
  });
})();
