(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const sel = root.selectors;

  class BulkDeleteInputGuards {
    constructor(controller) {
      this.ctrl = controller;
      this._onClick = this._onClick.bind(this);
      this._onMouseDown = this._onMouseDown.bind(this);
      this._onDragStart = this._onDragStart.bind(this);
      this._onKeyDown = this._onKeyDown.bind(this);
    }

    init() {
      document.addEventListener('click', this._onClick, true);
      document.addEventListener('mousedown', this._onMouseDown, true);
      document.addEventListener('dragstart', this._onDragStart, true);
      document.addEventListener('keydown', this._onKeyDown, true);
    }

    _onMouseDown(event) {
      const ctrl = this.ctrl;
      if (!event.isTrusted || !ctrl.selectionMode || ctrl.isDeleting || event.button !== 0) return;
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

    _onDragStart(event) {
      const ctrl = this.ctrl;
      if (!event.isTrusted || !ctrl.selectionMode || ctrl.isDeleting) return;
      const target = event.target;
      if (target instanceof Element && target.closest('.rgi-row-selectable[data-rgi-conv-id]')) {
        event.preventDefault();
      }
    }

    _onClick(event) {
      const ctrl = this.ctrl;
      if (!ctrl.selectionMode) return;
      if (ctrl.isDeleting && !event.isTrusted) return;
      if (!event.isTrusted) return;

      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('.rgi-toolbar, .rgi-trigger-btn, .rgi-modal-backdrop, .rgi-toast')) return;

      const row = target.closest('.rgi-row-selectable[data-rgi-conv-id]');
      if (!row) return;

      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();

      if (!ctrl.isDeleting && row.dataset.rgiConvId) {
        ctrl.toggleConversation(row.dataset.rgiConvId, Boolean(event.shiftKey));
      }
    }

    _onKeyDown(event) {
      const ctrl = this.ctrl;
      if (!event.isTrusted) return;
      if (event.key === 'Escape') {
        if (ctrl.modalEl && ctrl.modalEl.isConnected) {
          event.preventDefault();
          ctrl.closeConfirmModal();
          return;
        }
        if (ctrl.selectionMode && !ctrl.isDeleting) {
          event.preventDefault();
          ctrl.toggleSelectionMode(false);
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
          ctrl.toggleSelectionMode();
        }
      }
    }
  }

  root.bulkDelete = Object.assign(root.bulkDelete || {}, { BulkDeleteInputGuards });
})();
