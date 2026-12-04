(() => {
  'use strict';

  const root = globalThis.Groupir;
  const { PopupTabBridge, PopupSettingsPanel, PopupGithubPanel } = root.popup;

  const tabBridge = new PopupTabBridge();
  const settingsPanel = new PopupSettingsPanel(tabBridge);
  const githubPanel = new PopupGithubPanel(tabBridge);

  tabBridge.init();
  settingsPanel.init();
  githubPanel.init();

  (async () => {
    await settingsPanel.load();
    await githubPanel.load();
    await tabBridge.refreshTabStatus();
    githubPanel.syncFromTabStatus(tabBridge.currentStatus);
  })();
})();
