(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { el, svgIcon, showToast } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;
  const { formatRemaining } = root.trash;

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
      this.close();
      document.addEventListener('keydown', this._onKeyDown, true);

      this.modalEl = el(
        'div',
        {
          className: 'rgi-modal-backdrop',
          dataset: { rgiOwned: 'true' },
          events: {
            click: () => {
              if (!this.ctrl.isPurging) this.close();
            },
          },
        },
        [
          el('div', {
            className: 'rgi-modal rgi-modal-trash',
            attrs: {
              role: 'dialog',
              'aria-modal': 'true',
              'aria-labelledby': 'rgi-trash-modal-title',
            },
            dataset: { rgiOwned: 'true' },
            events: { click: (e) => e.stopPropagation() },
          }),
        ]
      );

      document.body.appendChild(this.modalEl);
      this.render();

      this.countdownInterval = setInterval(() => {
        if (this.isOpen() && !this.ctrl.isPurging) {
          this.render();
        }
      }, 30000);
    }

    close() {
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
        dialog.appendChild(this._buildEmptyState(policy));
      } else {
        const { listEl, hasUnloaded } = this._buildItemList(st, policy);
        dialog.appendChild(listEl);
        if (hasUnloaded) {
          dialog.appendChild(this._buildUnloadedHint());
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
          attrs: {
            'aria-label': 'Auto-purge schedule',
            disabled: ctrl.isPurging,
          },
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

      return el('div', { className: 'rgi-trash-modal-head' }, [
        el('div', { className: 'rgi-trash-modal-title-wrap' }, [
          svgIcon(UI_ICONS.trashOutline, 20),
          el('h2', {
            id: 'rgi-trash-modal-title',
            className: 'rgi-modal-title rgi-trash-title',
            text: total > 0 ? `Trash (${total})` : 'Trash',
          }),
        ]),
        policySelect,
      ]);
    }

    _buildProgressBox() {
      const ctrl = this.ctrl;
      const { completed, total, failed } = ctrl.purgeProgress;
      const pct = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;

      return el('div', { className: 'rgi-trash-progress-box' }, [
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

    _buildEmptyState(policy) {
      return el('div', { className: 'rgi-trash-empty' }, [
        svgIcon(UI_ICONS.trashOutline, 32),
        el('p', { className: 'rgi-trash-empty-title', text: 'Trash is empty' }),
        el('p', {
          className: 'rgi-trash-empty-sub',
          text:
            policy === 'manual'
              ? 'Deleted folders and conversations will wait here until you purge them manually.'
              : `Deleted folders and conversations wait here for ${this.ctrl.getPolicyLabel(policy)} before permanent auto-purge.`,
        }),
      ]);
    }

    _buildItemList(st, policy) {
      const listEl = el('div', { className: 'rgi-trash-list' });
      const foldersApi = root.features?.folders;
      const combined = [
        ...st.folders.map((f) => ({ kind: 'folder', trashedAt: f.trashedAt, data: f })),
        ...st.conversations.map((c) => ({ kind: 'conv', trashedAt: c.trashedAt, data: c })),
      ].sort((a, b) => (b.trashedAt || 0) - (a.trashedAt || 0));

      let hasUnloaded = false;

      for (const entry of combined) {
        const remaining = formatRemaining(entry.trashedAt, policy);
        if (entry.kind === 'folder') {
          listEl.appendChild(this._buildFolderRow(entry.data, remaining, foldersApi));
        } else {
          const isLoaded = Boolean(
            sel.findConversationById(entry.data.id, { includeHiddenByFolders: true, includeTrashed: true })
          );
          if (!isLoaded) hasUnloaded = true;
          listEl.appendChild(this._buildConversationRow(entry.data, remaining, isLoaded));
        }
      }

      return { listEl, hasUnloaded };
    }

    _buildFolderRow(f, remaining, foldersApi) {
      const badge = foldersApi?.buildFolderBadge
        ? foldersApi.buildFolderBadge(f, f.parentId ? 1 : 0, 'sm')
        : el('span', {
            className: 'rgi-ws-badge',
            text: f.name[0]?.toUpperCase() || 'F',
            style: { backgroundColor: f.color },
          });

      return el('div', { className: 'rgi-trash-item' }, [
        badge,
        el('div', { className: 'rgi-trash-item-copy' }, [
          el('div', { className: 'rgi-trash-item-title', text: f.name, attrs: { title: f.name } }),
          el('div', { className: 'rgi-trash-item-meta', text: `Folder · ${remaining}` }),
        ]),
        el('div', { className: 'rgi-trash-item-actions' }, [
          el(
            'button',
            {
              className: 'rgi-icon-btn',
              attrs: { type: 'button', title: 'Restore folder', 'aria-label': `Restore ${f.name}` },
              events: { click: () => this.ctrl.restoreFolder(f.id) },
            },
            [svgIcon(UI_ICONS.restore, 16)]
          ),
          el(
            'button',
            {
              className: 'rgi-icon-btn rgi-trash-del-btn',
              attrs: { type: 'button', title: 'Delete permanently', 'aria-label': `Delete ${f.name} permanently` },
              events: { click: () => this.ctrl.purgeItems({ folderIds: [f.id] }) },
            },
            [svgIcon(UI_ICONS.trash, 15)]
          ),
        ]),
      ]);
    }

    _buildConversationRow(c, remaining, isLoaded) {
      const metaBits = [];
      if (c.originalFolderName) metaBits.push(`From ${c.originalFolderName}`);
      metaBits.push(remaining);
      if (!isLoaded) metaBits.push('Not loaded in sidebar');

      return el('div', { className: 'rgi-trash-item' }, [
        el('span', { className: 'rgi-trash-chat-icon', attrs: { 'aria-hidden': 'true' } }, [
          svgIcon(UI_ICONS.chat, 15),
        ]),
        el('div', { className: 'rgi-trash-item-copy' }, [
          el('div', { className: 'rgi-trash-item-title', text: c.title, attrs: { title: c.title } }),
          el('div', { className: 'rgi-trash-item-meta', text: metaBits.join(' · ') }),
        ]),
        el('div', { className: 'rgi-trash-item-actions' }, [
          el(
            'button',
            {
              className: 'rgi-icon-btn',
              attrs: { type: 'button', title: 'Restore conversation', 'aria-label': `Restore ${c.title}` },
              events: { click: () => this.ctrl.restoreConversation(c.key) },
            },
            [svgIcon(UI_ICONS.restore, 16)]
          ),
          isLoaded
            ? el(
                'button',
                {
                  className: 'rgi-icon-btn rgi-trash-del-btn',
                  attrs: {
                    type: 'button',
                    title: 'Delete permanently from Gemini',
                    'aria-label': `Delete ${c.title} permanently`,
                  },
                  events: { click: () => this.ctrl.purgeItems({ convKeys: [c.key] }) },
                },
                [svgIcon(UI_ICONS.trash, 15)]
              )
            : el(
                'button',
                {
                  className: 'rgi-icon-btn',
                  attrs: {
                    type: 'button',
                    title: 'Remove entry from Trash list (not loaded in sidebar)',
                    'aria-label': `Remove ${c.title} from Trash`,
                  },
                  events: { click: () => this.ctrl.removeConversationEntryOnly(c.key) },
                },
                [svgIcon(UI_ICONS.close, 15)]
              ),
        ]),
      ]);
    }

    _buildUnloadedHint() {
      return el('div', { className: 'rgi-trash-unloaded-hint' }, [
        el('span', { text: 'Some older conversations are not loaded in the sidebar yet.' }),
        el('button', {
          className: 'rgi-link-btn',
          text: 'Load more',
          attrs: { type: 'button' },
          events: {
            click: async () => {
              await root.features?.bulkDelete?.loadMoreRecent?.();
              this.render();
            },
          },
        }),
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
