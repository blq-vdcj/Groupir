(() => {
  'use strict';

  const root = globalThis.Groupir;
  const { PopupTabBridge, PopupSettingsPanel, PopupGistPanel, PopupGithubPanel } = root.popup;

  const tabBridge = new PopupTabBridge();
  const settingsPanel = new PopupSettingsPanel(tabBridge);
  const gistPanel = new PopupGistPanel(tabBridge);
  const githubPanel = new PopupGithubPanel(tabBridge);

  tabBridge.init();
  settingsPanel.init();
  gistPanel.init();
  githubPanel.init();

  (async () => {
    await settingsPanel.load();
    await gistPanel.load();
    await githubPanel.load();
    await tabBridge.refreshTabStatus();
    githubPanel.syncFromTabStatus(tabBridge.currentStatus);
  })();
})();
