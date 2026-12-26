(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;

  // Manages conversation selection state, sidebar row checkboxes & Shift+Click range selection
  class BulkDeleteRowSelection {
    constructor(controller) {
      this.ctrl = controller;
      this.selectedIds = new Set();
      this.pendingDeleteIds = new Set();
      this.lastAnchorId = null;
      this.lastAnchorChecked = true;
      this.hasDecorations = false;
    }

    reset() {
      this.selectedIds.clear();
      this.pendingDeleteIds.clear();
      this.lastAnchorId = null;
      this.cleanupRowDecorations();
    }

    prunePinned() {
      for (const conv of sel.getConversations({ excludePinned: false })) {
        if (conv.isPinned) this.selectedIds.delete(conv.id);
      }
    }

    syncCheckboxes(sidebar) {
      this.hasDecorations = true;
      const ctrl = this.ctrl;
      const all = sel.getConversations({ excludePinned: false, sidebarRoot: sidebar });
      const eligibleIds = new Set();

      for (const conv of all) {
        const { rowEl, id, isPinned } = conv;
        if (ctrl.settings.excludePinned && isPinned) {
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
        rowEl.classList.toggle('rgi-row-pending-delete', ctrl.isDeleting && this.pendingDeleteIds.has(id));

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
        checkBtn.disabled = ctrl.isDeleting;
      }

      if (!ctrl.isDeleting) {
        for (const id of Array.from(this.selectedIds)) {
          if (!eligibleIds.has(id)) this.selectedIds.delete(id);
        }
      }
    }

    cleanupRowDecorations() {
      if (!this.hasDecorations) return;
      this.hasDecorations = false;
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

    selectAll() {
      for (const conv of this.ctrl.getEligibleConversations()) this.selectedIds.add(conv.id);
      this.ctrl.syncUI();
    }

    selectNone() {
      this.selectedIds.clear();
      this.lastAnchorId = null;
      this.ctrl.syncUI();
    }

    invertSelection() {
      for (const conv of this.ctrl.getEligibleConversations()) {
        if (this.selectedIds.has(conv.id)) {
          this.selectedIds.delete(conv.id);
        } else {
          this.selectedIds.add(conv.id);
        }
      }
      this.lastAnchorId = null;
      this.ctrl.syncUI();
    }

    toggleConversation(convId, shiftKey = false) {
      const eligible = this.ctrl.getEligibleConversations();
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
          this.ctrl.syncUI();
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
      this.ctrl.syncUI();
    }
  }

  root.bulkDelete = Object.assign(root.bulkDelete || {}, { BulkDeleteRowSelection });
})();
