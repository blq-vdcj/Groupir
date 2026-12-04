(() => {
  'use strict';

  const root = globalThis.Groupir;
  const { PopupTabBridge, PopupSettingsPanel } = root.popup;

  const tabBridge = new PopupTabBridge();
  const settingsPanel = new PopupSettingsPanel(tabBridge);

  tabBridge.init();
  settingsPanel.init();

  (async () => {
    await settingsPanel.load();
    await tabBridge.refreshTabStatus();
  })();
})();
