(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, createModalDialog, buildModalHeader } = root.dom;
  const UI_ICONS = root.icons.UI;
  const { normalizeTag } = root.tags;

  function buildTagsModal(ctrl, { convKey, title }) {
    const activeWrap = el('div', { className: 'rgi-tags-chip-list' });
    const presetWrap = el('div', { className: 'rgi-tags-chip-list' });
    const input = el('input', {
      className: 'rgi-field-input',
      attrs: {
        type: 'text',
        placeholder: 'Add custom tag (e.g. urgent, v2)…',
        maxlength: '24',
        autocomplete: 'off',
      },
    });

    const render = () => {
      const current = ctrl.store.getTagsForChat(convKey);
      const known = ctrl.store.getAllKnownTags();

      activeWrap.textContent = '';
      if (current.length === 0) {
        activeWrap.appendChild(
          el('span', { className: 'rgi-tags-empty', text: 'No tags on this chat yet.' })
        );
      } else {
        for (const tag of current) {
          activeWrap.appendChild(
            el(
              'button',
              {
                className: 'rgi-tag-chip rgi-tag-chip-active',
                attrs: { type: 'button', title: `Remove #${tag}` },
                events: {
                  click: async () => {
                    await ctrl.toggleTagOnChat(convKey, tag);
                    render();
                  },
                },
              },
              [el('span', { text: `#${tag}` }), svgIcon(UI_ICONS.close, 11)]
            )
          );
        }
      }

      presetWrap.textContent = '';
      for (const tag of known) {
        const isOn = current.includes(tag);
        presetWrap.appendChild(
          el(
            'button',
            {
              className: `rgi-tag-chip${isOn ? ' rgi-tag-chip-active' : ''}`,
              text: `#${tag}`,
              attrs: { type: 'button', 'aria-pressed': String(isOn) },
              events: {
                click: async () => {
                  await ctrl.toggleTagOnChat(convKey, tag);
                  render();
                },
              },
            }
          )
        );
      }
    };

    const addCustom = async () => {
      const tag = normalizeTag(input.value);
      if (!tag) return;
      const cur = ctrl.store.getTagsForChat(convKey);
      if (!cur.includes(tag)) {
        await ctrl.toggleTagOnChat(convKey, tag);
      }
      input.value = '';
      render();
      input.focus();
    };

    const addBtn = el('button', {
      className: 'rgi-btn rgi-btn-primary',
      text: 'Add',
      attrs: { type: 'button' },
      events: { click: addCustom },
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addCustom();
      }
    });

    render();

    const { backdrop } = createModalDialog({
      titleId: 'rgi-tags-modal-title',
      dialogClass: 'rgi-modal-tags',
      onClose: () => ctrl.closeModal(),
      children: [
        buildModalHeader({
          titleId: 'rgi-tags-modal-title',
          title: 'Chat Tags',
          subtitle: `${title} · Search #tag anytime with Alt+Shift+K`,
          icon: UI_ICONS.spark,
          badgeVariant: 'accent',
          onClose: () => ctrl.closeModal(),
        }),
        el('div', { className: 'rgi-field' }, [
          el('span', { className: 'rgi-field-label', text: 'Active tags' }),
          activeWrap,
        ]),
        el('div', { className: 'rgi-tags-add-row' }, [input, addBtn]),
        el('div', { className: 'rgi-field' }, [
          el('span', { className: 'rgi-field-label', text: 'Quick tags' }),
          presetWrap,
        ]),
      ],
    });

    return {
      backdrop,
      focusInitial: () => input.focus(),
    };
  }

  root.tags = Object.assign(root.tags || {}, { buildTagsModal });
})();
