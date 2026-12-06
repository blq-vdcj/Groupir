(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, createModalDialog } = root.dom;
  const UI_ICONS = root.icons.UI;
  const { buildPaletteItems, filterPaletteItems } = root.palette;

  const KIND_LABELS = {
    action: 'Action',
    folder: 'Folder',
    chat: 'Chat',
  };

  function buildItemIcon(item) {
    if (item.kind === 'folder' && item.folder && root.folders?.buildFolderBadge) {
      return root.folders.buildFolderBadge(item.folder, 0, 'sm');
    }
    const path =
      item.kind === 'chat'
        ? UI_ICONS.chat
        : item.id === 'act-github-refresh' || item.id === 'act-github-full'
          ? UI_ICONS.refresh
          : item.id === 'act-trash'
            ? UI_ICONS.trash
            : UI_ICONS.spark;
    return el('span', { className: 'rgi-palette-item-icon' }, [svgIcon(path, 15)]);
  }

  function buildPaletteModal(ctrl) {
    const allItems = buildPaletteItems();
    let filtered = filterPaletteItems(allItems, '');
    let activeIdx = 0;

    const searchInput = el('input', {
      className: 'rgi-palette-input',
      attrs: {
        type: 'text',
        placeholder: 'Search folders, filed chats, or actions…',
        autocomplete: 'off',
        spellcheck: 'false',
        'aria-label': 'Quick Search & Command Palette',
      },
    });

    const listEl = el('div', {
      className: 'rgi-palette-list rgi-scroll-list',
      attrs: { role: 'listbox', 'aria-label': 'Search results' },
    });

    const executeActive = () => {
      const target = filtered[activeIdx];
      if (!target) return;
      ctrl.close();
      try {
        target.run?.();
      } catch {
        // Ignore action error
      }
    };

    const renderList = () => {
      listEl.textContent = '';
      if (filtered.length === 0) {
        listEl.appendChild(
          el('div', {
            className: 'rgi-palette-empty',
            text: 'No matching folders, chats, or actions.',
          })
        );
        return;
      }

      if (activeIdx >= filtered.length) activeIdx = 0;
      if (activeIdx < 0) activeIdx = filtered.length - 1;

      filtered.forEach((item, idx) => {
        const isActive = idx === activeIdx;
        const row = el(
          'button',
          {
            className: `rgi-palette-row${isActive ? ' rgi-active' : ''}`,
            attrs: { type: 'button', role: 'option', 'aria-selected': String(isActive) },
            events: {
              mouseenter: () => {
                if (activeIdx === idx) return;
                activeIdx = idx;
                Array.from(listEl.children).forEach((child, i) => {
                  child.classList.toggle('rgi-active', i === activeIdx);
                  child.setAttribute('aria-selected', String(i === activeIdx));
                });
              },
              click: () => {
                activeIdx = idx;
                executeActive();
              },
            },
          },
          [
            buildItemIcon(item),
            el('span', { className: 'rgi-palette-copy' }, [
              el('span', { className: 'rgi-palette-title', text: item.title }),
              item.subtitle
                ? el('span', { className: 'rgi-palette-sub', text: item.subtitle })
                : null,
            ]),
            item.shortcut
              ? el('kbd', { className: 'rgi-palette-kbd', text: item.shortcut })
              : el('span', {
                  className: `rgi-palette-kind rgi-palette-kind-${item.kind}`,
                  text: KIND_LABELS[item.kind] || item.kind,
                }),
          ]
        );
        listEl.appendChild(row);
      });

      const activeRow = listEl.children[activeIdx];
      if (activeRow) activeRow.scrollIntoView({ block: 'nearest' });
    };

    searchInput.addEventListener('input', () => {
      filtered = filterPaletteItems(allItems, searchInput.value);
      activeIdx = 0;
      renderList();
    });

    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (filtered.length) {
          activeIdx = (activeIdx + 1) % filtered.length;
          renderList();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (filtered.length) {
          activeIdx = (activeIdx - 1 + filtered.length) % filtered.length;
          renderList();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executeActive();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        ctrl.close();
      }
    });

    renderList();

    const { backdrop } = createModalDialog({
      titleId: 'rgi-palette-title',
      dialogClass: 'rgi-modal-palette',
      onClose: () => ctrl.close(),
      children: [
        el('div', { className: 'rgi-palette-search-bar' }, [
          svgIcon(UI_ICONS.spark, 16),
          searchInput,
          el('kbd', { className: 'rgi-palette-kbd', text: 'Esc' }),
        ]),
        listEl,
        el('div', { className: 'rgi-palette-footer' }, [
          el('span', { text: `${filtered.length} result${filtered.length === 1 ? '' : 's'} · ↑↓ navigate · Enter open` }),
          el('span', { text: 'Alt+Shift+K' }),
        ]),
      ],
    });

    return {
      backdrop,
      focusInitial: () => searchInput.focus(),
    };
  }

  root.palette = Object.assign(root.palette || {}, { buildPaletteModal });
})();
