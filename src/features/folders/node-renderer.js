(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;
  const { MAX_DEPTH, buildFolderBadge } = root.folders;

  function buildFolderRowActions(ctrl, folder, canAddSubfolder) {
    const ghApi = root.features?.githubRefresh;
    const ghLink = ghApi ? ghApi.getLinkForFolder(folder.id) : null;

    return el('div', { className: 'rgi-folder-actions' }, [
      ghApi
        ? el(
            'button',
            {
              className: `rgi-icon-btn rgi-icon-btn-sm rgi-folder-action-btn rgi-folder-gh-btn${
                ghLink ? ' rgi-active' : ''
              }${ghApi.isRefreshing ? ' rgi-spinning' : ''}`,
              attrs: {
                type: 'button',
                disabled: ghApi.isRefreshing,
                title: ghLink
                  ? `Refresh GitHub: ${ghLink.label} (Shift+Click to edit)`
                  : `Link & refresh GitHub repo for "${folder.name}"`,
                'aria-label': ghLink
                  ? `Refresh GitHub ${ghLink.label} for ${folder.name}`
                  : `Link GitHub repo for ${folder.name}`,
              },
              events: {
                click: (e) => {
                  e.stopPropagation();
                  ghApi.refreshForFolder(folder.id, { configure: Boolean(e.shiftKey) });
                },
              },
            },
            [svgIcon(UI_ICONS.refresh, 13)]
          )
        : null,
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
              ctrl.startNewChatInFolder(folder.id);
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
                  ctrl.openFolderEditorModal(null, folder.id);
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
              ctrl.openFolderEditorModal(folder);
            },
          },
        },
        [svgIcon(UI_ICONS.more, 14)]
      ),
    ]);
  }

  function buildFiledChatRow(ctrl, item, folder, activeKey, inSelectionMode) {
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
          click: (e) => {
            e.stopPropagation();
            ctrl.openFiledConversation(item, e);
          },
          auxclick: (e) => {
            if (e.button === 1) {
              e.preventDefault();
              e.stopPropagation();
              ctrl.openFiledConversation(item, e);
            }
          },
          keydown: (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              e.stopPropagation();
              ctrl.openFiledConversation(item, e);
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
                    ctrl.unfileConversations([item.key]);
                  },
                },
              },
              [svgIcon(UI_ICONS.close, 13)]
            )
          : null,
      ]
    );
  }

  function buildFolderNode(ctrl, dragDrop, folder, depth, activeKey, inSelectionMode, isDeleting, onRender) {
    const store = ctrl.store;
    const sortMode = ctrl.settings.folderSortMode || 'manual';
    const childFolders = store.getChildFolders(folder.id, sortMode);
    const directItems = store.getDirectItemsInFolder(folder.id);
    const totalCount = store.getRecursiveItemCount(folder.id);
    const isPendingTarget = ctrl.newChat.activeFolderId === folder.id;
    const isSelected = inSelectionMode && ctrl.selectedFolderIds.has(folder.id);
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
            store.save({ sync: false });
            onRender();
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
                if (!isDeleting) ctrl.toggleFolderSelection(folder.id);
              },
            },
          },
          [svgIcon(UI_ICONS.check, 12)]
        )
      : null;

    const toggleRow = () => {
      if (inSelectionMode) {
        if (!isDeleting) ctrl.toggleFolderSelection(folder.id);
        return;
      }
      folder.collapsed = !folder.collapsed;
      store.save({ sync: false });
      onRender();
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
        !inSelectionMode ? buildFolderRowActions(ctrl, folder, canAddSubfolder) : null,
      ]
    );

    dragDrop.attachFolderRowDropTarget(rowEl, folder, inSelectionMode);
    nodeEl.appendChild(rowEl);

    if (!folder.collapsed) {
      const childrenWrap = el('div', { className: 'rgi-folder-children' });
      for (const sub of childFolders) {
        childrenWrap.appendChild(
          buildFolderNode(ctrl, dragDrop, sub, depth + 1, activeKey, inSelectionMode, isDeleting, onRender)
        );
      }
      for (const item of directItems) {
        childrenWrap.appendChild(buildFiledChatRow(ctrl, item, folder, activeKey, inSelectionMode));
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

  root.folders = Object.assign(root.folders || {}, { buildFolderNode });
})();
