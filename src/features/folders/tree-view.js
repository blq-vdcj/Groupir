(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { el, svgIcon, canonicalKey } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;
  const { MAX_DEPTH, buildFolderBadge, FoldersDragDrop } = root.folders;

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

    // ---- Sync Recent rows (hide filed chats or attach folder pill badge, enable drag) ----

    syncRecentRows(sidebar) {
      const all = sel.getConversations({
        excludePinned: false,
        includeHiddenByFolders: true,
        sidebarRoot: sidebar,
      });
      const inSelectionMode = Boolean(root.features?.bulkDelete?.selectionMode);
      const hideFiled = Boolean(this.ctrl.settings.hideFolderedFromRecent);
      let titlesUpdated = false;

      for (const conv of all) {
        const key = canonicalKey(conv.id);
        const item = key ? this.store.state.items[key] : null;
        const folder = item ? this.store.getFolderById(item.folderId) : null;

        if (item && folder) {
          if (conv.title && conv.title !== 'Untitled conversation' && item.title !== conv.title) {
            item.title = conv.title;
            titlesUpdated = true;
          }
          if (conv.url && item.url !== conv.url) {
            item.url = conv.url;
            titlesUpdated = true;
          }
        }

        if (folder && hideFiled) {
          conv.rowEl.classList.add('rgi-row-in-folder-hidden');
          const oldBadge = conv.rowEl.querySelector('.rgi-recent-folder-badge[data-rgi-owned="true"]');
          if (oldBadge) oldBadge.remove();
        } else {
          conv.rowEl.classList.remove('rgi-row-in-folder-hidden');
          let badge = conv.rowEl.querySelector('.rgi-recent-folder-badge[data-rgi-owned="true"]');
          if (folder && !hideFiled) {
            if (!badge) {
              badge = el('span', {
                className: 'rgi-recent-folder-badge',
                dataset: { rgiOwned: 'true' },
              });
              (conv.linkEl || conv.rowEl).appendChild(badge);
            }
            badge.textContent = '';
            badge.setAttribute('title', `Folder: ${this.store.getFolderPathLabel(folder.id)}`);
            badge.appendChild(
              el('span', { className: 'rgi-recent-folder-dot', style: { backgroundColor: folder.color } })
            );
            badge.appendChild(el('span', { className: 'rgi-recent-folder-badge-name', text: folder.name }));
          } else if (badge) {
            badge.remove();
          }
        }

        if (!inSelectionMode && !conv.rowEl.classList.contains('rgi-row-in-folder-hidden')) {
          conv.rowEl.dataset.rgiDragConvId = conv.id;
          conv.rowEl.setAttribute('draggable', 'true');
        } else {
          delete conv.rowEl.dataset.rgiDragConvId;
          conv.rowEl.removeAttribute('draggable');
        }
      }

      if (titlesUpdated) this.store.save({ sync: false });
    }

    // ---- Sidebar Mounting (directly above Trash when mounted, else above Recent) ----

    ensureMounted(sidebar) {
      if (!this.sectionEl) {
        this.sectionEl = el('section', {
          className: 'rgi-folders-section',
          attrs: { 'aria-label': 'Folders' },
          dataset: { rgiOwned: 'true' },
        });
      }

      let mount = null;
      const trashSection = sidebar.querySelector('.rgi-trash-section[data-rgi-owned="true"]');
      if (
        trashSection &&
        trashSection.parentElement &&
        sidebar.contains(trashSection.parentElement) &&
        sel.isVerticalFlowContainer(trashSection.parentElement)
      ) {
        mount = { parent: trashSection.parentElement, beforeNode: trashSection };
      } else {
        mount = sel.findVerticalSidebarAnchor(sidebar, { allowListFallback: true });
      }

      if (!mount) {
        if (this.sectionEl.isConnected) this.sectionEl.remove();
        return false;
      }

      const alreadyInPlace =
        this.sectionEl.isConnected &&
        this.sectionEl.parentElement === mount.parent &&
        (mount.beforeNode
          ? this.sectionEl.nextElementSibling === mount.beforeNode
          : this.sectionEl === mount.parent.firstElementChild);

      if (!alreadyInPlace) {
        mount.parent.insertBefore(this.sectionEl, mount.beforeNode);
      }
      return true;
    }

    // ---- Recursive Tree Rendering (Material 3 surface card + pill rows) ----

    render() {
      if (!this.sectionEl) return;
      this.sectionEl.textContent = '';

      const st = this.store.state;
      const inSelectionMode = Boolean(root.features?.bulkDelete?.selectionMode);
      const isDeleting = Boolean(root.features?.bulkDelete?.isDeleting);
      const currentInfo = sel.getCurrentConversationInfo();
      const activeKey = currentInfo ? canonicalKey(currentInfo.id) : null;
      const rootFolders = this.store.getChildFolders(null);

      const isCardActive =
        (inSelectionMode && this.ctrl.getSelectedFolderIds().length > 0) ||
        Boolean(this.ctrl.modalEl && this.ctrl.modalEl.isConnected);

      const card = el('div', {
        className: `rgi-panel rgi-folders-card${st.sectionCollapsed ? ' rgi-folders-collapsed' : ''}${
          isCardActive ? ' rgi-active' : ''
        }`,
      });
      card.appendChild(this._buildSectionHeader(st, inSelectionMode, isDeleting));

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
            body.appendChild(this._buildFolderNode(folder, 0, activeKey, inSelectionMode, isDeleting));
          }
        }
        card.appendChild(body);
      }

      this.sectionEl.appendChild(card);
    }

    _buildSectionHeader(st, inSelectionMode, isDeleting) {
      const headerEl = el('div', {
        className: 'rgi-folder-section-header',
        dataset: { rgiOwned: 'true' },
      });
      this.dragDrop.attachHeaderDropTarget(headerEl);

      const leftGroup = el('div', { className: 'rgi-folder-header-left' });

      if (inSelectionMode && st.folders.length > 0) {
        const selectedCount = this.ctrl.getSelectedFolderIds().length;
        const allSelected = selectedCount === st.folders.length;
        const someSelected = selectedCount > 0 && !allSelected;

        leftGroup.appendChild(
          el(
            'button',
            {
              className: `rgi-checkbox rgi-checkbox-sm${
                allSelected ? ' rgi-checked' : someSelected ? ' rgi-mixed' : ''
              }`,
              attrs: {
                type: 'button',
                role: 'checkbox',
                'aria-checked': allSelected ? 'true' : someSelected ? 'mixed' : 'false',
                'aria-label': allSelected ? 'Deselect all folders' : 'Select all folders',
                title: allSelected ? 'Deselect all folders' : 'Select all folders for bulk delete',
                disabled: isDeleting,
              },
              events: {
                click: (e) => {
                  e.stopPropagation();
                  if (allSelected) {
                    this.ctrl.clearFolderSelection();
                  } else {
                    this.ctrl.selectAllFolders();
                  }
                },
              },
            },
            [svgIcon(allSelected ? UI_ICONS.check : UI_ICONS.minus, 12)]
          )
        );
      }

      leftGroup.appendChild(
        el(
          'button',
          {
            className: 'rgi-folder-section-title-btn',
            attrs: { type: 'button', 'aria-expanded': String(!st.sectionCollapsed) },
            events: {
              click: () => {
                st.sectionCollapsed = !st.sectionCollapsed;
                this.store.save({ sync: false });
                this.render();
              },
            },
          },
          [
            svgIcon(st.sectionCollapsed ? UI_ICONS.chevronRight : UI_ICONS.chevronDown, 14),
            el('span', { className: 'rgi-folder-section-label', text: 'Folders' }),
          ]
        )
      );

      headerEl.appendChild(leftGroup);

      if (!inSelectionMode) {
        headerEl.appendChild(
          el(
            'button',
            {
              className: 'rgi-icon-btn rgi-icon-btn-sm rgi-folder-header-add',
              attrs: { type: 'button', title: 'New folder', 'aria-label': 'Create new folder' },
              events: {
                click: (e) => {
                  e.stopPropagation();
                  this.ctrl.openFolderEditorModal(null, null);
                },
              },
            },
            [svgIcon(UI_ICONS.plus, 15)]
          )
        );
      } else if (this.ctrl.getSelectedFolderIds().length > 0) {
        headerEl.appendChild(
          el('span', {
            className: 'rgi-count-pill',
            text: `${this.ctrl.getSelectedFolderIds().length}/${st.folders.length}`,
          })
        );
      }

      return headerEl;
    }

    _buildFolderNode(folder, depth, activeKey, inSelectionMode, isDeleting) {
      const childFolders = this.store.getChildFolders(folder.id);
      const directItems = this.store.getDirectItemsInFolder(folder.id);
      const totalCount = this.store.getRecursiveItemCount(folder.id);
      const isPendingTarget = this.ctrl.newChat.activeFolderId === folder.id;
      const isSelected = inSelectionMode && this.ctrl.selectedFolderIds.has(folder.id);
      const hasOwnInstructions = Boolean(folder.instructions && folder.instructions.trim());
      const canAddSubfolder = depth < MAX_DEPTH;

      const nodeEl = el('div', {
        className: `rgi-folder-node rgi-folder-depth-${depth}${isPendingTarget ? ' rgi-folder-node-pending' : ''}`,
        dataset: { rgiOwned: 'true', rgiFolderId: folder.id },
      });

      const chevronBtn = el(
        'button',
        {
          className: 'rgi-icon-btn rgi-icon-btn-sm rgi-folder-chevron-btn',
          attrs: {
            type: 'button',
            title: folder.collapsed ? 'Expand folder' : 'Collapse folder',
            'aria-label': folder.collapsed ? `Expand ${folder.name}` : `Collapse ${folder.name}`,
          },
          events: {
            click: (e) => {
              e.stopPropagation();
              folder.collapsed = !folder.collapsed;
              this.store.save({ sync: false });
              this.render();
            },
          },
        },
        [svgIcon(folder.collapsed ? UI_ICONS.chevronRight : UI_ICONS.chevronDown, 14)]
      );

      const selectCheckBtn = inSelectionMode
        ? el(
            'button',
            {
              className: `rgi-checkbox rgi-checkbox-sm${isSelected ? ' rgi-checked' : ''}`,
              attrs: {
                type: 'button',
                role: 'checkbox',
                'aria-checked': String(isSelected),
                'aria-label': `Select folder "${folder.name}"`,
                disabled: isDeleting,
              },
              events: {
                click: (e) => {
                  e.stopPropagation();
                  if (!isDeleting) this.ctrl.toggleFolderSelection(folder.id);
                },
              },
            },
            [svgIcon(UI_ICONS.check, 12)]
          )
        : null;

      const toggleRow = () => {
        if (inSelectionMode) {
          if (!isDeleting) this.ctrl.toggleFolderSelection(folder.id);
          return;
        }
        folder.collapsed = !folder.collapsed;
        this.store.save({ sync: false });
        this.render();
      };

      const rowEl = el(
        'div',
        {
          className: `rgi-folder-row${depth === 0 ? ' rgi-folder-row-root' : ' rgi-folder-row-sub'}${
            isSelected ? ' rgi-folder-row-selected' : ''
          }${inSelectionMode ? ' rgi-folder-row-selecting' : ''}`,
          attrs: {
            role: 'button',
            tabindex: '0',
            draggable: inSelectionMode ? 'false' : 'true',
            'aria-expanded': String(!folder.collapsed),
            title: hasOwnInstructions ? `${folder.name} (has default instructions)` : folder.name,
          },
          dataset: { rgiOwned: 'true', rgiDragFolderId: folder.id },
          events: {
            click: toggleRow,
            keydown: (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleRow();
              }
            },
          },
        },
        [
          chevronBtn,
          selectCheckBtn,
          buildFolderBadge(folder, depth, 'sm'),
          el('span', { className: 'rgi-folder-name', text: folder.name }),
          !inSelectionMode && hasOwnInstructions
            ? el(
                'span',
                {
                  className: 'rgi-folder-inst-dot',
                  attrs: { title: 'Has local default instructions', 'aria-hidden': 'true' },
                },
                [svgIcon(UI_ICONS.note, 11)]
              )
            : null,
          totalCount > 0 ? el('span', { className: 'rgi-pill-muted rgi-folder-count', text: String(totalCount) }) : null,
          !inSelectionMode ? this._buildRowActions(folder, canAddSubfolder) : null,
        ]
      );

      this.dragDrop.attachFolderRowDropTarget(rowEl, folder, inSelectionMode);
      nodeEl.appendChild(rowEl);

      if (!folder.collapsed) {
        const childrenWrap = el('div', { className: 'rgi-folder-children' });
        for (const sub of childFolders) {
          childrenWrap.appendChild(
            this._buildFolderNode(sub, depth + 1, activeKey, inSelectionMode, isDeleting)
          );
        }
        for (const item of directItems) {
          childrenWrap.appendChild(this._buildFiledChatRow(item, folder, activeKey, inSelectionMode));
        }
        if (childFolders.length === 0 && directItems.length === 0) {
          childrenWrap.appendChild(
            el('div', { className: 'rgi-folder-empty-hint', text: 'Drop chats here or click +' })
          );
        }
        nodeEl.appendChild(childrenWrap);
      }

      return nodeEl;
    }

    _buildRowActions(folder, canAddSubfolder) {
      return el('div', { className: 'rgi-folder-actions' }, [
        el(
          'button',
          {
            className: 'rgi-icon-btn rgi-icon-btn-sm rgi-folder-action-btn',
            attrs: {
              type: 'button',
              title: `New chat in "${folder.name}"`,
              'aria-label': `New chat in ${folder.name}`,
            },
            events: {
              click: (e) => {
                e.stopPropagation();
                this.ctrl.startNewChatInFolder(folder.id);
              },
            },
          },
          [svgIcon(UI_ICONS.plus, 14)]
        ),
        canAddSubfolder
          ? el(
              'button',
              {
                className: 'rgi-icon-btn rgi-icon-btn-sm rgi-folder-action-btn',
                attrs: {
                  type: 'button',
                  title: `New subfolder in "${folder.name}"`,
                  'aria-label': `New subfolder in ${folder.name}`,
                },
                events: {
                  click: (e) => {
                    e.stopPropagation();
                    this.ctrl.openFolderEditorModal(null, folder.id);
                  },
                },
              },
              [svgIcon(UI_ICONS.newFolder, 13)]
            )
          : null,
        el(
          'button',
          {
            className: 'rgi-icon-btn rgi-icon-btn-sm rgi-folder-action-btn',
            attrs: {
              type: 'button',
              title: `Edit "${folder.name}"`,
              'aria-label': `Edit ${folder.name}`,
            },
            events: {
              click: (e) => {
                e.stopPropagation();
                this.ctrl.openFolderEditorModal(folder);
              },
            },
          },
          [svgIcon(UI_ICONS.more, 14)]
        ),
      ]);
    }

    _buildFiledChatRow(item, folder, activeKey, inSelectionMode) {
      const isActive = Boolean(activeKey && activeKey === item.key);
      return el(
        'div',
        {
          className: `rgi-folder-chat${isActive ? ' rgi-folder-chat-active' : ''}`,
          attrs: {
            role: 'button',
            tabindex: '0',
            draggable: inSelectionMode ? 'false' : 'true',
            title: item.title,
          },
          dataset: { rgiOwned: 'true', rgiChatKey: item.key, rgiFolderId: folder.id },
          events: {
            click: () => this.ctrl.openFiledConversation(item),
            keydown: (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.ctrl.openFiledConversation(item);
              }
            },
          },
        },
        [
          svgIcon(UI_ICONS.chat, 13),
          el('span', { className: 'rgi-folder-chat-title', text: item.title }),
          !inSelectionMode
            ? el(
                'button',
                {
                  className: 'rgi-icon-btn rgi-icon-btn-sm rgi-folder-action-btn rgi-folder-chat-remove',
                  attrs: {
                    type: 'button',
                    title: 'Remove from folder (returns to Recent)',
                    'aria-label': `Remove ${item.title} from ${folder.name}`,
                  },
                  events: {
                    click: (e) => {
                      e.stopPropagation();
                      this.ctrl.unfileConversations([item.key]);
                    },
                  },
                },
                [svgIcon(UI_ICONS.close, 13)]
              )
            : null,
        ]
      );
    }
  }

  root.folders = Object.assign(root.folders || {}, { FoldersTreeView });
})();
