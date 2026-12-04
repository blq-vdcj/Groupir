(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, canonicalKey, createModalDialog, buildModalHeader } = root.dom;
  const UI_ICONS = root.icons.UI;
  const { buildFolderBadge } = root.folders;

  // Builds the "Move conversations to folder" modal picker
  function buildMoveModal(ctrl, conversations, onDone = null) {
    const store = ctrl.store;
    const count = conversations.length;
    const anyCurrentlyFiled = conversations.some((c) => Boolean(store.state.items[canonicalKey(c.id)]));

    const listEl = el('div', { className: 'rgi-move-list rgi-scroll-list' });

    for (const { folder, depth } of store.getFlattenedTree(null, 0, [], ctrl.settings.folderSortMode || 'manual')) {
      const totalCount = store.getRecursiveItemCount(folder.id);
      listEl.appendChild(
        el(
          'button',
          {
            className: `rgi-move-option${depth > 0 ? ' rgi-move-option-sub' : ''}`,
            style: depth > 0 ? { '--rgi-depth': String(depth) } : undefined,
            attrs: { type: 'button' },
            events: {
              click: async () => {
                ctrl.closeModal();
                await ctrl.assignConversationsToFolder(conversations, folder.id);
                if (typeof onDone === 'function') onDone();
              },
            },
          },
          [
            buildFolderBadge(folder, depth, 'sm'),
            el('span', { className: 'rgi-move-option-name', text: folder.name }),
            el('span', { className: 'rgi-pill-muted', text: String(totalCount) }),
          ]
        )
      );
    }

    listEl.appendChild(
      el(
        'button',
        {
          className: 'rgi-move-option rgi-move-option-new',
          attrs: { type: 'button' },
          events: {
            click: () => {
              ctrl.openFolderEditorModal(null, null, async (createdFolder) => {
                await ctrl.assignConversationsToFolder(conversations, createdFolder.id);
                if (typeof onDone === 'function') onDone();
              });
            },
          },
        },
        [
          svgIcon(UI_ICONS.plus, 16),
          el('span', { className: 'rgi-move-option-name', text: 'New folder or subfolder…' }),
        ]
      )
    );

    if (anyCurrentlyFiled) {
      listEl.appendChild(
        el(
          'button',
          {
            className: 'rgi-move-option rgi-move-option-unfile',
            attrs: { type: 'button' },
            events: {
              click: async () => {
                ctrl.closeModal();
                await ctrl.unfileConversations(conversations.map((c) => c.id));
                if (typeof onDone === 'function') onDone();
              },
            },
          },
          [
            svgIcon(UI_ICONS.unfile, 16),
            el('span', { className: 'rgi-move-option-name', text: 'Remove from folder (return to Recent)' }),
          ]
        )
      );
    }

    const cancelBtn = el('button', {
      className: 'rgi-btn rgi-btn-secondary',
      text: 'Cancel',
      attrs: { type: 'button' },
      events: { click: () => ctrl.closeModal() },
    });

    const { backdrop } = createModalDialog({
      titleId: 'rgi-move-modal-title',
      dialogClass: 'rgi-modal-move',
      onClose: () => ctrl.closeModal(),
      children: [
        buildModalHeader({
          titleId: 'rgi-move-modal-title',
          title: `Move ${count} conversation${count > 1 ? 's' : ''}`,
          subtitle: 'Choose a destination folder or subfolder.',
          icon: UI_ICONS.folderMove,
          badgeVariant: 'accent',
          onClose: () => ctrl.closeModal(),
        }),
        listEl,
        el('div', { className: 'rgi-modal-actions' }, [cancelBtn]),
      ],
    });

    return {
      backdrop,
      focusInitial: () => cancelBtn.focus(),
    };
  }

  root.folders = Object.assign(root.folders || {}, { buildMoveModal });
})();
