(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, showToast, createModalDialog, buildModalHeader } = root.dom;
  const UI_ICONS = root.icons.UI;
  const { buildTrashEmptyState, buildTrashItemList, buildTrashUnloadedHint } = root.trash;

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

      this.countdownInterval = setInterval(() => {
        if (this.isOpen() && !this.ctrl.isPurging) {
          this.render();
        }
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
      if (this.modalEl && this.modalEl.isConnected) {
        this.modalEl.remove();
      }
      this.modalEl = null;
      if (wasOpen && !silent) {
        this.ctrl.renderSidebarEntry();
      }
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (event.key === 'Escape' && this.isOpen() && !this.ctrl.isPurging) {
        event.preventDefault();
        this.close();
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
        dialog.appendChild(this._buildProgressBox());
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

    updateProgressUI() {
      if (!this.modalEl || !this.ctrl.isPurging) return;
      const box = this.modalEl.querySelector('.rgi-trash-progress-box');
      if (!box) {
        this.render();
        return;
      }
      const ctrl = this.ctrl;
      const { completed, total, failed, etaMs } = ctrl.purgeProgress;
      const pct = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;
      const label = box.querySelector('.rgi-tb-progress-label');
      const stats = box.querySelector('.rgi-tb-progress-stats');
      const fill = box.querySelector('.rgi-progress-fill');
      const stopBtn = box.querySelector('.rgi-btn-stop');

      const etaStr =
        etaMs && etaMs > 0 && !ctrl.abortPurge
          ? ` · ~${Math.max(1, Math.ceil(etaMs / 1000))}s`
          : '';
      if (label) {
        label.textContent = ctrl.abortPurge ? 'Stopping purge…' : 'Permanently deleting conversations…';
      }
      if (stats) {
        stats.textContent =
          failed > 0 ? `${completed}/${total} (${failed} err)${etaStr}` : `${completed}/${total}${etaStr}`;
      }
      if (fill) fill.style.width = `${pct}%`;
      if (stopBtn) stopBtn.disabled = ctrl.abortPurge;
    }

    _buildProgressBox() {
      const ctrl = this.ctrl;
      const { completed, total, failed } = ctrl.purgeProgress;
      const pct = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;

      return el('div', { className: 'rgi-panel rgi-trash-progress-box' }, [
        el('div', { className: 'rgi-tb-progress-head' }, [
          el('span', {
            className: 'rgi-tb-progress-label',
            text: ctrl.abortPurge ? 'Stopping purge…' : 'Permanently deleting conversations…',
          }),
          el('span', {
            className: 'rgi-tb-progress-stats',
            text: failed > 0 ? `${completed}/${total} (${failed} err)` : `${completed}/${total}`,
          }),
        ]),
        el('div', { className: 'rgi-progress-track' }, [
          el('div', { className: 'rgi-progress-fill', style: { width: `${pct}%` } }),
        ]),
        el(
          'button',
          {
            className: 'rgi-btn rgi-btn-stop',
            attrs: { type: 'button', disabled: ctrl.abortPurge },
            events: {
              click: () => {
                ctrl.abortPurge = true;
                this.render();
              },
            },
          },
          [svgIcon(UI_ICONS.stop, 14), el('span', { text: ctrl.abortPurge ? 'Stopping…' : 'Stop' })]
        ),
      ]);
    }

    _buildFooter(st, total) {
      const leftBtns = [];
      if (total > 0) {
        leftBtns.push(
          el(
            'button',
            {
              className: 'rgi-btn rgi-btn-secondary',
              attrs: { type: 'button' },
              events: { click: () => this.ctrl.restoreAll() },
            },
            [svgIcon(UI_ICONS.restore, 15), el('span', { text: 'Restore all' })]
          )
        );
      }

      const rightBtns = [
        el('button', {
          className: 'rgi-btn rgi-btn-secondary',
          text: 'Close',
          attrs: { type: 'button' },
          events: { click: () => this.close() },
        }),
      ];

      if (total > 0) {
        rightBtns.push(
          el(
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
                    this.confirmEmptyTimer = setTimeout(() => {
                      this._resetEmptyConfirm();
                      if (this.isOpen() && !this.ctrl.isPurging) this.render();
                    }, 5000);
                    this.render();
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
            [
              svgIcon(UI_ICONS.trash, 15),
              el('span', {
                text: this.confirmingEmpty ? `Confirm purge (${total})?` : `Empty trash (${total})`,
              }),
            ]
          )
        );
      }

      return el('div', { className: 'rgi-modal-actions rgi-modal-actions-split' }, [
        el('div', { className: 'rgi-modal-actions-left' }, leftBtns),
        el('div', { className: 'rgi-modal-actions-right' }, rightBtns),
      ]);
    }
  }

  root.trash = Object.assign(root.trash || {}, { TrashModal });
})();
