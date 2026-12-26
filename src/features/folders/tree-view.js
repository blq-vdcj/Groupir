(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, canonicalKey } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;
  const {
    FoldersDragDrop,
    syncRecentRowsWithFolders,
    ensureFoldersSectionMounted,
    buildFoldersSectionHeader,
    buildFolderNode,
  } = root.folders;

  class FoldersTreeView {
    constructor(controller) {
      this.ctrl = controller;
      this.sectionEl = null;
      this._lastRenderSig = null;
      this.dragDrop = new FoldersDragDrop(controller);
    }

    get store() {
      return this.ctrl.store;
    }

    initDragListeners() {
      this.dragDrop.init();
    }

    teardown() {
      this._lastRenderSig = null;
      if (this.sectionEl && this.sectionEl.isConnected) {
        this.sectionEl.remove();
      }
      document.querySelectorAll('.rgi-row-in-folder-hidden').forEach((node) => {
        node.classList.remove('rgi-row-in-folder-hidden');
      });
      document.querySelectorAll('.rgi-recent-folder-badge[data-rgi-owned="true"]').forEach((node) => {
        node.remove();
      });
      document.querySelectorAll('[data-rgi-drag-conv-id]').forEach((node) => {
        delete node.dataset.rgiDragConvId;
        node.removeAttribute('draggable');
      });
    }

    syncRecentRows(sidebar) {
      syncRecentRowsWithFolders(this.ctrl, sidebar);
    }

    ensureMounted(sidebar) {
      if (!this.sectionEl) {
        this.sectionEl = el('section', {
          className: 'rgi-folders-section',
          attrs: { 'aria-label': 'Folders' },
          dataset: { rgiOwned: 'true' },
        });
      }
      const layout = this.ctrl.settings.sidebarLayout || 'folders-trash-recent';
      return ensureFoldersSectionMounted(sidebar, this.sectionEl, layout);
    }

    render() {
      if (!this.sectionEl) return;

      const st = this.store.state;
      const sortMode = this.ctrl.settings.folderSortMode || 'manual';
      const inSelectionMode = Boolean(root.features?.bulkDelete?.selectionMode);
      const isDeleting = Boolean(root.features?.bulkDelete?.isDeleting);
      const currentInfo = sel.getCurrentConversationInfo();
      const activeKey = currentInfo ? canonicalKey(currentInfo.id) : null;
      const selectedIdsKey = inSelectionMode ? this.ctrl.getSelectedFolderIds().slice().sort().join(',') : '';
      const isCardActive =
        (inSelectionMode && selectedIdsKey.length > 0) ||
        Boolean(this.ctrl.modalEl && this.ctrl.modalEl.isConnected);
      const foldersSig = st.folders
        .map((f) => `${f.id}:${f.parentId || ''}:${f.name}:${f.color}:${f.icon}:${f.badgeStyle}:${f.collapsed ? 1 : 0}:${f.sortOrder}:${f.updatedAt}`)
        .join(';');
      const itemsSig = Object.values(st.items)
        .map((it) => `${it.key}:${it.folderId}:${it.title}`)
        .join(';');
      const renderSig = [
        this.store.revision,
        st.sectionCollapsed ? '1' : '0',
        sortMode,
        inSelectionMode ? '1' : '0',
        isDeleting ? '1' : '0',
        activeKey || '',
        isCardActive ? '1' : '0',
        this.ctrl.newChat?.activeFolderId || '',
        selectedIdsKey,
        foldersSig,
        itemsSig,
      ].join('|');

      if (this.sectionEl.childElementCount > 0 && this._lastRenderSig === renderSig) {
        return;
      }

      const rootFolders = this.store.getChildFolders(null, sortMode);

      const card = el('div', {
        className: `rgi-panel rgi-folders-card${st.sectionCollapsed ? ' rgi-folders-collapsed' : ''}${
          isCardActive ? ' rgi-active' : ''
        }`,
      });
      card.appendChild(
        buildFoldersSectionHeader(this.ctrl, st, this.dragDrop, inSelectionMode, isDeleting, () => this.render())
      );

      if (!st.sectionCollapsed) {
        const body = el('div', { className: 'rgi-folder-tree' });
        if (rootFolders.length === 0) {
          body.appendChild(
            el(
              'button',
              {
                className: 'rgi-folder-empty-btn',
                attrs: { type: 'button' },
                events: { click: () => this.ctrl.openFolderEditorModal(null, null) },
              },
              [svgIcon(UI_ICONS.plus, 14), el('span', { text: 'New folder' })]
            )
          );
        } else {
          for (const folder of rootFolders) {
            body.appendChild(
              buildFolderNode(
                this.ctrl,
                this.dragDrop,
                folder,
                0,
                activeKey,
                inSelectionMode,
                isDeleting,
                () => this.render()
              )
            );
          }
        }
        card.appendChild(body);
      }

      this.sectionEl.replaceChildren(card);
      this._lastRenderSig = renderSig;
    }
  }

  root.folders = Object.assign(root.folders || {}, { FoldersTreeView });
})();
