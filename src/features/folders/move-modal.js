(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { el, svgIcon, canonicalKey } = root.dom;
  const UI_ICONS = root.icons.UI;
  const { buildFolderBadge } = root.folders;

  // Builds the "Move conversations to folder" modal picker
  function buildMoveModal(ctrl, conversations, onDone = null) {
    const store = ctrl.store;
    const count = conversations.length;
    const anyCurrentlyFiled = conversations.some((c) => Boolean(store.state.items[canonicalKey(c.id)]));

    const listEl = el('div', { className: 'rgi-move-list' });

    for (const { folder, depth } of store.getFlattenedTree()) {
      const totalCount = store.getRecursiveItemCount(folder.id);
      listEl.appendChild(
        el(
          'button',
          {
            className: `rgi-move-option${depth > 0 ? ' rgi-move-option-sub' : ''}`,
            style: depth > 0 ? { paddingLeft: `${12 + depth * 18}px` } : undefined,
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
            el('span', { className: 'rgi-ws-count', text: String(totalCount) }),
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
          svgIcon(UI_ICONS.plus, 15),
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
            svgIcon(UI_ICONS.unfile, 15),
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

    const dialog = el(
      'div',
      {
        className: 'rgi-modal',
        attrs: {
          role: 'dialog',
          'aria-modal': 'true',
          'aria-labelledby': 'rgi-move-modal-title',
        },
        dataset: { rgiOwned: 'true' },
        events: { click: (e) => e.stopPropagation() },
      },
      [
        el('h2', {
          id: 'rgi-move-modal-title',
          className: 'rgi-modal-title',
          text: `Move ${count} conversation${count > 1 ? 's' : ''}`,
        }),
        el('p', {
          className: 'rgi-modal-desc',
          text: 'Choose a destination folder or subfolder.',
        }),
        listEl,
        el('div', { className: 'rgi-modal-actions' }, [cancelBtn]),
      ]
    );

    const backdrop = el(
      'div',
      {
        className: 'rgi-modal-backdrop',
        dataset: { rgiOwned: 'true' },
        events: { click: () => ctrl.closeModal() },
      },
      [dialog]
    );

    return {
      backdrop,
      focusInitial: () => cancelBtn.focus(),
    };
  }

  root.folders = Object.assign(root.folders || {}, { buildMoveModal });
})();
