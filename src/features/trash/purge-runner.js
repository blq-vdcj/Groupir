(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, isTypingTarget, showToast, log } = root.dom;
  const sel = root.selectors;
  const deleter = root.deleter;

  // Executes manual and scheduled permanent deletions for trashed folders & conversations
  class TrashPurgeRunner {
    constructor(controller) {
      this.ctrl = controller;
      this.isPurging = false;
      this.abortPurge = false;
      this.progress = { completed: 0, total: 0, failed: 0 };
      this.initialTimeout = null;
      this.intervalId = null;
      this._lastUnloadedAutoSig = '';
    }

    startAutoScheduler() {
      this.initialTimeout = setTimeout(() => this.checkAutoPurge(), 2800);
      this.intervalId = setInterval(() => this.checkAutoPurge(), 30000);
    }

    async purgeItems({ folderIds = [], convKeys = [], silentAuto = false }) {
      if (this.isPurging || root.features?.bulkDelete?.isDeleting) {
        return { purgedFolders: 0, purgedConvs: 0, unloaded: 0, failed: 0 };
      }

      const folderSet = new Set(folderIds);
      const convKeySet = new Set(convKeys.map(canonicalKey).filter(Boolean));
      if (folderSet.size === 0 && convKeySet.size === 0) {
        return { purgedFolders: 0, purgedConvs: 0, unloaded: 0, failed: 0 };
      }

      this.isPurging = true;
      this.abortPurge = false;

      const store = this.ctrl.store;
      const purgedFolders = folderSet.size > 0 ? store.removeFolders(folderSet) : 0;
      if (purgedFolders > 0) await store.save();

      const targetConvs = store.state.conversations.filter((c) => convKeySet.has(c.key));
      const liveTargets = [];
      let unloadedCount = 0;

      for (const item of targetConvs) {
        const live = sel.findConversationById(item.id, {
          includeHiddenByFolders: true,
          includeTrashed: true,
        });
        if (live) {
          liveTargets.push({ ...live, _trashKey: item.key });
        } else {
          unloadedCount += 1;
        }
      }

      let purgedConvs = 0;
      let failedCount = 0;
      let cancelled = false;
      let firstErrorReason = '';

      if (liveTargets.length > 0) {
        this.progress = { completed: 0, total: liveTargets.length, failed: 0 };
        if (this.ctrl.modal.isOpen()) this.ctrl.modal.render();

        for (const t of liveTargets) {
          if (t.rowEl && t.rowEl.isConnected) {
            t.rowEl.classList.remove('rgi-row-in-trash-hidden', 'rgi-row-in-folder-hidden');
            t.rowEl.classList.add('rgi-row-pending-delete');
          }
        }

        let deletedSinceSave = 0;
        try {
          const summary = await deleter.deleteConversations(liveTargets, {
            delayMs: this.ctrl.settings.deleteDelayMs,
            shouldAbort: () => this.abortPurge,
            onProgress: (info) => {
              this.progress = {
                completed: info.index,
                total: info.total,
                failed: info.failed,
                etaMs: info.etaMs ?? null,
              };
              if (info.status === 'deleted' && info.current) {
                const delKey = info.current._trashKey || canonicalKey(info.current.id);
                if (delKey) {
                  store.removeConversations(new Set([delKey]));
                  deletedSinceSave += 1;
                  if (deletedSinceSave >= 3) {
                    deletedSinceSave = 0;
                    store.save({ sync: false });
                  }
                }
              }
              if (this.ctrl.modal.isOpen()) this.ctrl.modal.updateProgressUI();
            },
          });

          purgedConvs = summary.succeeded;
          failedCount = summary.failed;
          cancelled = summary.cancelled;
          firstErrorReason = summary.errors?.[0]?.reason || '';

          const deletedKeys = new Set(summary.deletedIds.map(canonicalKey).filter(Boolean));
          if (deletedKeys.size > 0) {
            store.removeConversations(deletedKeys);
            await store.save();
          }
        } finally {
          for (const t of liveTargets) {
            if (t.rowEl && t.rowEl.isConnected) {
              t.rowEl.classList.remove('rgi-row-pending-delete');
            }
          }
        }
      }

      this.isPurging = false;
      this.abortPurge = false;
      this.ctrl.syncUI();
      root.features?.bulkDelete?.scheduleSync?.();
      if (this.ctrl.modal.isOpen()) this.ctrl.modal.render();

      this._notifyOutcome({
        silentAuto,
        cancelled,
        purgedFolders,
        purgedConvs,
        unloadedCount,
        failedCount,
        firstErrorReason,
      });

      return { purgedFolders, purgedConvs, unloaded: unloadedCount, failed: failedCount };
    }

    _notifyOutcome({
      silentAuto,
      cancelled,
      purgedFolders,
      purgedConvs,
      unloadedCount,
      failedCount,
      firstErrorReason = '',
    }) {
      if (silentAuto) {
        const totalAuto = purgedFolders + purgedConvs;
        if (totalAuto > 0) {
          showToast(`Auto-purged ${totalAuto} expired item${totalAuto > 1 ? 's' : ''} from Trash.`, 'info');
        }
        return;
      }

      const parts = [];
      if (purgedFolders > 0) parts.push(`${purgedFolders} folder${purgedFolders > 1 ? 's' : ''}`);
      if (purgedConvs > 0) parts.push(`${purgedConvs} conversation${purgedConvs > 1 ? 's' : ''}`);

      if (cancelled) {
        showToast(
          `Purge stopped${parts.length > 0 ? `: ${parts.join(' and ')} deleted` : ''}.`,
          'info'
        );
      } else if (parts.length > 0 && unloadedCount === 0 && failedCount === 0) {
        showToast(`Permanently deleted ${parts.join(' and ')}.`, 'success');
      } else if (parts.length > 0 || unloadedCount > 0 || failedCount > 0) {
        const notes = [];
        if (unloadedCount > 0) {
          notes.push(`${unloadedCount} older chat${unloadedCount > 1 ? 's' : ''} not loaded in sidebar`);
        }
        if (failedCount > 0) {
          notes.push(firstErrorReason ? `${failedCount} failed: ${firstErrorReason}` : `${failedCount} failed`);
        }
        showToast(
          `${parts.length > 0 ? `Deleted ${parts.join(' and ')}` : 'Nothing purged'}${
            notes.length > 0 ? ` (${notes.join('; ')})` : ''
          }.`,
          failedCount > 0 ? 'error' : 'info',
          6000
        );
      }
    }

    async checkAutoPurge() {
      if (!this.ctrl.isEnabled() || this.isPurging || root.features?.bulkDelete?.isDeleting) return;
      if (document.hidden || document.documentElement.classList.contains('rgi-zen-mode')) return;
      if (isTypingTarget()) return;
      if (sel.getOpenOverlayMenus().length > 0 || sel.getOpenGeminiDialogs().length > 0) return;

      const durationMs = root.settings.TRASH_PURGE_POLICIES[this.ctrl.getPolicy()];
      if (!durationMs) return;

      const { folderIds, convKeys } = this.ctrl.store.getExpired(durationMs);
      if (folderIds.length === 0 && convKeys.length === 0) return;

      const sidebarCount = sel.getConversations({
        excludePinned: false,
        includeHiddenByFolders: true,
        includeTrashed: true,
      }).length;
      const autoSig = `${folderIds.join(',')}|${convKeys.join(',')}|${sidebarCount}`;
      if (folderIds.length === 0 && autoSig === this._lastUnloadedAutoSig) return;

      log('debug', 'Running Trash auto-purge:', { folderIds, convKeys });
      const res = await this.purgeItems({ folderIds, convKeys, silentAuto: true });
      if (res.purgedConvs === 0 && res.unloaded > 0) {
        this._lastUnloadedAutoSig = autoSig;
      } else {
        this._lastUnloadedAutoSig = '';
      }
    }
  }

  root.trash = Object.assign(root.trash || {}, { TrashPurgeRunner });
})();
