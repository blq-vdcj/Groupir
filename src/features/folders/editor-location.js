(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, showToast } = root.dom;
  const UI_ICONS = root.icons.UI;
  const { MAX_DEPTH } = root.folders;

  function buildLocationAndOrderField({ ctrl, store, folder, isEdit, initialParentId, onParentChange }) {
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
    parentSelect.value = initialParentId || '';

    parentSelect.addEventListener('change', () => {
      onParentChange(parentSelect.value || null);
    });

    const fieldEl =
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
        : null;

    return { fieldEl, parentSelect };
  }

  root.folders = Object.assign(root.folders || {}, { buildLocationAndOrderField });
})();
