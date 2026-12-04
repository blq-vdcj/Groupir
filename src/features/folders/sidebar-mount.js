(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;

  function ensureFoldersSectionMounted(sidebar, sectionEl, layout) {
    const anchor = sel.findVerticalSidebarAnchor(sidebar, { allowListFallback: true });
    if (!anchor) {
      if (sectionEl.isConnected) sectionEl.remove();
      return false;
    }

    let mount = null;
    if (layout === 'recent-folders-trash') {
      const trashSection = sidebar.querySelector('.rgi-trash-section[data-rgi-owned="true"]');
      const listContainer = sel.findConversationsListContainer(sidebar);
      const targetParent = anchor.parent;
      if (trashSection && trashSection.parentElement === targetParent) {
        mount = { parent: targetParent, beforeNode: trashSection };
      } else if (listContainer && listContainer.parentElement === targetParent) {
        mount = { parent: targetParent, beforeNode: listContainer.nextSibling };
      } else {
        mount = { parent: targetParent, beforeNode: null };
      }
    } else if (layout === 'folders-recent-trash') {
      mount = anchor;
    } else {
      const trashSection = sidebar.querySelector('.rgi-trash-section[data-rgi-owned="true"]');
      if (
        trashSection &&
        trashSection.parentElement === anchor.parent &&
        sidebar.contains(trashSection.parentElement) &&
        sel.isVerticalFlowContainer(trashSection.parentElement)
      ) {
        mount = { parent: trashSection.parentElement, beforeNode: trashSection };
      } else {
        mount = anchor;
      }
    }

    const alreadyInPlace =
      sectionEl.isConnected &&
      sectionEl.parentElement === mount.parent &&
      (mount.beforeNode
        ? sectionEl.nextElementSibling === mount.beforeNode
        : sectionEl === mount.parent.lastElementChild);

    if (!alreadyInPlace) {
      mount.parent.insertBefore(sectionEl, mount.beforeNode);
    }
    return true;
  }

  function buildFoldersSectionHeader(ctrl, st, dragDrop, inSelectionMode, isDeleting, onRender) {
    const headerEl = el('div', {
      className: 'rgi-folder-section-header',
      dataset: { rgiOwned: 'true' },
    });
    dragDrop.attachHeaderDropTarget(headerEl);

    const leftGroup = el('div', { className: 'rgi-folder-header-left' });

    if (inSelectionMode && st.folders.length > 0) {
      const selectedCount = ctrl.getSelectedFolderIds().length;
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
                  ctrl.clearFolderSelection();
                } else {
                  ctrl.selectAllFolders();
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
              ctrl.store.save({ sync: false });
              onRender();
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
      const sortMode = ctrl.settings.folderSortMode || 'manual';
      const sortTitles = {
        manual: 'Folder order: Manual (click for A → Z)',
        'alpha-asc': 'Folder order: A → Z (click for Z → A)',
        'alpha-desc': 'Folder order: Z → A (click for Manual)',
      };
      const sortBtn =
        st.folders.length > 1
          ? el(
              'button',
              {
                className: `rgi-folder-sort-btn${sortMode !== 'manual' ? ' rgi-active' : ''}`,
                attrs: {
                  type: 'button',
                  title: sortTitles[sortMode] || sortTitles.manual,
                  'aria-label': sortTitles[sortMode] || sortTitles.manual,
                },
                events: {
                  click: (e) => {
                    e.stopPropagation();
                    ctrl.cycleFolderSortMode();
                  },
                },
              },
              sortMode === 'manual'
                ? [svgIcon(UI_ICONS.sort, 13)]
                : [el('span', { text: sortMode === 'alpha-asc' ? 'A-Z' : 'Z-A' })]
            )
          : null;

      headerEl.appendChild(
        el('div', { className: 'rgi-folder-header-right' }, [
          sortBtn,
          root.features?.handoff
            ? el(
                'button',
                {
                  className: 'rgi-icon-btn rgi-icon-btn-sm rgi-folder-header-add',
                  attrs: {
                    type: 'button',
                    title: 'Send current chat to Antigravity (Alt+Shift+H)',
                    'aria-label': 'Send current chat to Antigravity',
                  },
                  events: {
                    click: (e) => {
                      e.stopPropagation();
                      root.features.handoff.openModal();
                    },
                  },
                },
                [svgIcon(UI_ICONS.spark, 13)]
              )
            : null,
          el(
            'button',
            {
              className: 'rgi-icon-btn rgi-icon-btn-sm rgi-folder-header-add',
              attrs: { type: 'button', title: 'New folder', 'aria-label': 'Create new folder' },
              events: {
                click: (e) => {
                  e.stopPropagation();
                  ctrl.openFolderEditorModal(null, null);
                },
              },
            },
            [svgIcon(UI_ICONS.plus, 15)]
          ),
        ])
      );
    } else if (ctrl.getSelectedFolderIds().length > 0) {
      headerEl.appendChild(
        el('span', {
          className: 'rgi-count-pill',
          text: `${ctrl.getSelectedFolderIds().length}/${st.folders.length}`,
        })
      );
    }

    return headerEl;
  }

  root.folders = Object.assign(root.folders || {}, {
    ensureFoldersSectionMounted,
    buildFoldersSectionHeader,
  });
})();
