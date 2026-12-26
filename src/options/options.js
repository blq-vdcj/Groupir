(() => {
  'use strict';

  const root = globalThis.Groupir;
  const api = root.extApi;
  const syncEngine = root.syncEngine;
  const gistEngine = root.gistSyncEngine;
  const { OptionsSyncCard, OptionsGistCard, OptionsBackupCard } = root.options;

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
  let gistCard = null;
  let backupCard = null;

  async function refreshAll() {
    const manifest = api?.runtime?.getManifest ? api.runtime.getManifest() : null;
    if (manifest?.version && versionBadge) {
      versionBadge.textContent = `v${manifest.version}`;
    }

    const [status, gistStatus, summary] = await Promise.all([
      syncEngine.getSyncStatus(),
      gistEngine.getStatus(),
      syncEngine.getLocalSummary(),
    ]);

    syncCard.render(status);
    gistCard.render(gistStatus);
    backupCard.renderSummary(summary);
  }

  syncCard = new OptionsSyncCard({ showBanner, refreshAll });
  gistCard = new OptionsGistCard({ showBanner, refreshAll });
  backupCard = new OptionsBackupCard({ showBanner, refreshAll });
  syncCard.init();
  gistCard.init();
  backupCard.init();

  let refreshTimer = null;
  const IGNORED_KEYS = new Set([
    root.schema.STORAGE_KEYS.USAGE_LIMITS,
    root.schema.STORAGE_KEYS.PENDING_CHAT,
  ]);

  if (api?.storage?.onChanged) {
    api.storage.onChanged.addListener((changes) => {
      const relevant = Object.keys(changes || {}).some((k) => !IGNORED_KEYS.has(k));
      if (!relevant) return;
      if (refreshTimer) clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        refreshTimer = null;
        refreshAll();
      }, 150);
    });
  }

  refreshAll();
})();
