(() => {
  'use strict';

  const root = globalThis.Groupir;
  const api = root.extApi;
  const syncEngine = root.syncEngine;
  const { OptionsSyncCard, OptionsBackupCard } = root.options;

  const versionBadge = document.getElementById('version-badge');
  const feedbackBanner = document.getElementById('feedback-banner');
  let bannerTimer = null;

  function showBanner(message, variant = 'info', durationMs = 5000) {
    if (bannerTimer) {
      clearTimeout(bannerTimer);
      bannerTimer = null;
    }
    feedbackBanner.hidden = false;
    feedbackBanner.className = `banner banner-${variant}`;
    feedbackBanner.textContent = message;
    if (durationMs > 0) {
      bannerTimer = setTimeout(() => {
        feedbackBanner.hidden = true;
      }, durationMs);
    }
  }

  let syncCard = null;
  let backupCard = null;

  async function refreshAll() {
    const manifest = api?.runtime?.getManifest ? api.runtime.getManifest() : null;
    if (manifest?.version && versionBadge) {
      versionBadge.textContent = `v${manifest.version}`;
    }

    const [status, summary] = await Promise.all([
      syncEngine.getSyncStatus(),
      syncEngine.getLocalSummary(),
    ]);

    syncCard.render(status);
    backupCard.renderSummary(summary);
  }

  syncCard = new OptionsSyncCard({ showBanner, refreshAll });
  backupCard = new OptionsBackupCard({ showBanner, refreshAll });
  syncCard.init();
  backupCard.init();

  if (api?.storage?.onChanged) {
    api.storage.onChanged.addListener(() => {
      refreshAll();
    });
  }

  refreshAll();
})();
