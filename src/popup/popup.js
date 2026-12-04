(() => {
  'use strict';

  const root = globalThis.Groupir;
  const api = root.extApi || (typeof browser !== 'undefined' ? browser : chrome);
  const settingsApi = root.settings;
  const syncEngine = root.syncEngine;

  const statusDot = document.getElementById('status-dot');
  const statusText = document.getElementById('status-text');
  const statusMeta = document.getElementById('status-meta');
  const btnToggleSelect = document.getElementById('btn-toggle-select');
  const btnHandoff = document.getElementById('btn-handoff');
  const secondaryActionsRow = document.getElementById('secondary-actions-row');
  const btnNewFolder = document.getElementById('btn-new-folder');
  const btnOpenTrash = document.getElementById('btn-open-trash');
  const btnSecondary = document.getElementById('btn-secondary-action');
  const versionBadge = document.getElementById('version-badge');

  const optEnableFolders = document.getElementById('opt-enable-folders');
  const optHideFoldered = document.getElementById('opt-hide-foldered');
  const rowHideFoldered = document.getElementById('row-hide-foldered');
  const optEnableTrash = document.getElementById('opt-enable-trash');
  const optTrashPurge = document.getElementById('opt-trash-purge');
  const rowTrashPurge = document.getElementById('row-trash-purge');
  const optEnableSync = document.getElementById('opt-enable-sync');
  const syncHint = document.getElementById('sync-hint');
  const btnSyncNow = document.getElementById('btn-sync-now');
  const btnOpenBackup = document.getElementById('btn-open-backup');
  const optExcludePinned = document.getElementById('opt-exclude-pinned');
  const optSidebarTrigger = document.getElementById('opt-sidebar-trigger');
  const optDelay = document.getElementById('opt-delay');
  const optDebug = document.getElementById('opt-debug');

  let activeTab = null;
  let currentStatus = null;
  let secondaryMode = null;

  function formatKb(bytes) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  function setStatus(state, text, meta = '') {
    statusDot.className = `status-dot${state ? ` ${state}` : ''}`;
    statusText.textContent = text;
    statusMeta.textContent = meta;
  }

  function updateDependentControls() {
    const foldersOn = optEnableFolders.checked;
    optHideFoldered.disabled = !foldersOn;
    rowHideFoldered.classList.toggle('is-disabled', !foldersOn);

    const trashOn = optEnableTrash.checked;
    optTrashPurge.disabled = !trashOn;
    rowTrashPurge.classList.toggle('is-disabled', !trashOn);

    btnSyncNow.disabled = !optEnableSync.checked || !syncEngine.hasSyncApi();
  }

  async function refreshSyncSummary() {
    if (!syncEngine) return;
    const st = await syncEngine.getSyncStatus();
    optEnableSync.disabled = !st.available;
    btnSyncNow.disabled = !st.available || !st.enabled;

    if (!st.available) {
      syncHint.textContent = 'Unavailable in this context';
    } else if (!st.enabled) {
      syncHint.textContent = 'Paused on this device (local only)';
    } else if (st.lastError === 'quota_exceeded') {
      syncHint.textContent = `Quota exceeded (${formatKb(st.bytesUsed)} / 100 KB)`;
    } else if (st.lastError) {
      syncHint.textContent = `Sync warning: ${st.lastError}`;
    } else {
      syncHint.textContent = `${st.lastSyncAt ? 'Synced' : 'Active'} · ${formatKb(st.bytesUsed)} / ${formatKb(st.quotaBytes)} (${st.percentUsed}%)`;
    }
  }

  function renderConnectedState(status) {
    currentStatus = status;
    const diag = status.diagnostics || {};
    const recent = diag.recentConversations ?? 0;
    const pinned = diag.pinnedConversations ?? 0;
    const foldersOn = Boolean(status.foldersEnabled);
    const folderCount = status.folderCount ?? 0;
    const trashOn = Boolean(status.trashEnabled);
    const trashCount = status.trashCount ?? 0;

    const metaParts = [`${recent} recent`];
    if (pinned > 0) metaParts.push(`${pinned} pinned`);
    if (foldersOn) metaParts.push(`${folderCount} folder${folderCount === 1 ? '' : 's'}`);
    if (trashOn && trashCount > 0) metaParts.push(`${trashCount} in Trash`);

    const busy = Boolean(status.isDeleting || status.isPurgingTrash);

    setStatus(
      'ok',
      status.selectionMode ? 'Selection mode active' : 'Connected to Gemini',
      metaParts.join(' · ')
    );

    btnToggleSelect.disabled = busy;
    btnToggleSelect.textContent = busy
      ? 'Deleting…'
      : status.selectionMode
        ? 'Exit selection mode'
        : 'Enable multi-select';

    secondaryMode = 'load-more';
    btnHandoff.hidden = false;
    btnHandoff.disabled = busy;
    secondaryActionsRow.hidden = false;
    btnNewFolder.hidden = !foldersOn;
    btnNewFolder.disabled = busy;

    btnOpenTrash.hidden = !trashOn;
    btnOpenTrash.disabled = busy;
    btnOpenTrash.textContent = trashCount > 0 ? `Trash (${trashCount})` : 'Trash';

    btnSecondary.hidden = false;
    btnSecondary.disabled = busy;
    btnSecondary.textContent = 'Load more';
  }

  async function queryActiveTab() {
    const tabs = await api.tabs.query({ active: true, currentWindow: true });
    return tabs && tabs.length > 0 ? tabs[0] : null;
  }

  async function refreshTabStatus() {
    activeTab = await queryActiveTab();
    const url = activeTab?.url || '';
    const isGemini = /^https:\/\/gemini\.google\.com\/($|(?:u\/\d+\/)?app(?:[/?#]|$))/i.test(url);

    if (!isGemini) {
      setStatus(
        'warn',
        'Gemini tab not detected',
        'Open gemini.google.com/app to organize folders, use Trash, or bulk delete conversations.'
      );
      btnToggleSelect.disabled = false;
      btnToggleSelect.textContent = 'Open gemini.google.com/app';
      secondaryMode = null;
      btnHandoff.hidden = true;
      secondaryActionsRow.hidden = true;
      btnNewFolder.hidden = true;
      btnOpenTrash.hidden = true;
      btnSecondary.hidden = true;
      currentStatus = null;
      return;
    }

    try {
      const response = await api.tabs.sendMessage(activeTab.id, { type: 'RGI_GET_STATUS' });
      if (response && response.ok) {
        renderConnectedState(response);
        return;
      }
    } catch {
      // Content script not yet injected
    }

    setStatus(
      'warn',
      'Reload required on this tab',
      'This Gemini tab was open before the extension loaded.'
    );
    btnToggleSelect.disabled = false;
    btnToggleSelect.textContent = 'Reload Gemini tab';
    secondaryMode = null;
    btnHandoff.hidden = true;
    secondaryActionsRow.hidden = true;
    btnNewFolder.hidden = true;
    btnOpenTrash.hidden = true;
    btnSecondary.hidden = true;
    currentStatus = { needsReload: true };
  }

  async function syncSettingsToTab(nextSettings) {
    if (!activeTab || !currentStatus || currentStatus.needsReload) return;
    try {
      const resp = await api.tabs.sendMessage(activeTab.id, {
        type: 'RGI_UPDATE_SETTINGS',
        settings: nextSettings,
      });
      if (resp && resp.ok) {
        renderConnectedState(resp);
      }
    } catch {
      // Ignore if tab navigated away
    }
  }

  async function loadSettingsUI() {
    const manifest = api.runtime.getManifest ? api.runtime.getManifest() : null;
    if (manifest?.version && versionBadge) {
      versionBadge.textContent = `v${manifest.version}`;
    }

    const s = await settingsApi.load();
    optEnableFolders.checked = s.enableFolders;
    optHideFoldered.checked = s.hideFolderedFromRecent;
    optEnableTrash.checked = s.enableTrash;
    optTrashPurge.value = s.trashAutoPurge;
    optEnableSync.checked = s.enableSync;
    optExcludePinned.checked = s.excludePinned;
    optSidebarTrigger.checked = s.showSidebarTrigger;
    optDelay.value = String([300, 450, 800].includes(s.deleteDelayMs) ? s.deleteDelayMs : 450);
    optDebug.checked = s.debugLogs;
    updateDependentControls();
    await refreshSyncSummary();
  }

  async function handleSettingChange() {
    updateDependentControls();
    const next = await settingsApi.save({
      enableFolders: optEnableFolders.checked,
      hideFolderedFromRecent: optHideFoldered.checked,
      enableTrash: optEnableTrash.checked,
      trashAutoPurge: optTrashPurge.value,
      enableSync: optEnableSync.checked,
      excludePinned: optExcludePinned.checked,
      showSidebarTrigger: optSidebarTrigger.checked,
      deleteDelayMs: Number(optDelay.value),
      debugLogs: optDebug.checked,
    });
    await syncSettingsToTab(next);
    await refreshSyncSummary();
  }

  btnToggleSelect.addEventListener('click', async () => {
    if (!currentStatus) {
      await api.tabs.create({ url: 'https://gemini.google.com/app' });
      window.close();
      return;
    }

    if (currentStatus.needsReload && activeTab) {
      await api.tabs.reload(activeTab.id);
      window.close();
      return;
    }

    if (!activeTab) return;
    try {
      const resp = await api.tabs.sendMessage(activeTab.id, { type: 'RGI_TOGGLE_SELECTION' });
      if (resp && resp.ok) {
        renderConnectedState(resp);
        if (resp.selectionMode) window.close();
      }
    } catch {
      await refreshTabStatus();
    }
  });

  btnHandoff.addEventListener('click', async () => {
    if (!activeTab) return;
    try {
      await api.tabs.sendMessage(activeTab.id, { type: 'RGI_OPEN_HANDOFF' });
      window.close();
    } catch {
      await refreshTabStatus();
    }
  });

  btnNewFolder.addEventListener('click', async () => {
    if (!activeTab) return;
    try {
      await api.tabs.sendMessage(activeTab.id, { type: 'RGI_NEW_FOLDER' });
      window.close();
    } catch {
      await refreshTabStatus();
    }
  });

  btnOpenTrash.addEventListener('click', async () => {
    if (!activeTab) return;
    try {
      await api.tabs.sendMessage(activeTab.id, { type: 'RGI_OPEN_TRASH' });
      window.close();
    } catch {
      await refreshTabStatus();
    }
  });

  btnSecondary.addEventListener('click', async () => {
    if (secondaryMode !== 'load-more' || !activeTab) return;
    btnSecondary.disabled = true;
    btnSecondary.textContent = 'Loading…';
    try {
      const resp = await api.tabs.sendMessage(activeTab.id, { type: 'RGI_LOAD_MORE' });
      if (resp && resp.ok) renderConnectedState(resp);
    } catch {
      await refreshTabStatus();
    }
  });

  btnSyncNow.addEventListener('click', async () => {
    btnSyncNow.disabled = true;
    btnSyncNow.textContent = 'Syncing…';
    const res = await syncEngine.syncNow();
    btnSyncNow.textContent = res.ok ? 'Synced' : 'Failed';
    await refreshSyncSummary();
    await refreshTabStatus();
    setTimeout(() => {
      btnSyncNow.textContent = 'Sync now';
      updateDependentControls();
    }, 1500);
  });

  btnOpenBackup.addEventListener('click', async () => {
    if (api.runtime && typeof api.runtime.openOptionsPage === 'function') {
      await api.runtime.openOptionsPage();
      window.close();
    }
  });

  optEnableFolders.addEventListener('change', handleSettingChange);
  optHideFoldered.addEventListener('change', handleSettingChange);
  optEnableTrash.addEventListener('change', handleSettingChange);
  optTrashPurge.addEventListener('change', handleSettingChange);
  optEnableSync.addEventListener('change', async () => {
    await handleSettingChange();
    if (optEnableSync.checked) {
      await syncEngine.syncNow();
      await refreshSyncSummary();
    }
  });
  optExcludePinned.addEventListener('change', handleSettingChange);
  optSidebarTrigger.addEventListener('change', handleSettingChange);
  optDelay.addEventListener('change', handleSettingChange);
  optDebug.addEventListener('change', handleSettingChange);

  (async () => {
    await loadSettingsUI();
    await refreshTabStatus();
  })();
})();
