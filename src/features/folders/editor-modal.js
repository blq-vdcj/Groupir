(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { el, svgIcon, showToast } = root.dom;
  const {
    UI: UI_ICONS,
    FOLDER_COLORS,
    BADGE_STYLES,
    QUICK_EMOJIS,
    VECTOR_ICONS,
  } = root.icons;
  const { MAX_DEPTH, sanitizeIconValue, buildFolderBadge } = root.folders;

  // Builds the Create / Edit Folder modal (16+ custom colors, Vector/Emoji/Style studio, parent & instructions)
  function buildFolderEditorModal(ctrl, { folder = null, defaultParentId = null, onSaved = null } = {}) {
    const store = ctrl.store;
    const isEdit = Boolean(folder);
    const initialParentId = isEdit ? folder.parentId || null : defaultParentId || null;
    const initialParent = store.getFolderById(initialParentId);

    let selectedColor = folder
      ? folder.color
      : initialParent
        ? initialParent.color
        : FOLDER_COLORS[0].hex;
    let selectedParentId = initialParentId;
    let selectedIcon = folder ? folder.icon || '' : '';
    let selectedBadgeStyle = folder ? folder.badgeStyle || 'filled' : 'filled';
    let activeIconTab = selectedIcon && !selectedIcon.startsWith('svg:') ? 'emoji' : 'icons';

    const previewHost = el('div', { className: 'rgi-ws-preview-host' });

    const nameInput = el('input', {
      className: 'rgi-field-input',
      attrs: {
        type: 'text',
        placeholder: selectedParentId ? 'e.g. Frontend, Research…' : 'e.g. Work, Coding, Personal…',
        maxlength: '60',
        required: true,
      },
    });
    nameInput.value = folder ? folder.name : '';

    const customEmojiInput = el('input', {
      className: 'rgi-field-input rgi-emoji-custom-input',
      attrs: {
        type: 'text',
        placeholder: 'Or type any emoji / letter…',
        maxlength: '4',
      },
    });
    customEmojiInput.value = selectedIcon && !selectedIcon.startsWith('svg:') ? selectedIcon : '';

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

    // ---- Color Picker (16 curated swatches + native custom color input) ----
    const swatchesWrap = el('div', {
      className: 'rgi-color-grid',
      attrs: { role: 'radiogroup', 'aria-label': 'Folder color' },
    });
    const swatchBtns = [];

    const customColorInput = el('input', {
      className: 'rgi-color-native-input',
      attrs: {
        type: 'color',
        value: selectedColor,
        title: 'Pick any custom color',
        'aria-label': 'Custom color',
      },
    });
    customColorInput.value = selectedColor;

    const customColorLabel = el(
      'label',
      { className: 'rgi-color-swatch rgi-color-custom-btn', attrs: { title: 'Custom color…' } },
      [svgIcon(UI_ICONS.pipette, 13), customColorInput]
    );

    const syncColorSelection = () => {
      let matchedPreset = false;
      for (const entry of swatchBtns) {
        const active = entry.hex.toLowerCase() === selectedColor.toLowerCase();
        if (active) matchedPreset = true;
        entry.btn.classList.toggle('rgi-selected', active);
        entry.btn.setAttribute('aria-checked', String(active));
      }
      customColorInput.value = selectedColor;
      customColorLabel.classList.toggle('rgi-selected', !matchedPreset);
      customColorLabel.style.backgroundColor = matchedPreset ? '' : selectedColor;
      customColorLabel.style.color = matchedPreset ? '' : '#ffffff';
      refreshPreview();
    };

    for (const c of FOLDER_COLORS) {
      const btn = el('button', {
        className: 'rgi-color-swatch',
        attrs: {
          type: 'button',
          role: 'radio',
          'aria-checked': 'false',
          'aria-label': c.name,
          title: c.name,
        },
        style: { backgroundColor: c.hex },
        events: {
          click: () => {
            selectedColor = c.hex;
            syncColorSelection();
          },
        },
      });
      swatchBtns.push({ hex: c.hex, btn });
      swatchesWrap.appendChild(btn);
    }

    customColorInput.addEventListener('input', () => {
      selectedColor = customColorInput.value;
      syncColorSelection();
    });
    swatchesWrap.appendChild(customColorLabel);

    // ---- Icon & Badge Style Studio ----
    const iconPanelBody = el('div', { className: 'rgi-icon-panel-body' });
    const stylePillsWrap = el('div', { className: 'rgi-style-pills' });
    const stylePillBtns = [];

    const syncStylePills = () => {
      for (const p of stylePillBtns) {
        p.btn.classList.toggle('rgi-active', p.id === selectedBadgeStyle);
      }
    };

    for (const st of BADGE_STYLES) {
      const pill = el('button', {
        className: 'rgi-style-pill',
        text: st.label,
        attrs: { type: 'button' },
        events: {
          click: () => {
            selectedBadgeStyle = st.id;
            syncStylePills();
            refreshPreview();
          },
        },
      });
      stylePillBtns.push({ id: st.id, btn: pill });
      stylePillsWrap.appendChild(pill);
    }

    const tabIconsBtn = el('button', {
      className: 'rgi-icon-tab',
      text: 'Icons',
      attrs: { type: 'button' },
      events: {
        click: () => {
          activeIconTab = 'icons';
          renderIconPanel();
        },
      },
    });
    const tabEmojiBtn = el('button', {
      className: 'rgi-icon-tab',
      text: 'Emojis',
      attrs: { type: 'button' },
      events: {
        click: () => {
          activeIconTab = 'emoji';
          renderIconPanel();
        },
      },
    });

    const iconHeaderRow = el('div', { className: 'rgi-icon-studio-head' }, [
      el('div', { className: 'rgi-icon-tabs' }, [tabIconsBtn, tabEmojiBtn]),
      stylePillsWrap,
    ]);

    const renderIconPanel = () => {
      tabIconsBtn.classList.toggle('rgi-active', activeIconTab === 'icons');
      tabEmojiBtn.classList.toggle('rgi-active', activeIconTab === 'emoji');
      iconPanelBody.textContent = '';

      const grid = el('div', { className: 'rgi-icon-grid' });
      if (activeIconTab === 'icons') {
        grid.appendChild(
          el('button', {
            className: `rgi-icon-choice rgi-icon-choice-auto${selectedIcon === '' ? ' rgi-selected' : ''}`,
            text: 'Aa',
            attrs: { type: 'button', title: 'Automatic initial', 'aria-label': 'Automatic initial' },
            events: {
              click: () => {
                selectedIcon = '';
                customEmojiInput.value = '';
                renderIconPanel();
                refreshPreview();
              },
            },
          })
        );

        for (const vi of VECTOR_ICONS) {
          const val = `svg:${vi.id}`;
          grid.appendChild(
            el(
              'button',
              {
                className: `rgi-icon-choice${selectedIcon === val ? ' rgi-selected' : ''}`,
                attrs: { type: 'button', title: vi.label, 'aria-label': vi.label },
                events: {
                  click: () => {
                    selectedIcon = val;
                    customEmojiInput.value = '';
                    renderIconPanel();
                    refreshPreview();
                  },
                },
              },
              [svgIcon(vi.path, 15)]
            )
          );
        }
        iconPanelBody.appendChild(grid);
      } else {
        for (const emo of QUICK_EMOJIS) {
          grid.appendChild(
            el('button', {
              className: `rgi-icon-choice rgi-emoji-choice${selectedIcon === emo ? ' rgi-selected' : ''}`,
              text: emo,
              attrs: { type: 'button', title: emo },
              events: {
                click: () => {
                  selectedIcon = emo;
                  customEmojiInput.value = emo;
                  renderIconPanel();
                  refreshPreview();
                },
              },
            })
          );
        }
        iconPanelBody.appendChild(grid);
        iconPanelBody.appendChild(customEmojiInput);
      }
    };

    customEmojiInput.addEventListener('input', () => {
      selectedIcon = sanitizeIconValue(customEmojiInput.value);
      refreshPreview();
    });

    // ---- Parent Folder Selector ----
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

    syncStylePills();
    syncColorSelection();
    renderIconPanel();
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
        className: 'rgi-modal-form',
        events: {
          submit: (e) => {
            e.preventDefault();
            submit();
          },
        },
      },
      [
        el('div', { className: 'rgi-identity-row' }, [
          previewHost,
          el('label', { className: 'rgi-field rgi-field-grow' }, [
            el('span', { className: 'rgi-field-label', text: 'Folder name' }),
            nameInput,
          ]),
        ]),
        el('div', { className: 'rgi-field' }, [
          el('span', { className: 'rgi-field-label', text: 'Color' }),
          swatchesWrap,
        ]),
        el('div', { className: 'rgi-field' }, [
          el('span', { className: 'rgi-field-label', text: 'Icon & badge style' }),
          el('div', { className: 'rgi-icon-studio' }, [iconHeaderRow, iconPanelBody]),
        ]),
        store.state.folders.length > 0
          ? el('label', { className: 'rgi-field' }, [
              el('span', { className: 'rgi-field-label', text: 'Location' }),
              parentSelect,
            ])
          : null,
        el('label', { className: 'rgi-field' }, [
          el('span', { className: 'rgi-field-label', text: 'Local default instructions (optional)' }),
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
              title: 'Deletes only the folder — chats return safely to Recent',
            },
            events: {
              click: async () => {
                await ctrl.deleteFolder(folder.id);
                ctrl.closeModal();
              },
            },
          },
          [svgIcon(UI_ICONS.trash, 14), el('span', { text: 'Delete' })]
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

    const dialog = el(
      'div',
      {
        className: 'rgi-modal rgi-modal-folder',
        attrs: {
          role: 'dialog',
          'aria-modal': 'true',
          'aria-labelledby': 'rgi-folder-modal-title',
        },
        dataset: { rgiOwned: 'true' },
        events: { click: (e) => e.stopPropagation() },
      },
      [
        el('h2', { id: 'rgi-folder-modal-title', className: 'rgi-modal-title', text: modalHeading }),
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
      focusInitial: () => {
        nameInput.focus();
        nameInput.select();
      },
    };
  }

  root.folders = Object.assign(root.folders || {}, { buildFolderEditorModal });
})();
