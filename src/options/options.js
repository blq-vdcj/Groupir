(() => {
  'use strict';

  const root = globalThis.ReGroupIni;
  const api = root.extApi;
  const settingsApi = root.settings;
  const syncEngine = root.syncEngine;

  const versionBadge = document.getElementById('version-badge');
  const feedbackBanner = document.getElementById('feedback-banner');

  const optEnableSync = document.getElementById('opt-enable-sync');
  const syncDot = document.getElementById('sync-dot');
  const syncStatusText = document.getElementById('sync-status-text');
  const syncMetaPill = document.getElementById('sync-meta-pill');
  const syncQuotaFill = document.getElementById('sync-quota-fill');
  const syncDetails = document.getElementById('sync-details');
  const btnSyncNow = document.getElementById('btn-sync-now');

  const statFolders = document.getElementById('stat-folders');
  const statChats = document.getElementById('stat-chats');
  const statTrash = document.getElementById('stat-trash');
  const statAccounts = document.getElementById('stat-accounts');
  const optExportTrash = document.getElementById('opt-export-trash');
  const btnExportJson = document.getElementById('btn-export-json');

  const importFileInput = document.getElementById('import-file-input');
  const importPreview = document.getElementById('import-preview');
  const btnImportJson = document.getElementById('btn-import-json');

  const btnClearLocal = document.getElementById('btn-clear-local');
  const btnClearSync = document.getElementById('btn-clear-sync');

  let parsedImport = null;
  let bannerTimer = null;

  function formatKb(bytes) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  function formatTimestamp(ts) {
    if (!ts) return 'Never';
    try {
      return new Date(ts).toLocaleString();
    } catch {
      return 'Recently';
    }
  }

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

  async function refreshAll() {
    const manifest = api?.runtime?.getManifest ? api.runtime.getManifest() : null;
    if (manifest?.version && versionBadge) {
      versionBadge.textContent = `v${manifest.version}`;
    }

    const [status, summary] = await Promise.all([
      syncEngine.getSyncStatus(),
      syncEngine.getLocalSummary(),
    ]);

    optEnableSync.checked = status.enabled;
    optEnableSync.disabled = !status.available;
    btnSyncNow.disabled = !status.available || !status.enabled;

    syncMetaPill.textContent = `${formatKb(status.bytesUsed)} / ${formatKb(status.quotaBytes)}`;
    syncQuotaFill.style.width = `${status.percentUsed}%`;
    syncQuotaFill.className = `quota-fill${
      status.percentUsed >= 90 ? ' danger' : status.percentUsed >= 70 ? ' warn' : ''
    }`;

    if (!status.available) {
      syncDot.className = 'status-dot error';
      syncStatusText.textContent = 'Firefox Sync unavailable in this context';
      syncDetails.textContent = 'Your data remains safely stored in local extension storage.';
    } else if (!status.enabled) {
      syncDot.className = 'status-dot';
      syncStatusText.textContent = 'Firefox Sync is paused on this device';
      syncDetails.textContent = status.hasRemoteData
        ? `Cloud copy holds ${formatKb(status.bytesUsed)} (${status.chunkCount} chunk${status.chunkCount === 1 ? '' : 's'}).`
        : 'Enable the switch above to sync across your Firefox devices.';
    } else if (status.lastError === 'quota_exceeded') {
      syncDot.className = 'status-dot error';
      syncStatusText.textContent = 'Sync quota exceeded (> 100 KB)';
      syncDetails.textContent = 'All data is safely kept locally. Use Export JSON or trim very long folder instructions.';
    } else if (status.lastError) {
      syncDot.className = 'status-dot warn';
      syncStatusText.textContent = 'Sync warning';
      syncDetails.textContent = `Last error: ${status.lastError}`;
    } else {
      syncDot.className = 'status-dot ok';
      syncStatusText.textContent = status.lastSyncAt ? 'Firefox Sync active' : 'Firefox Sync enabled';
      const bits = [`Last sync: ${formatTimestamp(status.lastSyncAt)}`];
      if (status.chunkCount > 0) {
        bits.push(`${status.chunkCount} chunk${status.chunkCount === 1 ? '' : 's'}${status.compressed ? ' · gzip' : ''}`);
      }
      syncDetails.textContent = bits.join(' · ');
    }

    statFolders.textContent = String(summary.folders);
    statChats.textContent = String(summary.filedChats);
    statTrash.textContent = String(summary.trashFolders + summary.trashChats);
    statAccounts.textContent = String(summary.accounts);
  }

  optEnableSync.addEventListener('change', async () => {
    const enabled = optEnableSync.checked;
    await settingsApi.save({ enableSync: enabled }, { fromSync: true });
    if (enabled) {
      btnSyncNow.disabled = true;
      btnSyncNow.textContent = 'Syncing…';
      const res = await syncEngine.syncNow();
      btnSyncNow.textContent = 'Sync now';
      if (res.ok) {
        showBanner('Firefox Sync enabled and synchronized.', 'ok');
      } else {
        showBanner(`Firefox Sync enabled, but sync reported: ${res.error}.`, 'error');
      }
    } else {
      showBanner('Firefox Sync paused on this device. Local storage remains active.', 'info');
    }
    await refreshAll();
  });

  btnSyncNow.addEventListener('click', async () => {
    btnSyncNow.disabled = true;
    btnSyncNow.textContent = 'Syncing…';
    const res = await syncEngine.syncNow();
    btnSyncNow.textContent = 'Sync now';
    if (res.ok) {
      const label =
        res.direction === 'merge'
          ? 'Merged local and remote Firefox Sync changes.'
          : res.direction === 'pull'
            ? 'Pulled latest changes from Firefox Sync.'
            : res.direction === 'push'
              ? 'Pushed local changes to Firefox Sync.'
              : 'Already up to date with Firefox Sync.';
      showBanner(label, 'ok');
    } else if (res.error === 'quota_exceeded') {
      showBanner('Sync data exceeds the 100 KB Firefox Sync limit. Local data is untouched — use Export JSON.', 'error', 7000);
    } else {
      showBanner(`Sync failed: ${res.error || 'unknown error'}.`, 'error');
    }
    await refreshAll();
  });

  btnExportJson.addEventListener('click', async () => {
    try {
      const payload = await syncEngine.exportBackup({ includeTrash: optExportTrash.checked });
      const json = JSON.stringify(payload, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const dateTag = new Date().toISOString().slice(0, 10);

      const link = document.createElement('a');
      link.href = url;
      link.download = `regroupini-backup-${dateTag}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);

      showBanner(`Downloaded regroupini-backup-${dateTag}.json.`, 'ok');
    } catch (err) {
      showBanner(`Export failed: ${err?.message || 'unexpected error'}.`, 'error');
    }
  });

  importFileInput.addEventListener('change', async () => {
    parsedImport = null;
    btnImportJson.disabled = true;
    importPreview.hidden = true;

    const file = importFileInput.files && importFileInput.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      importPreview.hidden = false;
      importPreview.className = 'import-preview is-error';
      importPreview.textContent = 'File is larger than the 5 MB safety limit.';
      return;
    }

    try {
      const text = await file.text();
      const result = syncEngine.parseBackupFile(text);
      importPreview.hidden = false;

      if (!result.ok) {
        importPreview.className = 'import-preview is-error';
        importPreview.textContent = result.error;
        return;
      }

      parsedImport = result;
      btnImportJson.disabled = false;
      const c = result.counts;
      const trashTotal = c.trashFolders + c.trashChats;
      const dateStr = result.exportedAt ? ` · exported ${formatTimestamp(result.exportedAt)}` : '';
      importPreview.className = 'import-preview is-valid';
      importPreview.textContent = `Valid backup: ${c.folders} folder${c.folders === 1 ? '' : 's'}, ${c.filedChats} filed chat${c.filedChats === 1 ? '' : 's'}, ${trashTotal} in Trash (${c.accounts} account${c.accounts === 1 ? '' : 's'}${dateStr}).`;
    } catch {
      importPreview.hidden = false;
      importPreview.className = 'import-preview is-error';
      importPreview.textContent = 'Could not read the selected file.';
    }
  });

  btnImportJson.addEventListener('click', async () => {
    if (!parsedImport || !parsedImport.ok) return;
    const modeRadio = document.querySelector('input[name="import-mode"]:checked');
    const mode = modeRadio && modeRadio.value === 'replace' ? 'replace' : 'merge';

    btnImportJson.disabled = true;
    btnImportJson.textContent = 'Importing…';

    const res = await syncEngine.importBackup(parsedImport, { mode });
    btnImportJson.textContent = 'Import backup';

    if (res.ok) {
      parsedImport = null;
      importFileInput.value = '';
      importPreview.hidden = true;
      const syncNote =
        res.sync && !res.sync.ok && res.sync.error === 'quota_exceeded'
          ? ' (Saved locally; Firefox Sync 100 KB quota exceeded.)'
          : res.sync && res.sync.ok
            ? ' and synced to Firefox Sync.'
            : '.';
      showBanner(
        mode === 'replace'
          ? `Backup imported (replaced existing data)${syncNote}`
          : `Backup merged cleanly${syncNote}`,
        'ok'
      );
    } else {
      btnImportJson.disabled = false;
      showBanner(`Import failed: ${res.error || 'invalid backup'}.`, 'error');
    }

    await refreshAll();
  });

  function wireTwoStepDangerButton(btn, defaultLabel, onConfirm) {
    let armed = false;
    let timer = null;

    const reset = () => {
      armed = false;
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      btn.classList.remove('is-confirming');
      btn.textContent = defaultLabel;
    };

    btn.addEventListener('click', async () => {
      if (!armed) {
        armed = true;
        btn.classList.add('is-confirming');
        btn.textContent = 'Confirm?';
        timer = setTimeout(reset, 4500);
        return;
      }
      reset();
      btn.disabled = true;
      try {
        await onConfirm();
      } finally {
        btn.disabled = false;
      }
    });
  }

  wireTwoStepDangerButton(btnClearLocal, 'Clear local', async () => {
    await syncEngine.clearLocalData();
    showBanner('Cleared local folders and Trash on this device.', 'info');
    await refreshAll();
  });

  wireTwoStepDangerButton(btnClearSync, 'Clear cloud sync', async () => {
    await syncEngine.clearSyncCloudData();
    showBanner('Cleared ReGroupIni data from Firefox Sync cloud storage.', 'info');
    await refreshAll();
  });

  if (api?.storage?.onChanged) {
    api.storage.onChanged.addListener(() => {
      refreshAll();
    });
  }

  refreshAll();
})();
