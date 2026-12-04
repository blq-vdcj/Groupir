(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { showToast, log } = root.dom;
  const sel = root.selectors;
  const deleter = root.deleter;

  // Instant reversible soft-delete into Trash (used when enableTrash is ON)
  async function executeTrashSoftDelete(ctrl, { convs, folderIds, folderItemsToDelete }) {
    const foldersApi = root.features?.folders;
    const trashApi = root.features?.trash;

    // Capture original folder links BEFORE folders are removed (for hideFolderedFromRecent=false)
    const convOriginMap = new Map();
    for (const c of convs) {
      const info = foldersApi?.getFolderInfoForConversation?.(c.id);
      if (info) convOriginMap.set(c.id, info);
    }

    let folderRes = { deletedFolders: 0, returnedChats: 0, promotedSubs: 0, deletedSnapshots: [] };
    if (folderIds.length > 0 && foldersApi) {
      folderRes = await foldersApi.bulkDeleteFolders(folderIds);
    }

    const convPayload = [];
    const seen = new Set();
    for (const c of convs) {
      if (seen.has(c.id)) continue;
      seen.add(c.id);
      const origin = convOriginMap.get(c.id);
      convPayload.push({
        id: c.id,
        rawId: c.rawId,
        title: c.title,
        url: c.url,
        originalFolderId: origin ? origin.folderId : null,
        originalFolderName: origin ? origin.folderName : null,
      });
    }
    for (const item of folderItemsToDelete) {
      if (seen.has(item.id)) continue;
      seen.add(item.id);
      convPayload.push({
        key: item.key,
        id: item.id,
        rawId: item.rawId,
        title: item.title,
        url: item.url,
        originalFolderId: item.originalFolderId || item.folderId || null,
        originalFolderName: item.originalFolderName || null,
      });
    }

    if (convPayload.length > 0) {
      await foldersApi?.onConversationsDeleted?.(convPayload.map((c) => c.id));
    }

    const res = await trashApi.moveToTrash({
      folders: folderRes.deletedSnapshots,
      conversations: convPayload,
    });

    for (const c of convPayload) ctrl.selectedIds.delete(c.id);
    ctrl.toggleSelectionMode(false);

    const parts = [];
    if (res.addedFolders > 0) parts.push(`${res.addedFolders} folder${res.addedFolders > 1 ? 's' : ''}`);
    if (res.addedConvs > 0) parts.push(`${res.addedConvs} conversation${res.addedConvs > 1 ? 's' : ''}`);
    if (parts.length > 0) {
      const policy = trashApi.getPolicy();
      const policyNote =
        policy === 'manual' ? 'manual purge' : `auto-purge: ${trashApi.getPolicyLabel()}`;
      showToast(`Moved ${parts.join(' and ')} to Trash (${policyNote}).`, 'success');
    }
  }

  // Direct permanent stealth deletion (used when enableTrash is OFF)
  async function executePermanentDelete(ctrl, { convs, folderIds, folderItemsToDelete }) {
    const foldersApi = root.features?.folders;
    let folderRes = { deletedFolders: 0, returnedChats: 0, promotedSubs: 0, deletedSnapshots: [] };
    if (folderIds.length > 0 && foldersApi) {
      folderRes = await foldersApi.bulkDeleteFolders(folderIds);
    }

    const queueById = new Map();
    for (const c of convs) queueById.set(c.id, c);

    let unloadedFromFolders = 0;
    for (const item of folderItemsToDelete) {
      const live = sel.findConversationById(item.id, { includeHiddenByFolders: true });
      if (live) {
        queueById.set(live.id, live);
      } else {
        unloadedFromFolders += 1;
      }
    }

    const targets = Array.from(queueById.values());
    if (targets.length === 0) {
      if (folderRes.deletedFolders > 0) {
        const extras = [];
        if (folderRes.returnedChats > 0 && folderItemsToDelete.length === 0) {
          extras.push(`${folderRes.returnedChats} chat${folderRes.returnedChats > 1 ? 's' : ''} returned to Recent`);
        }
        if (unloadedFromFolders > 0) {
          extras.push(`${unloadedFromFolders} older chat${unloadedFromFolders > 1 ? 's' : ''} not loaded in sidebar`);
        }
        showToast(
          `Deleted ${folderRes.deletedFolders} folder${folderRes.deletedFolders > 1 ? 's' : ''}${
            extras.length > 0 ? ` (${extras.join(', ')})` : ''
          }.`,
          'success'
        );
        if (ctrl.selectedIds.size === 0 && (foldersApi?.getSelectedFolderIds().length || 0) === 0) {
          ctrl.toggleSelectionMode(false);
        }
      }
      return;
    }

    ctrl.isDeleting = true;
    ctrl.isPaused = false;
    ctrl.abortRequested = false;
    ctrl.selection.pendingDeleteIds = new Set(targets.map((t) => t.id));
    ctrl.progressState = { completed: 0, total: targets.length, succeeded: 0, failed: 0, etaMs: null };
    ctrl.syncUI();

    let summary;
    try {
      summary = await deleter.deleteConversations(targets, {
        delayMs: ctrl.settings.deleteDelayMs,
        shouldAbort: () => ctrl.abortRequested,
        isPaused: () => ctrl.isPaused,
        onProgress: (info) => {
          ctrl.progressState = {
            completed: info.index,
            total: info.total,
            succeeded: info.succeeded,
            failed: info.failed,
            etaMs: info.etaMs ?? null,
          };
          if (info.status === 'deleted' && info.current) {
            ctrl.selectedIds.delete(info.current.id);
            ctrl.selection.pendingDeleteIds.delete(info.current.id);
          }
          ctrl.toolbar.updateProgressUI();
        },
      });
    } finally {
      ctrl.selection.pendingDeleteIds.clear();
      ctrl.isDeleting = false;
      ctrl.isPaused = false;
      ctrl.abortRequested = false;
      document.querySelectorAll('.rgi-row-pending-delete').forEach((node) => {
        node.classList.remove('rgi-row-pending-delete');
      });
    }

    for (const deletedId of summary.deletedIds) ctrl.selectedIds.delete(deletedId);
    if (summary.deletedIds.length > 0) {
      foldersApi?.onConversationsDeleted?.(summary.deletedIds);
    }

    ctrl.syncUI();

    if (summary.errors.length > 0) log('warn', 'Bulk delete errors:', summary.errors);

    const folderPrefix =
      folderRes.deletedFolders > 0
        ? `${folderRes.deletedFolders} folder${folderRes.deletedFolders > 1 ? 's' : ''} and `
        : '';

    if (summary.cancelled) {
      showToast(
        `Deletion stopped: ${folderPrefix}${summary.succeeded} conversation${
          summary.succeeded > 1 ? 's' : ''
        } deleted${summary.failed > 0 ? `, ${summary.failed} failed` : ''}.`,
        'info'
      );
    } else if (summary.failed === 0 && unloadedFromFolders === 0) {
      showToast(
        `Deleted ${folderPrefix}${summary.succeeded} conversation${summary.succeeded > 1 ? 's' : ''}.`,
        'success'
      );
      if (ctrl.selectedIds.size === 0 && (foldersApi?.getSelectedFolderIds().length || 0) === 0) {
        ctrl.toggleSelectionMode(false);
      }
    } else {
      const noteParts = [];
      if (summary.failed > 0) {
        const firstReason = summary.errors[0]?.reason || '';
        noteParts.push(`${summary.failed} failed${firstReason ? `: ${firstReason}` : ''}`);
      }
      if (unloadedFromFolders > 0) {
        noteParts.push(`${unloadedFromFolders} older chat${unloadedFromFolders > 1 ? 's' : ''} not loaded`);
      }
      showToast(
        `Deleted ${folderPrefix}${summary.succeeded} conversation${
          summary.succeeded > 1 ? 's' : ''
        } (${noteParts.join('; ')}).`,
        summary.failed > 0 ? 'error' : 'info',
        6500
      );
    }
  }

  root.bulkDelete = Object.assign(root.bulkDelete || {}, {
    executeTrashSoftDelete,
    executePermanentDelete,
  });
})();
