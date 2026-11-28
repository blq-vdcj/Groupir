(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { el, svgIcon, detectDarkTheme, sleep, waitFor, log } = root.dom;
  const sel = root.selectors;
  const deleter = root.deleter;

  // Material Icons SVG paths (24x24)
  const ICONS = {
    checklist:
      'M22 7h-9v2h9V7zm0 8h-9v2h9v-2zM5.54 11 2 7.46l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41L5.54 11zm0 8L2 15.46l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41L5.54 19z',
    trash:
      'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
    close:
      'M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
    swap:
      'M6.99 11 3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z',
    loadMore:
      'M12 4v12.17l-5.59-5.58L5 12l7 7 7-7-1.41-1.41L13 16.17V4h-1z',
    stop:
      'M6 6h12v12H6z',
    check:
      'M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
    minus:
      'M5 11h14v2H5z',
    info:
      'M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z',
    error:
      'M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z',
  };

  class BulkDeleteFeature {
    constructor() {
      this.settings = { ...root.settings.DEFAULTS };
      this.selectionMode = false;
      this.isDeleting = false;
      this.abortRequested = false;
      this.isLoadingMore = false;

      this.selectedIds = new Set();
      this.pendingDeleteIds = new Set();
      this.lastAnchorId = null;
      this.lastAnchorChecked = true;

      this.triggerWrap = null;
      this.triggerBtn = null;
      this.toolbarEl = null;
      this.modalEl = null;
      this.toastEl = null;
      this.toastTimer = null;

      this.syncTimer = null;
      this.observer = null;
      this.resizeObserver = null;
      this.observedSidebar = null;
      this.mounted = false;

      this.progressState = {
        completed: 0,
        total: 0,
        succeeded: 0,
        failed: 0,
      };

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

      this.syncTheme();
      this.syncUI();
      log('debug', 'BulkDeleteFeature initialized');
    }

    updateSettings(nextSettings) {
      const prevExcludePinned = this.settings.excludePinned;
      this.settings = { ...this.settings, ...nextSettings };

      if (!prevExcludePinned && this.settings.excludePinned) {
        const all = sel.getConversations({ excludePinned: false });
        for (const conv of all) {
          if (conv.isPinned) {
            this.selectedIds.delete(conv.id);
          }
        }
      }
      this.syncUI();
    }

    getStateSnapshot() {
      const eligible = this.getEligibleConversations();
      const selectedCount = eligible.filter((c) => this.selectedIds.has(c.id)).length;
      return {
        selectionMode: this.selectionMode,
        isDeleting: this.isDeleting,
        selectedCount,
        eligibleCount: eligible.length,
        diagnostics: sel.getDiagnostics(),
      };
    }

    syncTheme() {
      const dark = detectDarkTheme();
      document.documentElement.classList.toggle('rgi-theme-dark', dark);
      document.documentElement.classList.toggle('rgi-theme-light', !dark);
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
          const touchedNodes = [...m.addedNodes, ...m.removedNodes];
          const allOwned =
            touchedNodes.length > 0 &&
            touchedNodes.every((node) => node instanceof Element && sel.isOwnedByExtension(node));
          if (allOwned) continue;
        }
        relevant = true;
        break;
      }
      if (!relevant) return;
      this.scheduleSync();
    }

    scheduleSync() {
      if (this.syncTimer !== null) return;
      this.syncTimer = setTimeout(() => {
        this.syncTimer = null;
        this.syncTheme();
        this.syncUI();
      }, 120);
    }

    getAllConversations() {
      return sel.getConversations({ excludePinned: false });
    }

    getEligibleConversations() {
      return sel.getConversations({ excludePinned: this.settings.excludePinned });
    }

    toggleSelectionMode(forceState) {
      if (this.isDeleting) {
        this.showToast('Deletion in progress — click "Stop" first.', 'info');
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
        this.removeToolbar();
      }

      document.documentElement.classList.toggle('rgi-selection-active', this.selectionMode);
      this.syncUI();

      if (this.selectionMode) {
        const eligible = this.getEligibleConversations();
        if (eligible.length === 0) {
          this.showToast(
            'No Recent conversations detected. Open the Gemini sidebar if it is collapsed.',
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

      // Skip injecting controls when Gemini's sidebar is collapsed into its narrow icon rail
      const sidebarWidth = sidebar.getBoundingClientRect().width;
      if (sidebarWidth > 0 && sidebarWidth < 150) {
        this.removeSidebarTrigger();
        this.removeToolbar();
        return;
      }

      this.ensureSidebarTrigger(sidebar);

      if (this.selectionMode) {
        this.ensureToolbar(sidebar);
        this.syncCheckboxes(sidebar);
        this.renderToolbarContent();
      } else {
        this.removeToolbar();
        this.cleanupRowDecorations();
      }
    }

    ensureSidebarTrigger(sidebar) {
      if (!this.settings.showSidebarTrigger) {
        this.removeSidebarTrigger();
        return;
      }

      const recentHeader = sel.findRecentHeader(sidebar);
      const listContainer = sel.findConversationsListContainer(sidebar);

      if (!recentHeader && !listContainer) {
        return;
      }

      if (!this.triggerBtn) {
        this.triggerBtn = el(
          'button',
          {
            className: 'rgi-trigger-btn',
            attrs: {
              type: 'button',
              title: 'ReGroupIni — Multi-select Recent conversations (Alt+Shift+S)',
              'aria-pressed': 'false',
            },
            dataset: { rgiOwned: 'true' },
            events: {
              click: (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.toggleSelectionMode();
              },
            },
          },
          [
            svgIcon(ICONS.checklist, 15),
            el('span', { className: 'rgi-trigger-label', text: 'Select' }),
          ]
        );
      }

      this.triggerBtn.setAttribute('aria-pressed', String(this.selectionMode));
      this.triggerBtn.classList.toggle('rgi-active', this.selectionMode);
      this.triggerBtn.disabled = this.isDeleting;
      const labelNode = this.triggerBtn.querySelector('.rgi-trigger-label');
      if (labelNode) {
        labelNode.textContent = this.selectionMode ? 'Done' : 'Select';
      }

      if (this.triggerBtn.isConnected && sidebar.contains(this.triggerBtn)) {
        return;
      }

      // Strategy A: Inline on the right side of the Recent header container
      if (recentHeader && recentHeader.parentElement) {
        const headerParent = recentHeader.parentElement;
        const parentHasConvs = Boolean(
          headerParent.querySelector('[data-test-id="conversation"], .conversation-items-container')
        );
        const nonOwnedChildren = Array.from(headerParent.children).filter(
          (child) => !sel.isOwnedByExtension(child)
        );

        if (!parentHasConvs && nonOwnedChildren.length <= 2) {
          headerParent.classList.add('rgi-recent-header-row');
          headerParent.appendChild(this.triggerBtn);
          return;
        }

        // Strategy B: Compact bar immediately after the Recent header
        this.triggerWrap = el(
          'div',
          {
            className: 'rgi-trigger-bar',
            dataset: { rgiOwned: 'true' },
          },
          [this.triggerBtn]
        );
        recentHeader.insertAdjacentElement('afterend', this.triggerWrap);
        return;
      }

      // Strategy C: Top of conversations list container
      if (listContainer) {
        this.triggerWrap = el(
          'div',
          {
            className: 'rgi-trigger-bar',
            dataset: { rgiOwned: 'true' },
          },
          [this.triggerBtn]
        );
        listContainer.insertBefore(this.triggerWrap, listContainer.firstChild);
      }
    }

    removeSidebarTrigger() {
      if (this.triggerWrap && this.triggerWrap.isConnected) {
        this.triggerWrap.remove();
      }
      if (this.triggerBtn && this.triggerBtn.isConnected) {
        const parent = this.triggerBtn.parentElement;
        this.triggerBtn.remove();
        if (parent) parent.classList.remove('rgi-recent-header-row');
      }
    }

    ensureToolbar(sidebar) {
      if (!this.toolbarEl) {
        this.toolbarEl = el('div', {
          className: 'rgi-toolbar',
          attrs: {
            role: 'region',
            'aria-label': 'Bulk select Recent conversations',
          },
          dataset: { rgiOwned: 'true' },
        });
      }

      if (this.toolbarEl.isConnected && sidebar.contains(this.toolbarEl)) {
        return;
      }

      const listContainer = sel.findConversationsListContainer(sidebar);
      if (listContainer) {
        if (this.triggerWrap && this.triggerWrap.parentElement === listContainer) {
          this.triggerWrap.insertAdjacentElement('afterend', this.toolbarEl);
        } else {
          listContainer.insertBefore(this.toolbarEl, listContainer.firstChild);
        }
        return;
      }

      const recentHeader = sel.findRecentHeader(sidebar);
      if (recentHeader) {
        const anchor =
          recentHeader.parentElement &&
          recentHeader.parentElement.classList.contains('rgi-recent-header-row')
            ? recentHeader.parentElement
            : recentHeader;
        anchor.insertAdjacentElement('afterend', this.toolbarEl);
        return;
      }

      sidebar.insertBefore(this.toolbarEl, sidebar.firstChild);
    }

    removeToolbar() {
      if (this.toolbarEl && this.toolbarEl.isConnected) {
        this.toolbarEl.remove();
      }
    }

    syncCheckboxes(sidebar) {
      const all = sel.getConversations({ excludePinned: false, sidebarRoot: sidebar });
      const eligibleIds = new Set();

      for (const conv of all) {
        const { rowEl, id, isPinned } = conv;
        const excluded = this.settings.excludePinned && isPinned;

        if (excluded) {
          rowEl.classList.remove('rgi-row-selectable', 'rgi-row-selected', 'rgi-row-pending-delete');
          rowEl.classList.add('rgi-row-pinned-excluded');
          delete rowEl.dataset.rgiConvId;
          const existingWrap = rowEl.querySelector(':scope > .rgi-row-check-wrap, .rgi-row-check-wrap');
          if (existingWrap && sel.isOwnedByExtension(existingWrap)) {
            existingWrap.remove();
          }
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
            [svgIcon(ICONS.check, 13)]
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

      // Keep selectedIds consistent with currently visible eligible items when not deleting
      if (!this.isDeleting) {
        for (const id of Array.from(this.selectedIds)) {
          if (!eligibleIds.has(id)) {
            this.selectedIds.delete(id);
          }
        }
      }
    }

    cleanupRowDecorations() {
      document.querySelectorAll('.rgi-row-check-wrap[data-rgi-owned="true"]').forEach((node) => {
        node.remove();
      });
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

    renderToolbarContent() {
      if (!this.toolbarEl) return;
      this.toolbarEl.textContent = '';

      if (this.isDeleting) {
        const { completed, total, failed } = this.progressState;
        const pct = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;

        const header = el('div', { className: 'rgi-tb-progress-head' }, [
          el('span', {
            className: 'rgi-tb-progress-label',
            text: this.abortRequested ? 'Stopping…' : 'Deleting conversations…',
          }),
          el('span', {
            className: 'rgi-tb-progress-stats',
            text: failed > 0 ? `${completed}/${total} (${failed} err)` : `${completed}/${total}`,
          }),
        ]);

        const barTrack = el('div', { className: 'rgi-progress-track' }, [
          el('div', {
            className: 'rgi-progress-fill',
            style: { width: `${pct}%` },
          }),
        ]);

        const stopBtn = el(
          'button',
          {
            className: 'rgi-btn rgi-btn-stop',
            attrs: {
              type: 'button',
              disabled: this.abortRequested,
            },
            events: {
              click: () => {
                this.abortRequested = true;
                this.renderToolbarContent();
              },
            },
          },
          [svgIcon(ICONS.stop, 14), el('span', { text: this.abortRequested ? 'Stopping…' : 'Stop' })]
        );

        this.toolbarEl.appendChild(header);
        this.toolbarEl.appendChild(barTrack);
        this.toolbarEl.appendChild(stopBtn);
        return;
      }

      const all = this.getAllConversations();
      const eligible = this.settings.excludePinned ? all.filter((c) => !c.isPinned) : all;
      const pinnedSkipped = this.settings.excludePinned ? all.length - eligible.length : 0;
      const selectedCount = eligible.filter((c) => this.selectedIds.has(c.id)).length;
      const allSelected = eligible.length > 0 && selectedCount === eligible.length;
      const someSelected = selectedCount > 0 && !allSelected;

      const masterAriaState = allSelected ? 'true' : someSelected ? 'mixed' : 'false';
      const masterGlyph = allSelected
        ? svgIcon(ICONS.check, 12)
        : someSelected
          ? svgIcon(ICONS.minus, 12)
          : null;
      const masterBox = el(
        'span',
        {
          className: `rgi-checkbox rgi-checkbox-sm${allSelected ? ' rgi-checked' : someSelected ? ' rgi-mixed' : ''}`,
          attrs: { 'aria-hidden': 'true' },
        },
        masterGlyph ? [masterGlyph] : []
      );

      const selectAllLabel = el(
        'button',
        {
          className: 'rgi-master-toggle',
          attrs: {
            type: 'button',
            role: 'checkbox',
            'aria-checked': masterAriaState,
            'aria-label': allSelected ? 'Deselect all' : 'Select all',
            title: allSelected ? 'Deselect all' : 'Select all loaded Recent conversations',
            disabled: eligible.length === 0,
          },
          events: {
            click: () => {
              if (allSelected) {
                this.selectNone();
              } else {
                this.selectAll();
              }
            },
          },
        },
        [masterBox, el('span', { text: allSelected ? 'None' : 'All' })]
      );

      const invertBtn = el(
        'button',
        {
          className: 'rgi-icon-btn',
          attrs: {
            type: 'button',
            title: 'Invert selection',
            'aria-label': 'Invert selection',
            disabled: eligible.length === 0,
          },
          events: { click: () => this.invertSelection() },
        },
        [svgIcon(ICONS.swap, 15)]
      );

      const loadMoreBtn = el(
        'button',
        {
          className: `rgi-icon-btn${this.isLoadingMore ? ' rgi-spinning' : ''}`,
          attrs: {
            type: 'button',
            title: 'Load more recent conversations',
            'aria-label': 'Load more recent conversations',
            disabled: this.isLoadingMore,
          },
          events: { click: () => this.loadMoreRecent() },
        },
        [svgIcon(ICONS.loadMore, 15)]
      );

      const closeBtn = el(
        'button',
        {
          className: 'rgi-icon-btn',
          attrs: {
            type: 'button',
            title: 'Exit selection mode (Esc)',
            'aria-label': 'Exit selection mode',
          },
          events: { click: () => this.toggleSelectionMode(false) },
        },
        [svgIcon(ICONS.close, 15)]
      );

      const counterPill = el('span', {
        className: 'rgi-count-pill',
        text: `${selectedCount}/${eligible.length}`,
        attrs: { title: `${selectedCount} selected out of ${eligible.length}` },
      });

      const topRow = el('div', { className: 'rgi-tb-top' }, [
        selectAllLabel,
        el('div', { className: 'rgi-tb-top-right' }, [counterPill, invertBtn, loadMoreBtn, closeBtn]),
      ]);

      const deleteBtn = el(
        'button',
        {
          className: 'rgi-btn rgi-btn-danger',
          attrs: {
            type: 'button',
            disabled: selectedCount === 0,
          },
          events: { click: () => this.openConfirmModal() },
        },
        [
          svgIcon(ICONS.trash, 15),
          el('span', {
            text: selectedCount === 0 ? 'Delete selected' : `Delete (${selectedCount})`,
          }),
        ]
      );

      const hintParts = [];
      if (pinnedSkipped > 0) {
        hintParts.push(`${pinnedSkipped} pinned excluded`);
      }
      hintParts.push('Shift+Click: range');

      const metaRow = el('div', {
        className: 'rgi-tb-meta',
        text: hintParts.join(' · '),
      });

      this.toolbarEl.appendChild(topRow);
      this.toolbarEl.appendChild(deleteBtn);
      this.toolbarEl.appendChild(metaRow);
    }

    selectAll() {
      const eligible = this.getEligibleConversations();
      for (const conv of eligible) {
        this.selectedIds.add(conv.id);
      }
      this.syncUI();
    }

    selectNone() {
      this.selectedIds.clear();
      this.lastAnchorId = null;
      this.syncUI();
    }

    invertSelection() {
      const eligible = this.getEligibleConversations();
      for (const conv of eligible) {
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
      if (!this.selectionMode || this.isDeleting) return;
      if (event.button !== 0) return;

      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('.rgi-toolbar, .rgi-trigger-btn, .rgi-modal-backdrop, .rgi-toast')) {
        return;
      }

      const row = target.closest('.rgi-row-selectable[data-rgi-conv-id]');
      if (!row) return;

      if (event.shiftKey) {
        event.preventDefault();
      }
    }

    _onDocumentDragStartCapture(event) {
      if (!this.selectionMode || this.isDeleting) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('.rgi-row-selectable[data-rgi-conv-id]')) {
        event.preventDefault();
      }
    }

    _onDocumentClickCapture(event) {
      if (!this.selectionMode) return;
      // Allow programmatic clicks dispatched by deleter.js during bulk deletion
      if (this.isDeleting && !event.isTrusted) return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      if (target.closest('.rgi-toolbar, .rgi-trigger-btn, .rgi-modal-backdrop, .rgi-toast')) {
        return;
      }

      const row = target.closest('.rgi-row-selectable[data-rgi-conv-id]');
      if (!row) return;

      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();

      if (this.isDeleting) return;

      const convId = row.dataset.rgiConvId;
      if (convId) {
        this.toggleConversation(convId, Boolean(event.shiftKey));
      }
    }

    _onKeyDown(event) {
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
          (active.tagName === 'INPUT' ||
            active.tagName === 'TEXTAREA' ||
            active.isContentEditable);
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
      this.renderToolbarContent();

      const beforeCount = this.getAllConversations().length;
      try {
        const loadBtn = sel.findLoadMoreButton(sidebar);
        if (loadBtn) {
          loadBtn.click();
        }
        const scroller = sel.findScrollableHistoryContainer(sidebar);
        if (scroller) {
          scroller.scrollTop = scroller.scrollHeight;
          scroller.dispatchEvent(new Event('scroll', { bubbles: true }));
        }

        const loaded = await waitFor(
          () => this.getAllConversations().length > beforeCount,
          { timeoutMs: 2500, intervalMs: 120 }
        );

        await sleep(150);
        const afterCount = this.getAllConversations().length;
        const added = Math.max(0, afterCount - beforeCount);

        if (loaded && added > 0) {
          this.showToast(
            `Loaded ${added} more conversation${added > 1 ? 's' : ''}.`,
            'success'
          );
        } else {
          this.showToast('No additional conversations loaded (end of list or already all visible).', 'info');
        }
      } finally {
        this.isLoadingMore = false;
        this.syncUI();
      }
    }

    openConfirmModal() {
      if (this.isDeleting) return;
      const targets = this.getEligibleConversations().filter((c) => this.selectedIds.has(c.id));
      if (targets.length === 0) return;

      this.closeConfirmModal();

      const count = targets.length;
      const previewItems = targets.map((item) =>
        el('li', {
          className: 'rgi-modal-item',
          text: item.title,
          attrs: { title: item.title },
        })
      );

      const cancelBtn = el('button', {
        className: 'rgi-btn rgi-btn-secondary',
        text: 'Cancel',
        attrs: { type: 'button' },
        events: { click: () => this.closeConfirmModal() },
      });

      const confirmBtn = el(
        'button',
        {
          className: 'rgi-btn rgi-btn-danger',
          attrs: { type: 'button' },
          events: {
            click: () => {
              this.closeConfirmModal();
              this.startBulkDelete(targets);
            },
          },
        },
        [
          svgIcon(ICONS.trash, 15),
          el('span', { text: `Delete (${count})` }),
        ]
      );

      const dialog = el(
        'div',
        {
          className: 'rgi-modal',
          attrs: {
            role: 'dialog',
            'aria-modal': 'true',
            'aria-labelledby': 'rgi-modal-title',
          },
          dataset: { rgiOwned: 'true' },
          events: {
            click: (e) => e.stopPropagation(),
          },
        },
        [
          el('h2', {
            id: 'rgi-modal-title',
            className: 'rgi-modal-title',
            text: `Delete ${count} conversation${count > 1 ? 's' : ''}?`,
          }),
          el('p', {
            className: 'rgi-modal-desc',
            text: 'This action is permanent. Selected conversations will be removed quietly in the background.',
          }),
          el('ul', { className: 'rgi-modal-list' }, previewItems),
          el('div', { className: 'rgi-modal-actions' }, [cancelBtn, confirmBtn]),
        ]
      );

      this.modalEl = el(
        'div',
        {
          className: 'rgi-modal-backdrop',
          dataset: { rgiOwned: 'true' },
          events: {
            click: () => this.closeConfirmModal(),
          },
        },
        [dialog]
      );

      document.body.appendChild(this.modalEl);
      cancelBtn.focus();
    }

    closeConfirmModal() {
      if (this.modalEl && this.modalEl.isConnected) {
        this.modalEl.remove();
      }
      this.modalEl = null;
    }

    async startBulkDelete(targets) {
      if (this.isDeleting || targets.length === 0) return;

      this.isDeleting = true;
      this.abortRequested = false;
      this.pendingDeleteIds = new Set(targets.map((t) => t.id));
      this.progressState = {
        completed: 0,
        total: targets.length,
        succeeded: 0,
        failed: 0,
      };

      // Optimistically hide all targeted rows in one clean pass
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
            this.renderToolbarContent();
          },
        });
      } finally {
        this.pendingDeleteIds.clear();
        this.isDeleting = false;
        this.abortRequested = false;
        // Restore any remaining undeleted rows cleanly
        document.querySelectorAll('.rgi-row-pending-delete').forEach((node) => {
          node.classList.remove('rgi-row-pending-delete');
        });
      }

      for (const deletedId of summary.deletedIds) {
        this.selectedIds.delete(deletedId);
      }

      this.syncUI();

      if (summary.errors.length > 0) {
        log('warn', 'Bulk delete errors:', summary.errors);
      }

      if (summary.cancelled) {
        this.showToast(
          `Deletion stopped: ${summary.succeeded} deleted${
            summary.failed > 0 ? `, ${summary.failed} failed` : ''
          }.`,
          'info'
        );
      } else if (summary.failed === 0) {
        this.showToast(
          `Deleted ${summary.succeeded} conversation${summary.succeeded > 1 ? 's' : ''}.`,
          'success'
        );
        if (this.selectedIds.size === 0) {
          this.toggleSelectionMode(false);
        }
      } else {
        const firstReason = summary.errors[0]?.reason || '';
        this.showToast(
          `${summary.succeeded} deleted, ${summary.failed} failed${
            firstReason ? ` (${firstReason})` : ''
          }`,
          'error',
          6500
        );
      }
    }

    showToast(message, variant = 'info', durationMs = 4000) {
      if (this.toastTimer) {
        clearTimeout(this.toastTimer);
        this.toastTimer = null;
      }
      if (this.toastEl && this.toastEl.isConnected) {
        this.toastEl.remove();
      }

      const badgeIconPath =
        variant === 'success' ? ICONS.check : variant === 'error' ? ICONS.error : ICONS.info;

      const badge = el(
        'span',
        {
          className: `rgi-toast-badge rgi-toast-badge-${variant}`,
          attrs: { 'aria-hidden': 'true' },
        },
        [svgIcon(badgeIconPath, 14)]
      );

      this.toastEl = el(
        'div',
        {
          className: `rgi-toast rgi-toast-${variant}`,
          attrs: { role: 'status', 'aria-live': 'polite' },
          dataset: { rgiOwned: 'true' },
        },
        [
          badge,
          el('span', { className: 'rgi-toast-text', text: message }),
          el(
            'button',
            {
              className: 'rgi-icon-btn rgi-toast-close',
              attrs: {
                type: 'button',
                title: 'Dismiss',
                'aria-label': 'Dismiss notification',
              },
              events: {
                click: () => {
                  if (this.toastEl) this.toastEl.remove();
                },
              },
            },
            [svgIcon(ICONS.close, 15)]
          ),
        ]
      );

      document.body.appendChild(this.toastEl);
      this.toastTimer = setTimeout(() => {
        if (this.toastEl && this.toastEl.isConnected) {
          this.toastEl.remove();
        }
      }, durationMs);
    }
  }

  root.features = root.features || {};
  root.features.bulkDelete = new BulkDeleteFeature();
})();
