(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, showToast, createModalDialog, buildModalHeader } = root.dom;
  const { UI: UI_ICONS, FOLDER_COLORS } = root.icons;
  const {
    MAX_DEPTH,
    buildFolderBadge,
    buildColorPicker,
    buildIconStudio,
    buildEditorInstructionsField,
  } = root.folders;

  function buildFolderEditorModal(ctrl, { folder = null, defaultParentId = null, onSaved = null } = {}) {
    const store = ctrl.store;
    const isEdit = Boolean(folder);
    const initialParentId = isEdit ? folder.parentId || null : defaultParentId || null;
    const initialParent = store.getFolderById(initialParentId);
    const trashEnabled = Boolean(root.features?.trash?.isEnabled());

    let selectedColor = folder
      ? folder.color
      : initialParent
        ? initialParent.color
        : FOLDER_COLORS[0].hex;
    let selectedParentId = initialParentId;
    let selectedIcon = folder ? folder.icon || '' : '';
    let selectedBadgeStyle = folder ? folder.badgeStyle || 'filled' : 'filled';

    const previewHost = el('div', { className: 'rgi-folder-preview-host' });

    const nameInput = el('input', {
      className: 'rgi-field-input rgi-folder-name-input',
      attrs: {
        type: 'text',
        placeholder: selectedParentId ? 'e.g. Frontend, Research…' : 'e.g. Work, Coding, Personal…',
        maxlength: '60',
        required: true,
      },
    });
    nameInput.value = folder ? folder.name : '';

    const refreshPreview = () => {
      previewHost.textContent = '';
      previewHost.appendChild(
        buildFolderBadge(
          {
            name: nameInput.value || 'Folder',
            icon: selectedIcon,
            color: selectedColor,
            badgeStyle: selectedBadgeStyle,
          },
          selectedParentId ? 1 : 0,
          'lg'
        )
      );
    };
    nameInput.addEventListener('input', refreshPreview);

    const colorPickerEl = buildColorPicker({
      initialColor: selectedColor,
      onChange: (nextColor) => {
        selectedColor = nextColor;
        refreshPreview();
      },
    });

    const iconStudioEl = buildIconStudio({
      initialIcon: selectedIcon,
      initialStyle: selectedBadgeStyle,
      onIconChange: (nextIcon) => {
        selectedIcon = nextIcon;
        refreshPreview();
      },
      onStyleChange: (nextStyle) => {
        selectedBadgeStyle = nextStyle;
        refreshPreview();
      },
    });

    const parentSelect = el('select', { className: 'rgi-field-input rgi-field-select' });
    const rootOpt = el('option', { text: 'Top-level folder' });
    rootOpt.value = '';
    parentSelect.appendChild(rootOpt);

    const subtreeHeight = isEdit ? store.getMaxSubtreeHeight(folder.id) : 0;
    for (const { folder: candidate, depth } of store.getFlattenedTree()) {
      if (isEdit && store.isDescendant(candidate.id, folder.id)) continue;
      if (depth + 1 + subtreeHeight > MAX_DEPTH) continue;
      const prefix = depth === 0 ? '' : '— '.repeat(depth);
      const opt = el('option', { text: `${prefix}${candidate.name}` });
      opt.value = candidate.id;
      parentSelect.appendChild(opt);
    }
    parentSelect.value = selectedParentId || '';

    const instructionsField = buildEditorInstructionsField({
      store,
      folder,
      nameInput,
      getSelectedParentId: () => selectedParentId,
      refreshPreview,
    });

    parentSelect.addEventListener('change', () => {
      selectedParentId = parentSelect.value || null;
      refreshPreview();
      instructionsField.updateHint();
    });

    refreshPreview();

    const errorMsg = el('div', { className: 'rgi-field-error' });

    const submit = async () => {
      const trimmedName = nameInput.value.trim();
      if (!trimmedName) {
        errorMsg.textContent = 'Please enter a folder name.';
        nameInput.focus();
        return;
      }

      const savedFolder = store.upsertFolder(isEdit ? folder : null, {
        name: trimmedName,
        icon: selectedIcon,
        badgeStyle: selectedBadgeStyle,
        color: selectedColor,
        instructions: instructionsField.instructionsArea.value.trim(),
        parentId: parentSelect.value || null,
      });

      await store.save();
      ctrl.closeModal();
      ctrl.syncUI();
      showToast(
        isEdit
          ? `Updated "${savedFolder.name}".`
          : `Created ${savedFolder.parentId ? 'subfolder' : 'folder'} "${savedFolder.name}".`,
        'success'
      );
      if (typeof onSaved === 'function') onSaved(savedFolder);
    };

    const form = el(
      'form',
      {
        className: 'rgi-modal-form rgi-scroll-list',
        events: {
          submit: (e) => {
            e.preventDefault();
            submit();
          },
        },
      },
      [
        el('div', { className: 'rgi-panel rgi-identity-card' }, [
          previewHost,
          el('label', { className: 'rgi-field rgi-field-grow' }, [
            el('span', { className: 'rgi-field-label', text: 'Folder name' }),
            nameInput,
          ]),
        ]),
        el('div', { className: 'rgi-field' }, [
          el('span', { className: 'rgi-field-label', text: 'Color' }),
          colorPickerEl,
        ]),
        el('div', { className: 'rgi-field' }, [
          el('span', { className: 'rgi-field-label', text: 'Icon & badge style' }),
          iconStudioEl,
        ]),
        store.state.folders.length > 0
          ? el('div', { className: 'rgi-field' }, [
              el('div', { className: 'rgi-field-label-row' }, [
                el('span', { className: 'rgi-field-label', text: 'Location & order' }),
                isEdit
                  ? el('div', { className: 'rgi-md-chip-group' }, [
                      el(
                        'button',
                        {
                          className: 'rgi-md-chip-btn',
                          attrs: { type: 'button', title: 'Move folder up in list' },
                          events: {
                            click: async () => {
                              const moved = await ctrl.moveFolderStep(folder.id, -1);
                              if (moved) showToast(`Moved "${folder.name}" up.`, 'info', 1800);
                            },
                          },
                        },
                        [svgIcon(UI_ICONS.arrowUp, 12), el('span', { text: 'Up' })]
                      ),
                      el(
                        'button',
                        {
                          className: 'rgi-md-chip-btn',
                          attrs: { type: 'button', title: 'Move folder down in list' },
                          events: {
                            click: async () => {
                              const moved = await ctrl.moveFolderStep(folder.id, 1);
                              if (moved) showToast(`Moved "${folder.name}" down.`, 'info', 1800);
                            },
                          },
                        },
                        [svgIcon(UI_ICONS.arrowDown, 12), el('span', { text: 'Down' })]
                      ),
                    ])
                  : null,
              ]),
              parentSelect,
            ])
          : null,
        instructionsField.fieldEl,
        errorMsg,
      ]
    );

    const leftActions = [];
    if (isEdit) {
      leftActions.push(
        el(
          'button',
          {
            className: 'rgi-btn rgi-btn-danger-ghost',
            attrs: {
              type: 'button',
              title: trashEnabled
                ? 'Moves only the folder to Trash — chats return safely to Recent'
                : 'Deletes only the folder — chats return safely to Recent',
            },
            events: {
              click: async () => {
                await ctrl.deleteFolder(folder.id);
                ctrl.closeModal();
              },
            },
          },
          [svgIcon(UI_ICONS.trash, 14), el('span', { text: trashEnabled ? 'Move to Trash' : 'Delete' })]
        )
      );
    }

    const modalHeading = isEdit
      ? folder.parentId
        ? 'Edit subfolder'
        : 'Edit folder'
      : initialParentId
        ? 'New subfolder'
        : 'New folder';

    const modalSubtitle = isEdit
      ? 'Customize badge appearance, location, or local prompt instructions.'
      : initialParent
        ? `Nested inside "${initialParent.name}".`
        : 'Organize Gemini conversations with custom badges and local instructions.';

    const { backdrop } = createModalDialog({
      titleId: 'rgi-folder-modal-title',
      dialogClass: 'rgi-modal-folder',
      onClose: () => ctrl.closeModal(),
      children: [
        buildModalHeader({
          titleId: 'rgi-folder-modal-title',
          title: modalHeading,
          subtitle: modalSubtitle,
          icon: isEdit ? UI_ICONS.folder : UI_ICONS.newFolder,
          badgeVariant: 'accent',
          onClose: () => ctrl.closeModal(),
        }),
        form,
        el('div', { className: 'rgi-modal-actions rgi-modal-actions-split' }, [
          el('div', { className: 'rgi-modal-actions-left' }, leftActions),
          el('div', { className: 'rgi-modal-actions-right' }, [
            el('button', {
              className: 'rgi-btn rgi-btn-secondary',
              text: 'Cancel',
              attrs: { type: 'button' },
              events: { click: () => ctrl.closeModal() },
            }),
            el('button', {
              className: 'rgi-btn rgi-btn-primary',
              text: isEdit ? 'Save' : 'Create',
              attrs: { type: 'button' },
              events: { click: submit },
            }),
          ]),
        ]),
      ],
    });

    return {
      backdrop,
      focusInitial: () => {
        nameInput.focus();
        nameInput.select();
      },
    };
  }

  root.folders = Object.assign(root.folders || {}, { buildFolderEditorModal });
})();
