(() => {
  'use strict';

  const api = typeof browser !== 'undefined' ? browser : chrome;
  const settingsApi = globalThis.ReGroupIni.settings;

  const statusDot = document.getElementById('status-dot');
  const statusText = document.getElementById('status-text');
  const statusMeta = document.getElementById('status-meta');
  const btnToggleSelect = document.getElementById('btn-toggle-select');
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
  const optExcludePinned = document.getElementById('opt-exclude-pinned');
  const optSidebarTrigger = document.getElementById('opt-sidebar-trigger');
  const optDelay = document.getElementById('opt-delay');
  const optDebug = document.getElementById('opt-debug');
  const btnClearData = document.getElementById('btn-clear-data');

  let activeTab = null;
  let currentStatus = null;
  let secondaryMode = null;
  let clearConfirmTimer = null;
  let confirmingClear = false;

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
      // Content script not yet injected (e.g. tab was already open before install)
    }

    setStatus(
      'warn',
      'Reload required on this tab',
      'This Gemini tab was open before the extension loaded.'
    );
    btnToggleSelect.disabled = false;
    btnToggleSelect.textContent = 'Reload Gemini tab';
    secondaryMode = null;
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
    optExcludePinned.checked = s.excludePinned;
    optSidebarTrigger.checked = s.showSidebarTrigger;
    optDelay.value = String(
      [300, 450, 800].includes(s.deleteDelayMs) ? s.deleteDelayMs : 450
    );
    optDebug.checked = s.debugLogs;
    updateDependentControls();
  }

  async function handleSettingChange() {
    updateDependentControls();
    const next = await settingsApi.save({
      enableFolders: optEnableFolders.checked,
      hideFolderedFromRecent: optHideFoldered.checked,
      enableTrash: optEnableTrash.checked,
      trashAutoPurge: optTrashPurge.value,
      excludePinned: optExcludePinned.checked,
      showSidebarTrigger: optSidebarTrigger.checked,
      deleteDelayMs: Number(optDelay.value),
      debugLogs: optDebug.checked,
    });
    await syncSettingsToTab(next);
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
      const resp = await api.tabs.sendMessage(activeTab.id, {
        type: 'RGI_TOGGLE_SELECTION',
      });
      if (resp && resp.ok) {
        renderConnectedState(resp);
        if (resp.selectionMode) {
          window.close();
        }
      }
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
      if (resp && resp.ok) {
        renderConnectedState(resp);
      }
    } catch {
      await refreshTabStatus();
    }
  });

  optEnableFolders.addEventListener('change', handleSettingChange);
  optHideFoldered.addEventListener('change', handleSettingChange);
  optEnableTrash.addEventListener('change', handleSettingChange);
  optTrashPurge.addEventListener('change', handleSettingChange);
  optExcludePinned.addEventListener('change', handleSettingChange);
  optSidebarTrigger.addEventListener('change', handleSettingChange);
  optDelay.addEventListener('change', handleSettingChange);
  optDebug.addEventListener('change', handleSettingChange);

  function resetClearConfirm() {
    confirmingClear = false;
    if (clearConfirmTimer) {
      clearTimeout(clearConfirmTimer);
      clearConfirmTimer = null;
    }
    btnClearData.classList.remove('is-confirming');
    btnClearData.textContent = 'Clear';
  }

  btnClearData.addEventListener('click', async () => {
    if (!confirmingClear) {
      confirmingClear = true;
      btnClearData.classList.add('is-confirming');
      btnClearData.textContent = 'Confirm?';
      clearConfirmTimer = setTimeout(resetClearConfirm, 4000);
      return;
    }
    resetClearConfirm();
    btnClearData.disabled = true;
    try {
      await api.storage.local.remove([
        'regroupini_folders_v1',
        'regroupini_trash_v1',
        'regroupini_pending_chat_v1',
      ]);
      btnClearData.textContent = 'Cleared';
      setTimeout(() => {
        btnClearData.textContent = 'Clear';
        btnClearData.disabled = false;
      }, 1500);
      await refreshTabStatus();
    } catch {
      btnClearData.disabled = false;
      btnClearData.textContent = 'Clear';
    }
  });

  (async () => {
    await loadSettingsUI();
    await refreshTabStatus();
  })();
})();
