(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, canonicalKey } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;
  const { TrashDragDrop } = root.trash;

  class TrashSidebarEntry {
    constructor(controller) {
      this.ctrl = controller;
      this.rowWrapEl = null;
      this._lastRenderSig = null;
      this.dragDrop = new TrashDragDrop(controller);
    }

    initDragListeners() {
      this.dragDrop.init();
    }

    teardown() {
      this._lastRenderSig = null;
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

      const total = this.ctrl.getTotalCount();
      const policy = this.ctrl.getPolicy();
      const isOpen = this.ctrl.modal.isOpen();
      const renderSig = `${total}|${policy}|${isOpen ? 1 : 0}`;
      if (this.rowWrapEl.childElementCount > 0 && this._lastRenderSig === renderSig) {
        return;
      }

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

      this.dragDrop.attachDropTarget(btn);
      this.rowWrapEl.replaceChildren(btn);
      this._lastRenderSig = renderSig;
    }
  }

  root.trash = Object.assign(root.trash || {}, { TrashSidebarEntry });
})();
