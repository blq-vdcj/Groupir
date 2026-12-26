(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, showToast, createModalDialog, buildModalHeader } = root.dom;
  const UI_ICONS = root.icons.UI;
  const {
    buildTrashEmptyState,
    buildTrashItemList,
    buildTrashUnloadedHint,
    buildTrashProgressBox,
    updateTrashProgressUI,
  } = root.trash;

  class TrashModal {
    constructor(controller) {
      this.ctrl = controller;
      this.modalEl = null;
      this.countdownInterval = null;
      this.confirmingEmpty = false;
      this.confirmEmptyTimer = null;
      this._onKeyDown = this._onKeyDown.bind(this);
    }

    _resetEmptyConfirm() {
      this.confirmingEmpty = false;
      if (this.confirmEmptyTimer) {
        clearTimeout(this.confirmEmptyTimer);
        this.confirmEmptyTimer = null;
      }
    }

    isOpen() {
      return Boolean(this.modalEl && this.modalEl.isConnected);
    }

    open() {
      this.close(true);
      document.addEventListener('keydown', this._onKeyDown, true);

      const { backdrop } = createModalDialog({
        titleId: 'rgi-trash-modal-title',
        dialogClass: 'rgi-modal-trash',
        onClose: () => this.close(),
        canDismiss: () => !this.ctrl.isPurging,
      });
      this.modalEl = backdrop;

      document.body.appendChild(this.modalEl);
      this.ctrl.renderSidebarEntry();
      this.render();
      const firstFocus = this.modalEl.querySelector('button:not([disabled]), select:not([disabled])');
      if (firstFocus) firstFocus.focus({ preventScroll: true });

      this.countdownInterval = setInterval(() => {
        if (this.isOpen() && !this.ctrl.isPurging && !this.confirmingEmpty) this.render();
      }, 30000);
    }

    close(silent = false) {
      const wasOpen = this.isOpen();
      document.removeEventListener('keydown', this._onKeyDown, true);
      this._resetEmptyConfirm();
      if (this.countdownInterval) {
        clearInterval(this.countdownInterval);
        this.countdownInterval = null;
      }
      if (this.modalEl && this.modalEl.isConnected) this.modalEl.remove();
      this.modalEl = null;
      if (wasOpen && !silent) this.ctrl.renderSidebarEntry();
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (event.key === 'Escape' && this.isOpen() && !this.ctrl.isPurging) {
        event.preventDefault();
        this.close();
      }
    }

    updateProgressUI() {
      if (!this.modalEl || !this.ctrl.isPurging) return;
      if (!updateTrashProgressUI(this.modalEl, this.ctrl)) {
        this.render();
      }
    }

    render() {
      if (!this.modalEl) return;
      const dialog = this.modalEl.querySelector('.rgi-modal-trash');
      if (!dialog) return;
      dialog.textContent = '';

      const ctrl = this.ctrl;
      const st = ctrl.store.state;
      const total = ctrl.getTotalCount();
      const policy = ctrl.getPolicy();

      dialog.appendChild(this._buildHeader(total, policy));

      if (ctrl.isPurging) {
        dialog.appendChild(buildTrashProgressBox(ctrl, () => this.render()));
        return;
      }

      if (total === 0) {
        dialog.appendChild(buildTrashEmptyState(ctrl, policy));
      } else {
        const { listEl, hasUnloaded } = buildTrashItemList(ctrl, st, policy);
        dialog.appendChild(listEl);
        if (hasUnloaded) {
          dialog.appendChild(buildTrashUnloadedHint(() => this.render()));
        }
      }

      dialog.appendChild(this._buildFooter(st, total));
    }

    _buildHeader(total, policy) {
      const ctrl = this.ctrl;
      const policySelect = el(
        'select',
        {
          className: 'rgi-trash-policy-select',
          attrs: { 'aria-label': 'Auto-purge schedule', disabled: ctrl.isPurging },
          events: {
            change: async (e) => {
              const nextPolicy = e.target.value;
              const updated = await root.settings.save({ trashAutoPurge: nextPolicy });
              ctrl.updateSettings(updated);
              showToast(`Trash auto-purge set to: ${ctrl.getPolicyLabel(nextPolicy)}.`, 'info', 2800);
            },
          },
        },
        [
          el('option', { text: 'Auto-purge: 30 min', attrs: { value: '30m' } }),
          el('option', { text: 'Auto-purge: 1 hour', attrs: { value: '1h' } }),
          el('option', { text: 'Auto-purge: 1 day', attrs: { value: '1d' } }),
          el('option', { text: 'Purge: Manual', attrs: { value: 'manual' } }),
        ]
      );
      policySelect.value = policy;

      return buildModalHeader({
        titleId: 'rgi-trash-modal-title',
        title: total > 0 ? `Trash (${total})` : 'Trash',
        icon: UI_ICONS.trashOutline,
        badgeVariant: total > 0 ? 'danger' : 'neutral',
        rightSlot: policySelect,
        onClose: () => {
          if (!this.ctrl.isPurging) this.close();
        },
        closeDisabled: ctrl.isPurging,
      });
    }

    _buildFooter(st, total) {
      const leftBtns = total > 0
        ? [
            el(
              'button',
              {
                className: 'rgi-btn rgi-btn-secondary',
                attrs: { type: 'button' },
                events: { click: () => this.ctrl.restoreAll() },
              },
              [svgIcon(UI_ICONS.restore, 15), el('span', { text: 'Restore all' })]
            ),
          ]
        : [];

      const rightBtns = [
        el('button', {
          className: 'rgi-btn rgi-btn-secondary',
          text: 'Close',
          attrs: { type: 'button' },
          events: { click: () => this.close() },
        }),
      ];

      if (total > 0) {
        const emptyLabel = el('span', {
          text: this.confirmingEmpty ? `Confirm purge (${total})?` : `Empty trash (${total})`,
        });
        const emptyBtn = el(
          'button',
          {
            className: 'rgi-btn rgi-btn-danger',
            attrs: {
              type: 'button',
              title: this.confirmingEmpty
                ? 'Click again to permanently delete all items in Trash'
                : 'Empty trash permanently',
            },
            events: {
              click: () => {
                if (!this.confirmingEmpty) {
                  this.confirmingEmpty = true;
                  emptyLabel.textContent = `Confirm purge (${total})?`;
                  emptyBtn.title = 'Click again to permanently delete all items in Trash';
                  this.confirmEmptyTimer = setTimeout(() => {
                    this._resetEmptyConfirm();
                    if (emptyBtn.isConnected) {
                      emptyLabel.textContent = `Empty trash (${total})`;
                      emptyBtn.title = 'Empty trash permanently';
                    }
                  }, 5000);
                  return;
                }
                this._resetEmptyConfirm();
                this.ctrl.purgeItems({
                  folderIds: st.folders.map((f) => f.id),
                  convKeys: st.conversations.map((c) => c.key),
                });
              },
            },
          },
          [svgIcon(UI_ICONS.trash, 15), emptyLabel]
        );
        rightBtns.push(emptyBtn);
      }

      return el('div', { className: 'rgi-modal-actions rgi-modal-actions-split' }, [
        el('div', { className: 'rgi-modal-actions-left' }, leftBtns),
        el('div', { className: 'rgi-modal-actions-right' }, rightBtns),
      ]);
    }
  }

  root.trash = Object.assign(root.trash || {}, { TrashModal });
})();
