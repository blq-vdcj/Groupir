(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;

  // Builds the scrollable confirmation modal for both Trash soft-delete and Direct permanent delete
  function buildConfirmDeleteModal(ctrl, { targetConvs, targetFolders }) {
    const foldersApi = root.features?.folders;
    const trashApi = root.features?.trash;
    const useTrash = Boolean(trashApi?.isEnabled());

    const fCount = targetFolders.length;
    const cCount = targetConvs.length;
    const folderIds = targetFolders.map(({ folder }) => folder.id);
    const selectedConvIdSet = new Set(targetConvs.map((c) => c.id));
    const folderFiledItems =
      fCount > 0
        ? foldersApi.getItemsInSelectedFolders(folderIds).filter((item) => !selectedConvIdSet.has(item.id))
        : [];

    const previewItems = [];
    for (const { folder, depth } of targetFolders) {
      const pathLabel = foldersApi.getFolderPathLabel(folder.id);
      previewItems.push(
        el(
          'li',
          { className: 'rgi-modal-item rgi-modal-folder-item', attrs: { title: pathLabel } },
          [
            foldersApi.buildFolderBadge(folder, depth, 'sm'),
            el('span', { className: 'rgi-modal-folder-name', text: pathLabel }),
            el('span', { className: 'rgi-modal-folder-tag', text: 'Folder' }),
          ]
        )
      );
    }
    for (const item of targetConvs) {
      previewItems.push(
        el('li', { className: 'rgi-modal-item', text: item.title, attrs: { title: item.title } })
      );
    }

    let alsoDeleteFolderChats = false;
    const confirmLabelSpan = el('span');
    const updateConfirmLabel = () => {
      const total = fCount + cCount + (alsoDeleteFolderChats ? folderFiledItems.length : 0);
      confirmLabelSpan.textContent = useTrash ? `Move to Trash (${total})` : `Delete (${total})`;
    };
    updateConfirmLabel();

    let deleteChatsToggleEl = null;
    if (folderFiledItems.length > 0) {
      const checkBtn = el(
        'button',
        {
          className: 'rgi-checkbox rgi-checkbox-sm',
          attrs: { type: 'button', role: 'checkbox', 'aria-checked': 'false' },
        },
        [svgIcon(UI_ICONS.check, 12)]
      );

      const toggleChatsOpt = () => {
        alsoDeleteFolderChats = !alsoDeleteFolderChats;
        checkBtn.setAttribute('aria-checked', String(alsoDeleteFolderChats));
        checkBtn.classList.toggle('rgi-checked', alsoDeleteFolderChats);
        updateConfirmLabel();
      };

      deleteChatsToggleEl = el(
        'div',
        {
          className: 'rgi-modal-opt-check',
          attrs: { role: 'button', tabindex: '0' },
          events: {
            click: toggleChatsOpt,
            keydown: (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleChatsOpt();
              }
            },
          },
        },
        [
          checkBtn,
          el('span', {
            text: useTrash
              ? `Also move ${folderFiledItems.length} conversation${
                  folderFiledItems.length > 1 ? 's' : ''
                } inside these folders to Trash`
              : `Also permanently delete ${folderFiledItems.length} conversation${
                  folderFiledItems.length > 1 ? 's' : ''
                } inside these folders`,
          }),
        ]
      );
    }

    const cancelBtn = el('button', {
      className: 'rgi-btn rgi-btn-secondary',
      text: 'Cancel',
      attrs: { type: 'button' },
      events: { click: () => ctrl.closeConfirmModal() },
    });

    const confirmBtn = el(
      'button',
      {
        className: 'rgi-btn rgi-btn-danger',
        attrs: { type: 'button' },
        events: {
          click: () => {
            ctrl.closeConfirmModal();
            ctrl.startBulkDelete({
              convs: targetConvs,
              folderIds,
              folderItemsToDelete: alsoDeleteFolderChats ? folderFiledItems : [],
            });
          },
        },
      },
      [svgIcon(UI_ICONS.trash, 15), confirmLabelSpan]
    );

    const itemSummary =
      fCount > 0 && cCount > 0
        ? `${fCount} folder${fCount > 1 ? 's' : ''} & ${cCount} conversation${cCount > 1 ? 's' : ''}`
        : fCount > 0
          ? `${fCount} folder${fCount > 1 ? 's' : ''}`
          : `${cCount} conversation${cCount > 1 ? 's' : ''}`;

    let titleText;
    let descText;
    if (useTrash) {
      const policy = trashApi.getPolicy();
      titleText = `Move ${itemSummary} to Trash?`;
      descText =
        policy === 'manual'
          ? 'Items will stay in Trash until you restore or purge them manually.'
          : `Items will be kept in Trash and permanently auto-purged after ${trashApi.getPolicyLabel()}. You can restore them anytime before then.`;
    } else if (fCount > 0 && cCount > 0) {
      titleText = `Delete ${itemSummary}?`;
      descText =
        'Selected conversations will be permanently removed quietly in the background. Deleted folders return unremoved chats to Recent.';
    } else if (fCount > 0) {
      titleText = `Delete ${itemSummary}?`;
      descText =
        'By default, deleting folders only removes the folders — their conversations return safely to Recent (and any unselected subfolders move up).';
    } else {
      titleText = `Delete ${itemSummary}?`;
      descText = 'This action is permanent. Selected conversations will be removed quietly in the background.';
    }

    const dialog = el(
      'div',
      {
        className: 'rgi-modal',
        attrs: {
          role: 'dialog',
          'aria-modal': 'true',
          'aria-labelledby': 'rgi-modal-title',
        },
        dataset: { rgiOwned: 'true' },
        events: { click: (e) => e.stopPropagation() },
      },
      [
        el('h2', { id: 'rgi-modal-title', className: 'rgi-modal-title', text: titleText }),
        el('p', { className: 'rgi-modal-desc', text: descText }),
        el('ul', { className: 'rgi-modal-list' }, previewItems),
        deleteChatsToggleEl,
        el('div', { className: 'rgi-modal-actions' }, [cancelBtn, confirmBtn]),
      ]
    );

    const backdrop = el(
      'div',
      {
        className: 'rgi-modal-backdrop',
        dataset: { rgiOwned: 'true' },
        events: { click: () => ctrl.closeConfirmModal() },
      },
      [dialog]
    );

    return {
      backdrop,
      focusInitial: () => cancelBtn.focus(),
    };
  }

  root.bulkDelete = Object.assign(root.bulkDelete || {}, { buildConfirmDeleteModal });
})();
