(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, showToast, createModalDialog, buildModalHeader } = root.dom;
  const { UI: UI_ICONS, FOLDER_COLORS } = root.icons;
  const { MAX_DEPTH, buildFolderBadge, buildColorPicker, buildIconStudio } = root.folders;

  // Builds the Create / Edit Folder modal dialog using shared Material 3 modal primitives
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

    // Parent folder selector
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

    const instHint = el('span', { className: 'rgi-field-hint' });
    const updateInstHint = () => {
      if (selectedParentId) {
        const inherited = store.getEffectiveInstructions(selectedParentId);
        if (inherited.sourceFolder) {
          instHint.textContent = `Stored locally. Leave blank to inherit instructions from "${inherited.sourceFolder.name}".`;
          return;
        }
      }
      instHint.textContent =
        'Stored locally. Pre-fills your prompt when clicking + on this folder (subfolders inherit automatically).';
    };

    parentSelect.addEventListener('change', () => {
      selectedParentId = parentSelect.value || null;
      refreshPreview();
      updateInstHint();
    });

    const instructionsArea = el('textarea', {
      className: 'rgi-field-textarea',
      attrs: {
        rows: '3',
        maxlength: '4000',
        placeholder: 'Optional: context or prompt instructions to pre-fill when starting a new chat…',
      },
    });
    instructionsArea.value = folder ? folder.instructions || '' : '';

    const handoffApi = root.handoff;
    const mdFileInput = el('input', {
      attrs: {
        type: 'file',
        accept: '.md,.markdown,.txt,text/markdown,text/plain',
        hidden: true,
        'aria-label': 'Import Antigravity Rule or Skill Markdown file',
      },
    });

    const getExportMeta = () => {
      const folderName = nameInput.value.trim() || (folder ? folder.name : 'Folder');
      const parentPath = selectedParentId ? store.getFolderPathLabel(selectedParentId) : '';
      return {
        folderName,
        folderPath: parentPath ? `${parentPath} / ${folderName}` : folderName,
        instructions: instructionsArea.value.trim(),
      };
    };

    const exportRuleBtn = el(
      'button',
      {
        className: 'rgi-md-chip-btn',
        attrs: { type: 'button', title: 'Export instructions as an Antigravity Rule (.md)' },
        events: {
          click: () => {
            if (!handoffApi) return;
            const meta = getExportMeta();
            if (!meta.instructions) return;
            const filename = `${handoffApi.slugify(meta.folderName, 'groupir-rule')}.md`;
            handoffApi.downloadTextFile(filename, handoffApi.buildRuleMarkdown(meta));
            showToast(`Exported Antigravity Rule (${filename}).`, 'success');
          },
        },
      },
      [svgIcon(UI_ICONS.download, 12), el('span', { text: 'Rule .md' })]
    );

    const exportSkillBtn = el(
      'button',
      {
        className: 'rgi-md-chip-btn',
        attrs: { type: 'button', title: 'Export instructions as an Antigravity Skill (SKILL.md)' },
        events: {
          click: () => {
            if (!handoffApi) return;
            const meta = getExportMeta();
            if (!meta.instructions) return;
            handoffApi.downloadTextFile('SKILL.md', handoffApi.buildSkillMarkdown(meta));
            showToast('Exported Antigravity Skill (SKILL.md).', 'success');
          },
        },
      },
      [svgIcon(UI_ICONS.download, 12), el('span', { text: 'Skill .md' })]
    );

    const importMdBtn = el(
      'button',
      {
        className: 'rgi-md-chip-btn',
        attrs: { type: 'button', title: 'Import an Antigravity Rule or SKILL.md into instructions' },
        events: { click: () => mdFileInput.click() },
      },
      [svgIcon(UI_ICONS.upload, 12), el('span', { text: 'Import .md' })]
    );

    const syncMdExportState = () => {
      const hasText = Boolean(instructionsArea.value.trim());
      exportRuleBtn.disabled = !hasText;
      exportSkillBtn.disabled = !hasText;
    };

    mdFileInput.addEventListener('change', async () => {
      const file = mdFileInput.files && mdFileInput.files[0];
      mdFileInput.value = '';
      if (!file || !handoffApi) return;
      try {
        const text = await file.text();
        const parsed = handoffApi.parseMarkdownInstructionFile(text);
        if (!parsed.ok) {
          showToast(parsed.error, 'error');
          return;
        }
        instructionsArea.value = parsed.body;
        if (!nameInput.value.trim() && parsed.name) {
          nameInput.value = parsed.name.slice(0, 60);
          refreshPreview();
        }
        syncMdExportState();
        showToast(
          parsed.truncated
            ? 'Imported Markdown instructions (trimmed to 4,000 chars).'
            : `Imported instructions from "${file.name}".`,
          'success'
        );
      } catch {
        showToast('Could not read the selected Markdown file.', 'error');
      }
    });

    instructionsArea.addEventListener('input', syncMdExportState);
    syncMdExportState();

    refreshPreview();
    updateInstHint();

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
        instructions: instructionsArea.value.trim(),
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
          ? el('label', { className: 'rgi-field' }, [
              el('span', { className: 'rgi-field-label', text: 'Location' }),
              parentSelect,
            ])
          : null,
        el('div', { className: 'rgi-field' }, [
          el('div', { className: 'rgi-field-label-row' }, [
            el('span', { className: 'rgi-field-label', text: 'Local default instructions (optional)' }),
            handoffApi
              ? el('div', { className: 'rgi-md-chip-group' }, [
                  importMdBtn,
                  exportRuleBtn,
                  exportSkillBtn,
                  mdFileInput,
                ])
              : null,
          ]),
          instructionsArea,
          instHint,
        ]),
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
