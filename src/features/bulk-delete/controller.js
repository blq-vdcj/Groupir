(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { el, svgIcon, sleep, waitFor, syncTheme, showToast, log } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;
  const deleter = root.deleter;
  const { BulkDeleteToolbar, buildConfirmDeleteModal } = root.bulkDelete;

  class BulkDeleteFeature {
    constructor() {
      this.settings = { ...root.settings.DEFAULTS };
      this.toolbar = new BulkDeleteToolbar(this);

      this.selectionMode = false;
      this.isDeleting = false;
      this.abortRequested = false;
      this.isLoadingMore = false;

      this.selectedIds = new Set();
      this.pendingDeleteIds = new Set();
      this.lastAnchorId = null;
      this.lastAnchorChecked = true;

      this.modalEl = null;
      this.syncTimer = null;
      this.observer = null;
      this.resizeObserver = null;
      this.observedSidebar = null;
      this.mounted = false;

      this.progressState = { completed: 0, total: 0, succeeded: 0, failed: 0 };

      this._onDocumentClickCapture = this._onDocumentClickCapture.bind(this);
      this._onDocumentMouseDownCapture = this._onDocumentMouseDownCapture.bind(this);
      this._onDocumentDragStartCapture = this._onDocumentDragStartCapture.bind(this);
      this._onKeyDown = this._onKeyDown.bind(this);
      this._onMutations = this._onMutations.bind(this);
    }

    init(initialSettings) {
      if (this.mounted) return;
      this.mounted = true;
      this.settings = { ...this.settings, ...initialSettings };

      document.addEventListener('click', this._onDocumentClickCapture, true);
      document.addEventListener('mousedown', this._onDocumentMouseDownCapture, true);
      document.addEventListener('dragstart', this._onDocumentDragStartCapture, true);
      document.addEventListener('keydown', this._onKeyDown, true);

      this.observer = new MutationObserver(this._onMutations);
      if (document.body) {
        this.observer.observe(document.body, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['class', 'data-theme'],
        });
      }

      syncTheme();
      this.syncUI();
      log('debug', 'BulkDeleteFeature initialized');
    }

    updateSettings(nextSettings) {
      const prevExcludePinned = this.settings.excludePinned;
      this.settings = { ...this.settings, ...nextSettings };

      if (!prevExcludePinned && this.settings.excludePinned) {
        for (const conv of sel.getConversations({ excludePinned: false })) {
          if (conv.isPinned) this.selectedIds.delete(conv.id);
        }
      }
      this.syncUI();
    }

    getStateSnapshot() {
      const eligible = this.getEligibleConversations();
      return {
        selectionMode: this.selectionMode,
        isDeleting: this.isDeleting,
        selectedCount: eligible.filter((c) => this.selectedIds.has(c.id)).length,
        eligibleCount: eligible.length,
        diagnostics: sel.getDiagnostics(),
      };
    }

    _onMutations(mutations) {
      let relevant = false;
      for (const m of mutations) {
        if (sel.isOwnedByExtension(m.target)) continue;
        if (m.type === 'attributes') {
          if (m.target === document.body || m.target === document.documentElement) {
            relevant = true;
            break;
          }
          continue;
        }
        if (m.type === 'childList') {
          const touched = [...m.addedNodes, ...m.removedNodes];
          if (touched.length > 0 && touched.every((n) => n instanceof Element && sel.isOwnedByExtension(n))) {
            continue;
          }
        }
        relevant = true;
        break;
      }
      if (relevant) this.scheduleSync();
    }

    scheduleSync() {
      if (this.syncTimer !== null) return;
      this.syncTimer = setTimeout(() => {
        this.syncTimer = null;
        syncTheme();
        this.syncUI();
      }, 120);
    }

    getAllConversations() {
      return sel.getConversations({ excludePinned: false });
    }

    getEligibleConversations() {
      return sel.getConversations({ excludePinned: this.settings.excludePinned });
    }

    renderToolbarContent() {
      this.toolbar.render();
    }

    toggleSelectionMode(forceState) {
      if (this.isDeleting) {
        showToast('Deletion in progress — click "Stop" first.', 'info');
        return this.selectionMode;
      }
      const next = typeof forceState === 'boolean' ? forceState : !this.selectionMode;
      if (next === this.selectionMode) return this.selectionMode;

      this.selectionMode = next;
      if (!next) {
        this.selectedIds.clear();
        this.pendingDeleteIds.clear();
        this.lastAnchorId = null;
        this.closeConfirmModal();
        this.cleanupRowDecorations();
        this.toolbar.removeToolbar();
        root.features?.folders?.clearFolderSelection?.();
      }

      document.documentElement.classList.toggle('rgi-selection-active', this.selectionMode);
      this.syncUI();
      root.features?.folders?.syncUI?.();

      if (this.selectionMode) {
        const eligible = this.getEligibleConversations();
        const folderCount = root.features?.folders?.isEnabled()
          ? root.features.folders.getFolders().length
          : 0;
        if (eligible.length === 0 && folderCount === 0) {
          showToast(
            'No conversations or folders detected. Open the Gemini sidebar if it is collapsed.',
            'info'
          );
        }
      }

      return this.selectionMode;
    }

    syncUI() {
      if (!sel.isGeminiAppPage()) return;
      const sidebar = sel.findSidebarRoot();
      if (!sidebar) return;

      if (typeof ResizeObserver !== 'undefined' && this.observedSidebar !== sidebar) {
        if (this.resizeObserver) this.resizeObserver.disconnect();
        this.observedSidebar = sidebar;
        this.resizeObserver = new ResizeObserver(() => this.scheduleSync());
        this.resizeObserver.observe(sidebar);
      }

      const sidebarWidth = sidebar.getBoundingClientRect().width;
      if (sidebarWidth > 0 && sidebarWidth < 150) {
        this.toolbar.removeSidebarTrigger();
        this.toolbar.removeToolbar();
        return;
      }

      this.toolbar.ensureSidebarTrigger(sidebar);

      if (this.selectionMode) {
        this.toolbar.ensureToolbar(sidebar);
        this.syncCheckboxes(sidebar);
        this.toolbar.render();
      } else {
        this.toolbar.removeToolbar();
        this.cleanupRowDecorations();
      }
    }

    // ---- Row Checkboxes ----

    syncCheckboxes(sidebar) {
      const all = sel.getConversations({ excludePinned: false, sidebarRoot: sidebar });
      const eligibleIds = new Set();

      for (const conv of all) {
        const { rowEl, id, isPinned } = conv;
        if (this.settings.excludePinned && isPinned) {
          rowEl.classList.remove('rgi-row-selectable', 'rgi-row-selected', 'rgi-row-pending-delete');
          rowEl.classList.add('rgi-row-pinned-excluded');
          delete rowEl.dataset.rgiConvId;
          const existingWrap = rowEl.querySelector(':scope > .rgi-row-check-wrap, .rgi-row-check-wrap');
          if (existingWrap && sel.isOwnedByExtension(existingWrap)) existingWrap.remove();
          continue;
        }

        eligibleIds.add(id);
        rowEl.classList.remove('rgi-row-pinned-excluded');
        rowEl.classList.add('rgi-row-selectable');
        rowEl.dataset.rgiConvId = id;

        const isChecked = this.selectedIds.has(id);
        rowEl.classList.toggle('rgi-row-selected', isChecked);
        rowEl.classList.toggle('rgi-row-pending-delete', this.isDeleting && this.pendingDeleteIds.has(id));

        let wrap = rowEl.querySelector('.rgi-row-check-wrap[data-rgi-owned="true"]');
        let checkBtn = wrap ? wrap.querySelector('button.rgi-checkbox') : null;

        if (!wrap || !checkBtn) {
          if (wrap) wrap.remove();
          checkBtn = el(
            'button',
            {
              className: 'rgi-checkbox',
              attrs: {
                type: 'button',
                role: 'checkbox',
                'aria-checked': String(isChecked),
                'aria-label': `Select "${conv.title}"`,
                tabindex: '0',
              },
              dataset: { rgiOwned: 'true', rgiConvId: id },
            },
            [svgIcon(UI_ICONS.check, 13)]
          );
          wrap = el(
            'div',
            {
              className: 'rgi-row-check-wrap',
              attrs: { title: 'Click to select (Shift+Click for range)' },
              dataset: { rgiOwned: 'true' },
            },
            [checkBtn]
          );
          rowEl.insertBefore(wrap, rowEl.firstChild);
        }

        checkBtn.dataset.rgiConvId = id;
        checkBtn.setAttribute('aria-checked', String(isChecked));
        checkBtn.classList.toggle('rgi-checked', isChecked);
        checkBtn.disabled = this.isDeleting;
      }

      if (!this.isDeleting) {
        for (const id of Array.from(this.selectedIds)) {
          if (!eligibleIds.has(id)) this.selectedIds.delete(id);
        }
      }
    }

    cleanupRowDecorations() {
      document.querySelectorAll('.rgi-row-check-wrap[data-rgi-owned="true"]').forEach((node) => node.remove());
      document
        .querySelectorAll(
          '.rgi-row-selectable, .rgi-row-selected, .rgi-row-pinned-excluded, .rgi-force-actions, .rgi-row-pending-delete'
        )
        .forEach((node) => {
          node.classList.remove(
            'rgi-row-selectable',
            'rgi-row-selected',
            'rgi-row-pinned-excluded',
            'rgi-force-actions',
            'rgi-row-pending-delete'
          );
          delete node.dataset.rgiConvId;
        });
    }

    // ---- Selection Actions & Input Capture ----

    selectAll() {
      for (const conv of this.getEligibleConversations()) this.selectedIds.add(conv.id);
      this.syncUI();
    }

    selectNone() {
      this.selectedIds.clear();
      this.lastAnchorId = null;
      this.syncUI();
    }

    invertSelection() {
      for (const conv of this.getEligibleConversations()) {
        if (this.selectedIds.has(conv.id)) {
          this.selectedIds.delete(conv.id);
        } else {
          this.selectedIds.add(conv.id);
        }
      }
      this.lastAnchorId = null;
      this.syncUI();
    }

    toggleConversation(convId, shiftKey = false) {
      const eligible = this.getEligibleConversations();
      const targetIndex = eligible.findIndex((c) => c.id === convId);
      if (targetIndex === -1) return;

      if (shiftKey && this.lastAnchorId) {
        const anchorIndex = eligible.findIndex((c) => c.id === this.lastAnchorId);
        if (anchorIndex !== -1) {
          const start = Math.min(anchorIndex, targetIndex);
          const end = Math.max(anchorIndex, targetIndex);
          for (let i = start; i <= end; i += 1) {
            if (this.lastAnchorChecked) {
              this.selectedIds.add(eligible[i].id);
            } else {
              this.selectedIds.delete(eligible[i].id);
            }
          }
          this.lastAnchorId = convId;
          this.syncUI();
          return;
        }
      }

      const willCheck = !this.selectedIds.has(convId);
      if (willCheck) {
        this.selectedIds.add(convId);
      } else {
        this.selectedIds.delete(convId);
      }
      this.lastAnchorId = convId;
      this.lastAnchorChecked = willCheck;
      this.syncUI();
    }

    _onDocumentMouseDownCapture(event) {
      if (!event.isTrusted || !this.selectionMode || this.isDeleting || event.button !== 0) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (
        target.closest(
          '.rgi-toolbar, .rgi-trigger-btn, .rgi-modal-backdrop, .rgi-toast, .rgi-folders-section, .rgi-trash-section, .rgi-pending-pill'
        )
      ) {
        return;
      }
      if (event.shiftKey && target.closest('.rgi-row-selectable[data-rgi-conv-id]')) {
        event.preventDefault();
      }
    }

    _onDocumentDragStartCapture(event) {
      if (!event.isTrusted || !this.selectionMode || this.isDeleting) return;
      const target = event.target;
      if (target instanceof Element && target.closest('.rgi-row-selectable[data-rgi-conv-id]')) {
        event.preventDefault();
      }
    }

    _onDocumentClickCapture(event) {
      if (!this.selectionMode) return;
      if (this.isDeleting && !event.isTrusted) return;
      if (!event.isTrusted) return;

      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('.rgi-toolbar, .rgi-trigger-btn, .rgi-modal-backdrop, .rgi-toast')) return;

      const row = target.closest('.rgi-row-selectable[data-rgi-conv-id]');
      if (!row) return;

      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();

      if (!this.isDeleting && row.dataset.rgiConvId) {
        this.toggleConversation(row.dataset.rgiConvId, Boolean(event.shiftKey));
      }
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (event.key === 'Escape') {
        if (this.modalEl && this.modalEl.isConnected) {
          event.preventDefault();
          this.closeConfirmModal();
          return;
        }
        if (this.selectionMode && !this.isDeleting) {
          event.preventDefault();
          this.toggleSelectionMode(false);
          return;
        }
      }

      if (event.altKey && event.shiftKey && !event.ctrlKey && !event.metaKey && event.key.toLowerCase() === 's') {
        const active = document.activeElement;
        const isTyping =
          active &&
          (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable);
        if (!isTyping && sel.isGeminiAppPage()) {
          event.preventDefault();
          this.toggleSelectionMode();
        }
      }
    }

    async loadMoreRecent() {
      if (this.isLoadingMore || this.isDeleting) return;
      const sidebar = sel.findSidebarRoot();
      if (!sidebar) return;

      this.isLoadingMore = true;
      this.toolbar.render();

      const beforeCount = this.getAllConversations().length;
      try {
        const loadBtn = sel.findLoadMoreButton(sidebar);
        if (loadBtn) loadBtn.click();

        const scroller = sel.findScrollableHistoryContainer(sidebar);
        if (scroller) {
          scroller.scrollTop = scroller.scrollHeight;
          scroller.dispatchEvent(new Event('scroll', { bubbles: true }));
        }

        const loaded = await waitFor(() => this.getAllConversations().length > beforeCount, {
          timeoutMs: 2500,
          intervalMs: 120,
        });

        await sleep(150);
        const added = Math.max(0, this.getAllConversations().length - beforeCount);
        if (loaded && added > 0) {
          showToast(`Loaded ${added} more conversation${added > 1 ? 's' : ''}.`, 'success');
        } else {
          showToast('No additional conversations loaded (end of list or already all visible).', 'info');
        }
      } finally {
        this.isLoadingMore = false;
        this.syncUI();
      }
    }

    // ---- Confirm Modal & Execution ----

    openConfirmModal() {
      if (this.isDeleting) return;
      const foldersApi = root.features?.folders;
      const targetConvs = this.getEligibleConversations().filter((c) => this.selectedIds.has(c.id));
      const targetFolders = foldersApi?.isEnabled() ? foldersApi.getSelectedFolders() : [];
      if (targetConvs.length === 0 && targetFolders.length === 0) return;

      this.closeConfirmModal();
      const { backdrop, focusInitial } = buildConfirmDeleteModal(this, { targetConvs, targetFolders });
      this.modalEl = backdrop;
      document.body.appendChild(backdrop);
      focusInitial();
    }

    closeConfirmModal() {
      if (this.modalEl && this.modalEl.isConnected) this.modalEl.remove();
      this.modalEl = null;
    }

    async startBulkDelete({ convs = [], folderIds = [], folderItemsToDelete = [] }) {
      if (this.isDeleting) return;
      const trashApi = root.features?.trash;
      if (trashApi?.isEnabled()) {
        await this._executeTrashSoftDelete({ convs, folderIds, folderItemsToDelete });
      } else {
        await this._executePermanentDelete({ convs, folderIds, folderItemsToDelete });
      }
    }

    async _executeTrashSoftDelete({ convs, folderIds, folderItemsToDelete }) {
      const foldersApi = root.features?.folders;
      const trashApi = root.features?.trash;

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

      for (const c of convPayload) this.selectedIds.delete(c.id);
      this.toggleSelectionMode(false);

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

    async _executePermanentDelete({ convs, folderIds, folderItemsToDelete }) {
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
          if (this.selectedIds.size === 0 && (foldersApi?.getSelectedFolderIds().length || 0) === 0) {
            this.toggleSelectionMode(false);
          }
        }
        return;
      }

      this.isDeleting = true;
      this.abortRequested = false;
      this.pendingDeleteIds = new Set(targets.map((t) => t.id));
      this.progressState = { completed: 0, total: targets.length, succeeded: 0, failed: 0 };
      this.syncUI();

      let summary;
      try {
        summary = await deleter.deleteConversations(targets, {
          delayMs: this.settings.deleteDelayMs,
          shouldAbort: () => this.abortRequested,
          onProgress: (info) => {
            this.progressState = {
              completed: info.index,
              total: info.total,
              succeeded: info.succeeded,
              failed: info.failed,
            };
            if (info.status === 'deleted' && info.current) {
              this.selectedIds.delete(info.current.id);
              this.pendingDeleteIds.delete(info.current.id);
            }
            this.toolbar.render();
          },
        });
      } finally {
        this.pendingDeleteIds.clear();
        this.isDeleting = false;
        this.abortRequested = false;
        document.querySelectorAll('.rgi-row-pending-delete').forEach((node) => {
          node.classList.remove('rgi-row-pending-delete');
        });
      }

      for (const deletedId of summary.deletedIds) this.selectedIds.delete(deletedId);
      if (summary.deletedIds.length > 0) {
        foldersApi?.onConversationsDeleted?.(summary.deletedIds);
      }

      this.syncUI();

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
        if (this.selectedIds.size === 0 && (foldersApi?.getSelectedFolderIds().length || 0) === 0) {
          this.toggleSelectionMode(false);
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
  }

  root.features = root.features || {};
  root.features.bulkDelete = new BulkDeleteFeature();
})();
