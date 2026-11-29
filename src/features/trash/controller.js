(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { el, svgIcon, canonicalKey, hasExternalMutations, syncTheme, showToast, log } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;
  const { POLICY_LABELS, TrashStore, TrashPurgeRunner, TrashModal } = root.trash;

  class TrashFeature {
    constructor() {
      this.settings = { ...root.settings.DEFAULTS };
      this.store = new TrashStore();
      this.purgeRunner = new TrashPurgeRunner(this);
      this.modal = new TrashModal(this);

      this.mounted = false;
      this.rowWrapEl = null;
      this.syncTimer = null;
      this.observer = null;

      this._onMutations = this._onMutations.bind(this);
    }

    get isPurging() {
      return this.purgeRunner.isPurging;
    }

    get abortPurge() {
      return this.purgeRunner.abortPurge;
    }

    set abortPurge(val) {
      this.purgeRunner.abortPurge = Boolean(val);
    }

    get purgeProgress() {
      return this.purgeRunner.progress;
    }

    isEnabled() {
      return Boolean(this.settings.enableTrash);
    }

    getPolicy() {
      return this.settings.trashAutoPurge || '1h';
    }

    getPolicyLabel(policy = this.getPolicy()) {
      return POLICY_LABELS[policy] || '1 hour';
    }

    getTotalCount() {
      return this.store.getTotalCount();
    }

    getStateSnapshot() {
      const st = this.store.state;
      return {
        trashEnabled: this.isEnabled(),
        trashAutoPurge: this.getPolicy(),
        trashCount: st.folders.length + st.conversations.length,
        trashFolderCount: st.folders.length,
        trashConversationCount: st.conversations.length,
        isPurgingTrash: this.isPurging,
      };
    }

    openModal() {
      this.modal.open();
    }

    closeModal() {
      this.modal.close();
    }

    purgeItems(opts) {
      return this.purgeRunner.purgeItems(opts);
    }

    checkAutoPurge() {
      return this.purgeRunner.checkAutoPurge();
    }

    // ---- Lifecycle ----

    async init(initialSettings) {
      if (this.mounted) return;
      this.mounted = true;
      this.settings = { ...this.settings, ...initialSettings };

      await this.store.load();
      this.store.listenToChanges(() => {
        this.scheduleSync();
        if (this.modal.isOpen()) this.modal.render();
      });

      this.observer = new MutationObserver(this._onMutations);
      if (document.body) {
        this.observer.observe(document.body, { childList: true, subtree: true });
      }

      this.syncUI();
      this.purgeRunner.startAutoScheduler();
      log('debug', 'TrashFeature initialized');
    }

    updateSettings(nextSettings) {
      const prevPolicy = this.settings.trashAutoPurge;
      const wasEnabled = this.isEnabled();
      this.settings = { ...this.settings, ...nextSettings };
      const nowEnabled = this.isEnabled();

      if (wasEnabled && !nowEnabled) {
        this.closeModal();
        this.teardownUI();
      } else {
        this.syncUI();
      }

      if (this.modal.isOpen()) this.modal.render();
      if (nowEnabled && prevPolicy !== this.settings.trashAutoPurge) {
        this.checkAutoPurge();
      }

      root.features?.bulkDelete?.scheduleSync?.();
    }

    _onMutations(mutations) {
      if (!this.isEnabled() && this.getTotalCount() === 0) return;
      if (hasExternalMutations(mutations, sel.isOwnedByExtension)) {
        this.scheduleSync();
      }
    }

    scheduleSync() {
      if (this.syncTimer !== null) return;
      this.syncTimer = setTimeout(() => {
        this.syncTimer = null;
        this.syncUI();
      }, 130);
    }

    teardownUI() {
      if (this.rowWrapEl && this.rowWrapEl.isConnected) {
        this.rowWrapEl.remove();
      }
      document.querySelectorAll('.rgi-row-in-trash-hidden').forEach((node) => {
        node.classList.remove('rgi-row-in-trash-hidden');
      });
    }

    syncUI() {
      if (!sel.isGeminiAppPage()) return;
      syncTheme();

      const sidebar = sel.findSidebarRoot();
      if (!sidebar) return;

      if (!this.isEnabled()) {
        this.teardownUI();
        return;
      }

      this.syncTrashedRows(sidebar);

      const sidebarWidth = sidebar.getBoundingClientRect().width;
      if (sidebarWidth > 0 && sidebarWidth < 150) {
        if (this.rowWrapEl && this.rowWrapEl.isConnected) this.rowWrapEl.remove();
        return;
      }

      if (this.ensureSidebarEntryMounted(sidebar)) {
        this.renderSidebarEntry();
      }
    }

    syncTrashedRows(sidebar) {
      const trashedKeys = this.store.getTrashedKeySet();
      const all = sel.getConversations({
        excludePinned: false,
        includeHiddenByFolders: true,
        includeTrashed: true,
        sidebarRoot: sidebar,
      });

      for (const conv of all) {
        const isTrashed = trashedKeys.has(canonicalKey(conv.id));
        if (isTrashed && !conv.rowEl.classList.contains('rgi-row-pending-delete')) {
          conv.rowEl.classList.add('rgi-row-in-trash-hidden');
        } else if (!isTrashed) {
          conv.rowEl.classList.remove('rgi-row-in-trash-hidden');
        }
      }
    }

    // ---- Sidebar Mounting (directly below Folders, above Recent) ----

    ensureSidebarEntryMounted(sidebar) {
      if (!this.rowWrapEl) {
        this.rowWrapEl = el('div', {
          className: 'rgi-trash-section',
          dataset: { rgiOwned: 'true' },
        });
      }

      const foldersSection = sidebar.querySelector('.rgi-folders-section[data-rgi-owned="true"]');
      if (foldersSection && foldersSection.parentElement) {
        const alreadyRightAfter =
          this.rowWrapEl.isConnected &&
          this.rowWrapEl.parentElement === foldersSection.parentElement &&
          foldersSection.nextElementSibling === this.rowWrapEl;
        if (!alreadyRightAfter) {
          foldersSection.parentElement.insertBefore(this.rowWrapEl, foldersSection.nextSibling);
        }
        return true;
      }

      const anchor = sel.findVerticalSidebarAnchor(sidebar);
      if (!anchor) {
        if (this.rowWrapEl.isConnected) this.rowWrapEl.remove();
        return false;
      }

      const alreadyInPlace =
        this.rowWrapEl.isConnected &&
        this.rowWrapEl.parentElement === anchor.parent &&
        (anchor.beforeNode
          ? this.rowWrapEl.nextElementSibling === anchor.beforeNode
          : this.rowWrapEl === anchor.parent.firstElementChild);

      if (!alreadyInPlace) {
        anchor.parent.insertBefore(this.rowWrapEl, anchor.beforeNode);
      }
      return true;
    }

    renderSidebarEntry() {
      if (!this.rowWrapEl) return;
      this.rowWrapEl.textContent = '';

      const total = this.getTotalCount();
      const policy = this.getPolicy();

      const isOpen = this.modal.isOpen();

      const btn = el(
        'button',
        {
          className: `rgi-trash-trigger${total > 0 ? ' rgi-trash-nonempty' : ''}${isOpen ? ' rgi-active' : ''}`,
          attrs: {
            type: 'button',
            'aria-expanded': String(isOpen),
            title:
              total > 0
                ? `Open Trash (${total} item${total > 1 ? 's' : ''} · ${this.getPolicyLabel(policy)})`
                : `Trash is empty (Auto-purge: ${this.getPolicyLabel(policy)})`,
          },
          events: { click: () => this.openModal() },
        },
        [
          svgIcon(total > 0 ? UI_ICONS.trash : UI_ICONS.trashOutline, 15),
          el('span', { className: 'rgi-trash-trigger-label', text: 'Trash' }),
          total > 0
            ? el('span', { className: 'rgi-trash-count-pill', text: String(total) })
            : el('span', {
                className: 'rgi-trash-policy-tag',
                text: policy === 'manual' ? 'Manual' : policy,
              }),
        ]
      );

      this.rowWrapEl.appendChild(btn);
    }

    // ---- Soft-Delete & Restore Workflows ----

    async moveToTrash({ conversations = [], folders = [] }) {
      const res = this.store.addItems({ conversations, folders });
      if (res.addedFolders > 0 || res.addedConvs > 0) {
        await this.store.save();
        this.syncUI();
        root.features?.folders?.scheduleSync?.();
        root.features?.bulkDelete?.scheduleSync?.();
      }
      return res;
    }

    async restoreFolder(folderId, silent = false) {
      const folderObj = this.store.takeFolder(folderId);
      if (!folderObj) return false;

      const foldersApi = root.features?.folders;
      if (foldersApi && typeof foldersApi.restoreTrashedFolder === 'function') {
        await foldersApi.restoreTrashedFolder(folderObj);
      }

      await this.store.save();
      this.syncUI();
      if (this.modal.isOpen()) this.modal.render();
      if (!silent) showToast(`Restored folder "${folderObj.name}".`, 'success');
      return true;
    }

    async restoreConversation(key, silent = false) {
      const convObj = this.store.takeConversation(key);
      if (!convObj) return false;

      await this.store.save();

      const live = sel.findConversationById(convObj.id, {
        includeHiddenByFolders: true,
        includeTrashed: true,
      });
      if (live && live.rowEl) {
        live.rowEl.classList.remove('rgi-row-in-trash-hidden');
      }

      const foldersApi = root.features?.folders;
      let restoredIntoFolderName = null;
      if (convObj.originalFolderId && foldersApi?.getFolderById?.(convObj.originalFolderId)) {
        await foldersApi.restoreConversationToFolder(convObj, convObj.originalFolderId);
        restoredIntoFolderName = foldersApi.getFolderById(convObj.originalFolderId)?.name || null;
      }

      this.syncUI();
      foldersApi?.scheduleSync?.();
      root.features?.bulkDelete?.scheduleSync?.();
      if (this.modal.isOpen()) this.modal.render();

      if (!silent) {
        showToast(
          restoredIntoFolderName
            ? `Restored "${convObj.title}" to "${restoredIntoFolderName}".`
            : `Restored "${convObj.title}" to Recent.`,
          'success'
        );
      }
      return true;
    }

    async restoreAll() {
      if (this.isPurging) return;
      const st = this.store.state;
      const folderCount = st.folders.length;
      const convCount = st.conversations.length;
      if (folderCount === 0 && convCount === 0) return;

      for (const f of this.store.getFoldersTopDown()) {
        await this.restoreFolder(f.id, true);
      }
      for (const c of st.conversations.slice()) {
        await this.restoreConversation(c.key, true);
      }

      const parts = [];
      if (folderCount > 0) parts.push(`${folderCount} folder${folderCount > 1 ? 's' : ''}`);
      if (convCount > 0) parts.push(`${convCount} conversation${convCount > 1 ? 's' : ''}`);
      showToast(`Restored ${parts.join(' and ')}.`, 'success');
    }

    async removeConversationEntryOnly(key) {
      const normKey = canonicalKey(key);
      if (!normKey) return;
      const removed = this.store.removeConversations(new Set([normKey]));
      if (removed > 0) {
        await this.store.save();
        this.syncUI();
        if (this.modal.isOpen()) this.modal.render();
        showToast('Removed entry from Trash.', 'info');
      }
    }
  }

  root.features = root.features || {};
  root.features.trash = new TrashFeature();
})();
