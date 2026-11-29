(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { el, svgIcon } = root.dom;
  const {
    UI: UI_ICONS,
    FOLDER_COLORS,
    BADGE_STYLES,
    QUICK_EMOJIS,
    VECTOR_ICONS,
    sanitizeIconValue,
  } = root.icons;

  // Builds the 16 curated circular color swatches + native custom color wheel inside a Material 3 panel
  function buildColorPicker({ initialColor, onChange }) {
    let selectedColor = initialColor;
    const swatchesWrap = el('div', {
      className: 'rgi-panel rgi-color-panel rgi-color-grid',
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

    const syncSelection = () => {
      let matchedPreset = false;
      for (const entry of swatchBtns) {
        const active = entry.hex.toLowerCase() === selectedColor.toLowerCase();
        if (active) matchedPreset = true;
        entry.btn.classList.toggle('rgi-selected', active);
        entry.btn.setAttribute('aria-checked', String(active));
      }
      customColorInput.value = selectedColor;
      customColorLabel.classList.toggle('rgi-selected', !matchedPreset);
      customColorLabel.style.background = matchedPreset ? '' : selectedColor;
      customColorLabel.style.color = matchedPreset ? '' : '#ffffff';
      onChange(selectedColor);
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
            syncSelection();
          },
        },
      });
      swatchBtns.push({ hex: c.hex, btn });
      swatchesWrap.appendChild(btn);
    }

    customColorInput.addEventListener('input', () => {
      selectedColor = customColorInput.value;
      syncSelection();
    });
    swatchesWrap.appendChild(customColorLabel);
    syncSelection();

    return swatchesWrap;
  }

  // Builds the Icon & Badge Style Studio using shared Material 3 segmented pill controls
  function buildIconStudio({ initialIcon, initialStyle, onIconChange, onStyleChange }) {
    let selectedIcon = initialIcon || '';
    let selectedStyle = initialStyle || 'filled';
    let activeTab = selectedIcon && !selectedIcon.startsWith('svg:') ? 'emoji' : 'icons';

    const panelBody = el('div', { className: 'rgi-icon-panel-body' });
    const stylePillsWrap = el('div', { className: 'rgi-segmented' });
    const stylePillBtns = [];

    const customEmojiInput = el('input', {
      className: 'rgi-field-input rgi-emoji-custom-input',
      attrs: {
        type: 'text',
        placeholder: 'Or type any emoji / letter…',
        maxlength: '4',
      },
    });
    customEmojiInput.value = selectedIcon && !selectedIcon.startsWith('svg:') ? selectedIcon : '';

    const syncStylePills = () => {
      for (const p of stylePillBtns) {
        p.btn.classList.toggle('rgi-active', p.id === selectedStyle);
      }
    };

    for (const st of BADGE_STYLES) {
      const pill = el('button', {
        className: 'rgi-segmented-btn',
        text: st.label,
        attrs: { type: 'button' },
        events: {
          click: () => {
            selectedStyle = st.id;
            syncStylePills();
            onStyleChange(selectedStyle);
          },
        },
      });
      stylePillBtns.push({ id: st.id, btn: pill });
      stylePillsWrap.appendChild(pill);
    }

    const tabIconsBtn = el('button', {
      className: 'rgi-segmented-btn',
      text: 'Icons',
      attrs: { type: 'button' },
      events: {
        click: () => {
          activeTab = 'icons';
          renderPanel();
        },
      },
    });
    const tabEmojiBtn = el('button', {
      className: 'rgi-segmented-btn',
      text: 'Emojis',
      attrs: { type: 'button' },
      events: {
        click: () => {
          activeTab = 'emoji';
          renderPanel();
        },
      },
    });

    const renderPanel = () => {
      tabIconsBtn.classList.toggle('rgi-active', activeTab === 'icons');
      tabEmojiBtn.classList.toggle('rgi-active', activeTab === 'emoji');
      panelBody.textContent = '';

      const grid = el('div', { className: 'rgi-icon-grid' });
      if (activeTab === 'icons') {
        grid.appendChild(
          el('button', {
            className: `rgi-icon-choice rgi-icon-choice-auto${selectedIcon === '' ? ' rgi-selected' : ''}`,
            text: 'Aa',
            attrs: { type: 'button', title: 'Automatic initial', 'aria-label': 'Automatic initial' },
            events: {
              click: () => {
                selectedIcon = '';
                customEmojiInput.value = '';
                renderPanel();
                onIconChange(selectedIcon);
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
                    renderPanel();
                    onIconChange(selectedIcon);
                  },
                },
              },
              [svgIcon(vi.path, 16)]
            )
          );
        }
        panelBody.appendChild(grid);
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
                  renderPanel();
                  onIconChange(selectedIcon);
                },
              },
            })
          );
        }
        panelBody.appendChild(grid);
        panelBody.appendChild(customEmojiInput);
      }
    };

    customEmojiInput.addEventListener('input', () => {
      selectedIcon = sanitizeIconValue(customEmojiInput.value);
      onIconChange(selectedIcon);
    });

    syncStylePills();
    renderPanel();

    return el('div', { className: 'rgi-panel rgi-icon-studio' }, [
      el('div', { className: 'rgi-icon-studio-head' }, [
        el('div', { className: 'rgi-segmented' }, [tabIconsBtn, tabEmojiBtn]),
        stylePillsWrap,
      ]),
      panelBody,
    ]);
  }

  root.folders = Object.assign(root.folders || {}, {
    buildColorPicker,
    buildIconStudio,
  });
})();
