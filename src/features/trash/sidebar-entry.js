(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, canonicalKey, showToast } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;

  class TrashSidebarEntry {
    constructor(controller) {
      this.ctrl = controller;
      this.rowWrapEl = null;

      this._onFallbackDragStart = this._onFallbackDragStart.bind(this);
      this._onFallbackDragEnd = this._onFallbackDragEnd.bind(this);
    }

    initDragListeners() {
      document.addEventListener('dragstart', this._onFallbackDragStart, false);
      document.addEventListener('dragend', this._onFallbackDragEnd, false);
    }

    teardown() {
      if (this.rowWrapEl && this.rowWrapEl.isConnected) {
        this.rowWrapEl.remove();
      }
      document.querySelectorAll('.rgi-row-in-trash-hidden').forEach((node) => {
        node.classList.remove('rgi-row-in-trash-hidden');
      });
      if (!root.features?.folders?.isEnabled()) {
        document.querySelectorAll('[data-rgi-drag-conv-id]').forEach((node) => {
          delete node.dataset.rgiDragConvId;
          node.removeAttribute('draggable');
        });
      }
    }

    syncTrashedRows(sidebar) {
      const trashedKeys = this.ctrl.store.getTrashedKeySet();
      const all = sel.getConversations({
        excludePinned: false,
        includeHiddenByFolders: true,
        includeTrashed: true,
        sidebarRoot: sidebar,
      });

      const foldersEnabled = Boolean(root.features?.folders?.isEnabled());
      const inSelectionMode = Boolean(root.features?.bulkDelete?.selectionMode);

      for (const conv of all) {
        const isTrashed = trashedKeys.has(canonicalKey(conv.id));
        if (isTrashed && !conv.rowEl.classList.contains('rgi-row-pending-delete')) {
          conv.rowEl.classList.add('rgi-row-in-trash-hidden');
        } else if (!isTrashed) {
          conv.rowEl.classList.remove('rgi-row-in-trash-hidden');
        }

        if (!foldersEnabled) {
          if (!inSelectionMode && !isTrashed) {
            conv.rowEl.dataset.rgiDragConvId = conv.id;
            conv.rowEl.setAttribute('draggable', 'true');
          } else {
            delete conv.rowEl.dataset.rgiDragConvId;
            conv.rowEl.removeAttribute('draggable');
          }
        }
      }
    }

    ensureMounted(sidebar) {
      if (!this.rowWrapEl) {
        this.rowWrapEl = el('div', {
          className: 'rgi-trash-section',
          dataset: { rgiOwned: 'true' },
        });
      }

      const layout = this.ctrl.settings.sidebarLayout || 'folders-trash-recent';
      const anchor = sel.findVerticalSidebarAnchor(sidebar);
      if (!anchor) {
        if (this.rowWrapEl.isConnected) this.rowWrapEl.remove();
        return false;
      }

      const foldersSection = sidebar.querySelector('.rgi-folders-section[data-rgi-owned="true"]');
      let mount = null;

      if (layout === 'folders-recent-trash') {
        const listContainer = sel.findConversationsListContainer(sidebar);
        if (listContainer && listContainer.parentElement === anchor.parent) {
          mount = { parent: anchor.parent, beforeNode: listContainer.nextSibling };
        } else {
          mount = { parent: anchor.parent, beforeNode: null };
        }
      } else if (layout === 'recent-folders-trash') {
        if (foldersSection && foldersSection.parentElement === anchor.parent) {
          mount = { parent: anchor.parent, beforeNode: foldersSection.nextSibling };
        } else {
          mount = { parent: anchor.parent, beforeNode: null };
        }
      } else if (foldersSection && foldersSection.parentElement === anchor.parent) {
        mount = { parent: anchor.parent, beforeNode: foldersSection.nextSibling };
      } else {
        mount = anchor;
      }

      const alreadyInPlace =
        this.rowWrapEl.isConnected &&
        this.rowWrapEl.parentElement === mount.parent &&
        (mount.beforeNode
          ? this.rowWrapEl.nextElementSibling === mount.beforeNode
          : this.rowWrapEl === mount.parent.lastElementChild);

      if (!alreadyInPlace) {
        mount.parent.insertBefore(this.rowWrapEl, mount.beforeNode);
      }
      return true;
    }

    render() {
      if (!this.rowWrapEl) return;
      this.rowWrapEl.textContent = '';

      const total = this.ctrl.getTotalCount();
      const policy = this.ctrl.getPolicy();
      const isOpen = this.ctrl.modal.isOpen();

      const btn = el(
        'button',
        {
          className: `rgi-trash-trigger${total > 0 ? ' rgi-trash-nonempty' : ''}${isOpen ? ' rgi-active' : ''}`,
          attrs: {
            type: 'button',
            'aria-expanded': String(isOpen),
            title:
              total > 0
                ? `Open Trash (${total} item${total > 1 ? 's' : ''} · ${this.ctrl.getPolicyLabel(policy)})`
                : `Trash is empty (Auto-purge: ${this.ctrl.getPolicyLabel(policy)})`,
          },
          events: { click: () => this.ctrl.openModal() },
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

      this._attachDropTarget(btn);
      this.rowWrapEl.appendChild(btn);
    }

    _clearDragVisuals() {
      document.documentElement.classList.remove('rgi-dragging-chat');
      document.querySelectorAll('.rgi-drop-target-hover').forEach((node) => {
        node.classList.remove('rgi-drop-target-hover');
      });
    }

    _onFallbackDragStart(event) {
      if (!event.isTrusted || !this.ctrl.isEnabled() || root.features?.folders?.isEnabled()) return;
      if (root.features?.bulkDelete?.selectionMode || this.ctrl.isPurging) return;
      const target = event.target;
      if (!(target instanceof Element)) return;

      const recentRow = target.closest('[data-rgi-drag-conv-id]');
      if (!recentRow) return;
      const conv = sel.findConversationById(recentRow.dataset.rgiDragConvId, {
        includeHiddenByFolders: true,
      });
      if (!conv) return;
      const key = canonicalKey(conv.id);
      if (!key) return;

      root.activeDrag = {
        kind: 'chat',
        key,
        id: conv.id,
        rawId: conv.rawId,
        title: conv.title,
        url: conv.url || sel.buildConversationUrl(conv.rawId),
        fromFolderId: null,
      };
      if (event.dataTransfer) {
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', conv.title);
      }
      document.documentElement.classList.add('rgi-dragging-chat');
    }

    _onFallbackDragEnd() {
      if (root.features?.folders?.isEnabled()) return;
      root.activeDrag = null;
      this._clearDragVisuals();
    }

    _attachDropTarget(btn) {
      btn.addEventListener('dragover', (e) => {
        const dragged = root.activeDrag;
        if (!dragged || this.ctrl.isPurging || root.features?.bulkDelete?.selectionMode) return;
        if (dragged.kind !== 'chat' && dragged.kind !== 'folder') return;
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
        btn.classList.add('rgi-drop-target-hover');
      });

      btn.addEventListener('dragleave', (e) => {
        if (!btn.contains(e.relatedTarget)) {
          btn.classList.remove('rgi-drop-target-hover');
        }
      });

      btn.addEventListener('drop', async (e) => {
        const dragged = root.activeDrag;
        if (!e.isTrusted || !dragged || this.ctrl.isPurging || root.features?.bulkDelete?.selectionMode) return;
        if (dragged.kind !== 'chat' && dragged.kind !== 'folder') return;
        e.preventDefault();
        e.stopPropagation();
        root.activeDrag = null;
        this._clearDragVisuals();

        if (dragged.kind === 'folder') {
          await root.features?.folders?.deleteFolder?.(dragged.folderId);
          return;
        }
        await this._handleDropConversation(dragged);
      });
    }

    async _handleDropConversation(dragged) {
      const foldersApi = root.features?.folders;
      const originalFolderId =
        dragged.fromFolderId || foldersApi?.getFolderInfoForConversation?.(dragged.id)?.id || null;

      if (originalFolderId && foldersApi?.onConversationsDeleted) {
        await foldersApi.onConversationsDeleted([dragged.id]);
      }

      const res = await this.ctrl.moveToTrash({
        conversations: [
          {
            id: dragged.id,
            rawId: dragged.rawId,
            title: dragged.title,
            url: dragged.url || sel.buildConversationUrl(dragged.rawId),
            originalFolderId,
          },
        ],
      });

      if (res.addedConvs > 0) {
        const policy = this.ctrl.getPolicy();
        showToast(
          `Moved "${dragged.title}" to Trash (${
            policy === 'manual' ? 'manual purge' : `auto-purge: ${this.ctrl.getPolicyLabel()}`
          }).`,
          'info'
        );
      }
    }
  }

  root.trash = Object.assign(root.trash || {}, { TrashSidebarEntry });
})();
