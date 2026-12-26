(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});

  if (root._bootstrapped) return;
  root._bootstrapped = true;

  const { log, setDebug } = root.dom;
  const sel = root.selectors;
  const syncEngine = root.syncEngine;
  const gistSyncEngine = root.gistSyncEngine;
  const bulkDelete = root.features.bulkDelete;
  const folders = root.features.folders;
  const trash = root.features.trash;
  const handoff = root.features.handoff;
  const githubRefresh = root.features.githubRefresh;
  const palette = root.features.palette;
  const outline = root.features.outline;
  const prompts = root.features.prompts;
  const tags = root.features.tags;
  const tokenCounter = root.features.tokenCounter;
  const usageLimits = root.features.usageLimits;
  const forkChat = root.features.forkChat;
  const layoutMode = root.features.layoutMode;

  let currentSettings = { ...root.settings.DEFAULTS };
  let lastUrl = window.location.href;

  function buildStatusPayload() {
    return {
      ok: true,
      settings: currentSettings,
      ...bulkDelete.getStateSnapshot(),
      ...(folders ? folders.getStateSnapshot() : {}),
      ...(trash ? trash.getStateSnapshot() : {}),
      githubLink: githubRefresh ? githubRefresh.getLinkForCurrentChat() : null,
      hasActiveChat: Boolean(sel.getCurrentConversationInfo()),
    };
  }

  function applySettings(next) {
    const wasSyncEnabled = Boolean(currentSettings.enableSync);
    const wasGistEnabled = Boolean(currentSettings.enableGistSync);
    currentSettings = root.settings.sanitize(next);
    setDebug(currentSettings.debugLogs);
    trash?.updateSettings(currentSettings);
    folders?.updateSettings(currentSettings);
    bulkDelete.updateSettings(currentSettings);
    handoff?.scheduleSync();
    githubRefresh?.updateSettings(currentSettings);
    tokenCounter?.updateSettings(currentSettings);
    usageLimits?.updateSettings(currentSettings);
    layoutMode?.applySettings(currentSettings);
    if (!wasSyncEnabled && currentSettings.enableSync) syncEngine?.syncNow();
    if (!wasGistEnabled && currentSettings.enableGistSync) gistSyncEngine?.syncNow();
  }

  function handleRouteChange() {
    const nowUrl = window.location.href;
    if (nowUrl === lastUrl) return;
    lastUrl = nowUrl;
    log('debug', 'SPA route changed:', nowUrl);
    if (sel.isGeminiAppPage(nowUrl)) {
      if (trash) trash.scheduleSync();
      if (folders) folders.onRouteChange();
      bulkDelete.scheduleSync();
      if (handoff) handoff.onRouteChange();
      if (githubRefresh) githubRefresh.onRouteChange();
      if (outline) outline.onRouteChange();
      if (tokenCounter) tokenCounter.onRouteChange();
      if (usageLimits) usageLimits.onRouteChange();
      if (forkChat) forkChat.onRouteChange();
      if (layoutMode) layoutMode.onRouteChange();
    }
  }

  function setupMessageBridge() {
    const api = root.extApi;
    if (!api || !api.runtime || !api.runtime.onMessage) return;

    api.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (!sender || !api.runtime.id || sender.id !== api.runtime.id) {
        return undefined;
      }
      if (!message || typeof message !== 'object') return undefined;

      const replyAsync = (promise) => {
        Promise.resolve(promise).then(sendResponse, () => sendResponse({ ok: false, error: 'Internal error' }));
        return true;
      };

      switch (message.type) {
        case 'RGI_GET_STATUS':
          sendResponse(buildStatusPayload());
          return false;

        case 'RGI_TOGGLE_SELECTION': {
          const desired =
            typeof message.enabled === 'boolean' ? message.enabled : undefined;
          bulkDelete.toggleSelectionMode(desired);
          sendResponse(buildStatusPayload());
          return false;
        }

        case 'RGI_LOAD_MORE':
          return replyAsync(bulkDelete.loadMoreRecent().then(() => buildStatusPayload()));

        case 'RGI_NEW_FOLDER':
          if (folders && folders.isEnabled()) {
            folders.openFolderEditorModal(null);
          }
          sendResponse(buildStatusPayload());
          return false;

        case 'RGI_OPEN_TRASH':
          if (trash && trash.isEnabled()) {
            trash.openModal();
          }
          sendResponse(buildStatusPayload());
          return false;

        case 'RGI_OPEN_HANDOFF':
          if (handoff) {
            handoff.openModal();
          }
          sendResponse(buildStatusPayload());
          return false;

        case 'RGI_OPEN_PALETTE':
          if (palette) {
            palette.open();
          }
          sendResponse(buildStatusPayload());
          return false;

        case 'RGI_SET_GITHUB_LINK':
          if (!githubRefresh) {
            sendResponse({ ok: false, error: 'Unavailable' });
            return false;
          }
          return replyAsync(
            githubRefresh
              .setLinkForCurrentChat({
                repoUrl: message.repoUrl || '',
                branch: message.branch || '',
              })
              .then((res) => ({ ...buildStatusPayload(), ...res }))
          );

        case 'RGI_CLEAR_GITHUB_LINK':
          if (!githubRefresh) {
            sendResponse({ ok: false, error: 'Unavailable' });
            return false;
          }
          return replyAsync(githubRefresh.clearLinkForCurrentChat().then(() => buildStatusPayload()));

        case 'RGI_UPDATE_SETTINGS':
          applySettings(message.settings || {});
          sendResponse(buildStatusPayload());
          return false;

        default:
          return undefined;
      }
    });
  }

  async function safeInit(label, fn) {
    try {
      await fn();
    } catch (err) {
      log('warn', `Init failed (${label}):`, err);
    }
  }

  async function bootstrap() {
    if (!sel.isGeminiAppPage()) return;

    const loaded = await root.settings.load();
    currentSettings = loaded;
    setDebug(currentSettings.debugLogs);

    // Short-circuit ephemeral /usage background tabs: only run usageLimits scraper
    if (root.usageLimits?.isUsagePage?.()) {
      if (usageLimits) await safeInit('usageLimits', () => usageLimits.init(currentSettings));
      if (!root.usageLimits?.isBgUsageTab?.()) {
        window.addEventListener('popstate', () => {
          if (!root.usageLimits?.isUsagePage?.()) window.location.reload();
        });
      }
      return;
    }

    if (githubRefresh) await safeInit('githubRefresh', () => githubRefresh.init(currentSettings));
    if (trash) await safeInit('trash', () => trash.init(currentSettings));
    if (folders) await safeInit('folders', () => folders.init(currentSettings));
    await safeInit('bulkDelete', () => bulkDelete.init(currentSettings));
    if (handoff) await safeInit('handoff', () => handoff.init());
    if (palette) await safeInit('palette', () => palette.init());
    if (outline) await safeInit('outline', () => outline.init());
    if (prompts) await safeInit('prompts', () => prompts.init());
    if (tags) await safeInit('tags', () => tags.init());
    if (tokenCounter) await safeInit('tokenCounter', () => tokenCounter.init(currentSettings));
    if (usageLimits) await safeInit('usageLimits', () => usageLimits.init(currentSettings));
    if (forkChat) await safeInit('forkChat', () => forkChat.init());
    if (layoutMode) await safeInit('layoutMode', () => layoutMode.init(currentSettings));

    root.settings.onChange((next) => {
      applySettings(next);
    });
    if (syncEngine) await safeInit('syncEngine', () => syncEngine.init());
    if (gistSyncEngine) await safeInit('gistSyncEngine', () => gistSyncEngine.init());

    setupMessageBridge();

    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) handleRouteChange();
    });
    setInterval(() => {
      if (!document.hidden) handleRouteChange();
    }, 1500);

    setTimeout(() => {
      if (trash) trash.scheduleSync();
      if (folders) folders.scheduleSync();
      bulkDelete.scheduleSync();
    }, 600);

    log('debug', 'Groupir ready on', window.location.href);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
  } else {
    bootstrap();
  }
})();
