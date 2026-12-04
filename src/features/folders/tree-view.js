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
      this.dragDrop = new FoldersDragDrop(controller);
    }

    get store() {
      return this.ctrl.store;
    }

    initDragListeners() {
      this.dragDrop.init();
    }

    teardown() {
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
      this.sectionEl.textContent = '';

      const st = this.store.state;
      const sortMode = this.ctrl.settings.folderSortMode || 'manual';
      const inSelectionMode = Boolean(root.features?.bulkDelete?.selectionMode);
      const isDeleting = Boolean(root.features?.bulkDelete?.isDeleting);
      const currentInfo = sel.getCurrentConversationInfo();
      const activeKey = currentInfo ? canonicalKey(currentInfo.id) : null;
      const rootFolders = this.store.getChildFolders(null, sortMode);

      const isCardActive =
        (inSelectionMode && this.ctrl.getSelectedFolderIds().length > 0) ||
        Boolean(this.ctrl.modalEl && this.ctrl.modalEl.isConnected);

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

      this.sectionEl.appendChild(card);
    }
  }

  root.folders = Object.assign(root.folders || {}, { FoldersTreeView });
})();
