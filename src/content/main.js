(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});

  if (root._bootstrapped) return;
  root._bootstrapped = true;

  const { log, setDebug } = root.dom;
  const sel = root.selectors;
  const bulkDelete = root.features.bulkDelete;

  let currentSettings = { ...root.settings.DEFAULTS };
  let lastUrl = window.location.href;

  function applySettings(next) {
    currentSettings = { ...root.settings.DEFAULTS, ...next };
    setDebug(currentSettings.debugLogs);
    bulkDelete.updateSettings(currentSettings);
  }

  function handleRouteChange() {
    const nowUrl = window.location.href;
    if (nowUrl === lastUrl) return;
    lastUrl = nowUrl;
    log('debug', 'SPA route changed:', nowUrl);
    if (sel.isGeminiAppPage(nowUrl)) {
      bulkDelete.scheduleSync();
    }
  }

  function setupMessageBridge() {
    const api = root.extApi;
    if (!api || !api.runtime || !api.runtime.onMessage) return;

    api.runtime.onMessage.addListener((message) => {
      if (!message || typeof message !== 'object') return undefined;

      switch (message.type) {
        case 'RGI_GET_STATUS':
          return Promise.resolve({
            ok: true,
            settings: currentSettings,
            ...bulkDelete.getStateSnapshot(),
          });

        case 'RGI_TOGGLE_SELECTION': {
          const desired =
            typeof message.enabled === 'boolean' ? message.enabled : undefined;
          bulkDelete.toggleSelectionMode(desired);
          return Promise.resolve({
            ok: true,
            settings: currentSettings,
            ...bulkDelete.getStateSnapshot(),
          });
        }

        case 'RGI_LOAD_MORE':
          return bulkDelete.loadMoreRecent().then(() => ({
            ok: true,
            ...bulkDelete.getStateSnapshot(),
          }));

        case 'RGI_UPDATE_SETTINGS':
          applySettings(message.settings || {});
          return Promise.resolve({
            ok: true,
            settings: currentSettings,
            ...bulkDelete.getStateSnapshot(),
          });

        default:
          return undefined;
      }
    });
  }

  async function bootstrap() {
    if (!sel.isGeminiAppPage()) return;

    const loaded = await root.settings.load();
    currentSettings = loaded;
    setDebug(currentSettings.debugLogs);

    bulkDelete.init(currentSettings);

    root.settings.onChange((next) => {
      applySettings(next);
    });

    setupMessageBridge();

    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);
    setInterval(handleRouteChange, 1000);

    log('debug', 'ReGroupIni ready on', window.location.href);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
  } else {
    bootstrap();
  }
})();
