(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;

  class BulkDeleteToolbar {
    constructor(controller) {
      this.ctrl = controller;
      this.triggerWrap = null;
      this.triggerBtn = null;
      this.toolbarEl = null;
    }

    // ---- Sidebar "Select" Trigger Button ----

    ensureSidebarTrigger(sidebar) {
      const ctrl = this.ctrl;
      if (!ctrl.settings.showSidebarTrigger || ctrl.selectionMode) {
        this.removeSidebarTrigger();
        return;
      }

      const recentHeader = sel.findRecentHeader(sidebar);
      const listContainer = sel.findConversationsListContainer(sidebar);
      if (!recentHeader && !listContainer) return;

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
                ctrl.toggleSelectionMode();
              },
            },
          },
          [
            svgIcon(UI_ICONS.checklist, 15),
            el('span', { className: 'rgi-trigger-label', text: 'Select' }),
          ]
        );
      }

      this.triggerBtn.setAttribute('aria-pressed', String(ctrl.selectionMode));
      this.triggerBtn.classList.toggle('rgi-active', ctrl.selectionMode);
      this.triggerBtn.disabled = ctrl.isDeleting;

      if (this.triggerBtn.isConnected && sidebar.contains(this.triggerBtn)) return;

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
        this.triggerWrap = el('div', { className: 'rgi-trigger-bar', dataset: { rgiOwned: 'true' } }, [
          this.triggerBtn,
        ]);
        recentHeader.insertAdjacentElement('afterend', this.triggerWrap);
        return;
      }

      // Strategy C: Top of conversations list container
      if (listContainer) {
        this.triggerWrap = el('div', { className: 'rgi-trigger-bar', dataset: { rgiOwned: 'true' } }, [
          this.triggerBtn,
        ]);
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

    // ---- Sticky Selection Toolbar (always anchored above Folders / Trash) ----

    ensureToolbar(sidebar) {
      if (!this.toolbarEl) {
        this.toolbarEl = el('div', {
          className: 'rgi-toolbar',
          attrs: { role: 'region', 'aria-label': 'Bulk select folders and conversations' },
          dataset: { rgiOwned: 'true' },
        });
      }

      // Priority 1: Directly above Folders (or Trash if Folders disabled)
      const topAnchor =
        sidebar.querySelector('.rgi-folders-section[data-rgi-owned="true"]') ||
        sidebar.querySelector('.rgi-trash-section[data-rgi-owned="true"]');
      if (topAnchor && topAnchor.parentElement) {
        const alreadyAbove =
          this.toolbarEl.isConnected &&
          this.toolbarEl.parentElement === topAnchor.parentElement &&
          this.toolbarEl.nextElementSibling === topAnchor;
        if (!alreadyAbove) {
          topAnchor.parentElement.insertBefore(this.toolbarEl, topAnchor);
        }
        return;
      }

      if (this.toolbarEl.isConnected && sidebar.contains(this.toolbarEl)) return;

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
          recentHeader.parentElement && recentHeader.parentElement.classList.contains('rgi-recent-header-row')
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

    // ---- Toolbar Content Rendering ----

    render() {
      if (!this.toolbarEl) return;
      this.toolbarEl.textContent = '';

      if (this.ctrl.isDeleting) {
        this._renderProgress();
        return;
      }
      this._renderSelectionControls();
    }

    _renderProgress() {
      const ctrl = this.ctrl;
      const { completed, total, failed } = ctrl.progressState;
      const pct = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;

      this.toolbarEl.appendChild(
        el('div', { className: 'rgi-tb-progress-head' }, [
          el('span', {
            className: 'rgi-tb-progress-label',
            text: ctrl.abortRequested ? 'Stopping…' : 'Deleting conversations…',
          }),
          el('span', {
            className: 'rgi-tb-progress-stats',
            text: failed > 0 ? `${completed}/${total} (${failed} err)` : `${completed}/${total}`,
          }),
        ])
      );

      this.toolbarEl.appendChild(
        el('div', { className: 'rgi-progress-track' }, [
          el('div', { className: 'rgi-progress-fill', style: { width: `${pct}%` } }),
        ])
      );

      this.toolbarEl.appendChild(
        el(
          'button',
          {
            className: 'rgi-btn rgi-btn-stop',
            attrs: { type: 'button', disabled: ctrl.abortRequested },
            events: {
              click: () => {
                ctrl.abortRequested = true;
                this.render();
              },
            },
          },
          [svgIcon(UI_ICONS.stop, 14), el('span', { text: ctrl.abortRequested ? 'Stopping…' : 'Stop' })]
        )
      );
    }

    _renderSelectionControls() {
      const ctrl = this.ctrl;
      const all = ctrl.getAllConversations();
      const eligible = ctrl.settings.excludePinned ? all.filter((c) => !c.isPinned) : all;
      const pinnedSkipped = ctrl.settings.excludePinned ? all.length - eligible.length : 0;
      const selectedCount = eligible.filter((c) => ctrl.selectedIds.has(c.id)).length;
      const allSelected = eligible.length > 0 && selectedCount === eligible.length;
      const someSelected = selectedCount > 0 && !allSelected;

      const masterGlyph = allSelected
        ? svgIcon(UI_ICONS.check, 12)
        : someSelected
          ? svgIcon(UI_ICONS.minus, 12)
          : null;

      const masterBox = el(
        'span',
        {
          className: `rgi-checkbox rgi-checkbox-sm${
            allSelected ? ' rgi-checked' : someSelected ? ' rgi-mixed' : ''
          }`,
          attrs: { 'aria-hidden': 'true' },
        },
        masterGlyph ? [masterGlyph] : []
      );

      const selectAllBtn = el(
        'button',
        {
          className: 'rgi-master-toggle',
          attrs: {
            type: 'button',
            role: 'checkbox',
            'aria-checked': allSelected ? 'true' : someSelected ? 'mixed' : 'false',
            'aria-label': allSelected ? 'Deselect all' : 'Select all',
            title: allSelected ? 'Deselect all' : 'Select all loaded Recent conversations',
            disabled: eligible.length === 0,
          },
          events: {
            click: () => (allSelected ? ctrl.selectNone() : ctrl.selectAll()),
          },
        },
        [masterBox, el('span', { text: allSelected ? 'None' : 'All' })]
      );

      const topRow = el('div', { className: 'rgi-tb-top' }, [
        selectAllBtn,
        el('div', { className: 'rgi-tb-top-right' }, [
          el('span', {
            className: 'rgi-count-pill',
            text: `${selectedCount}/${eligible.length}`,
            attrs: { title: `${selectedCount} selected out of ${eligible.length}` },
          }),
          el(
            'button',
            {
              className: 'rgi-icon-btn',
              attrs: {
                type: 'button',
                title: 'Invert selection',
                'aria-label': 'Invert selection',
                disabled: eligible.length === 0,
              },
              events: { click: () => ctrl.invertSelection() },
            },
            [svgIcon(UI_ICONS.swap, 15)]
          ),
          el(
            'button',
            {
              className: `rgi-icon-btn${ctrl.isLoadingMore ? ' rgi-spinning' : ''}`,
              attrs: {
                type: 'button',
                title: 'Load more recent conversations',
                'aria-label': 'Load more recent conversations',
                disabled: ctrl.isLoadingMore,
              },
              events: { click: () => ctrl.loadMoreRecent() },
            },
            [svgIcon(UI_ICONS.loadMore, 15)]
          ),
          el(
            'button',
            {
              className: 'rgi-icon-btn',
              attrs: {
                type: 'button',
                title: 'Exit selection mode (Esc)',
                'aria-label': 'Exit selection mode',
              },
              events: { click: () => ctrl.toggleSelectionMode(false) },
            },
            [svgIcon(UI_ICONS.close, 15)]
          ),
        ]),
      ]);

      const foldersApi = root.features?.folders;
      const foldersEnabled = Boolean(foldersApi?.isEnabled());
      const selectedFolderCount = foldersEnabled ? foldersApi.getSelectedFolderIds().length : 0;
      const totalSelectedCount = selectedCount + selectedFolderCount;

      const deleteBtn = el(
        'button',
        {
          className: 'rgi-btn rgi-btn-danger',
          attrs: { type: 'button', disabled: totalSelectedCount === 0 },
          events: { click: () => ctrl.openConfirmModal() },
        },
        [
          svgIcon(UI_ICONS.trash, 15),
          el('span', {
            text:
              totalSelectedCount === 0
                ? foldersEnabled
                  ? 'Delete'
                  : 'Delete selected'
                : `Delete (${totalSelectedCount})`,
          }),
        ]
      );

      let actionsBlock = deleteBtn;
      if (foldersEnabled) {
        const moveBtn = el(
          'button',
          {
            className: 'rgi-btn rgi-btn-secondary rgi-btn-move',
            attrs: {
              type: 'button',
              disabled: selectedCount === 0,
              title: 'Move selected conversations to a folder',
            },
            events: {
              click: () => {
                const chosen = ctrl.getEligibleConversations().filter((c) => ctrl.selectedIds.has(c.id));
                if (chosen.length === 0) return;
                foldersApi.openMoveModal(chosen, () => ctrl.toggleSelectionMode(false));
              },
            },
          },
          [svgIcon(UI_ICONS.folderMove, 15), el('span', { text: 'Move' })]
        );
        actionsBlock = el('div', { className: 'rgi-tb-actions-row' }, [moveBtn, deleteBtn]);
      }

      const hintParts = [];
      if (selectedFolderCount > 0) {
        hintParts.push(`${selectedFolderCount} folder${selectedFolderCount > 1 ? 's' : ''} selected`);
      }
      if (pinnedSkipped > 0) hintParts.push(`${pinnedSkipped} pinned excluded`);
      hintParts.push('Shift+Click: range');

      this.toolbarEl.appendChild(topRow);
      this.toolbarEl.appendChild(actionsBlock);
      this.toolbarEl.appendChild(el('div', { className: 'rgi-tb-meta', text: hintParts.join(' · ') }));
    }
  }

  root.bulkDelete = Object.assign(root.bulkDelete || {}, { BulkDeleteToolbar });
})();
