(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, normalizeText, createModalDialog, buildModalHeader } = root.dom;
  const UI_ICONS = root.icons.UI;

  function buildPromptsModal(ctrl) {
    let editingId = null;
    let query = '';

    const searchInput = el('input', {
      className: 'rgi-field-input',
      attrs: {
        type: 'text',
        placeholder: 'Filter prompt snippets…',
        autocomplete: 'off',
        'aria-label': 'Filter prompt snippets',
      },
    });

    const listEl = el('div', { className: 'rgi-prompts-list rgi-scroll-list' });

    const titleInput = el('input', {
      className: 'rgi-field-input',
      attrs: { type: 'text', placeholder: 'Snippet title (e.g. Security Audit)', maxlength: '80' },
    });
    const catInput = el('input', {
      className: 'rgi-field-input rgi-prompts-cat-input',
      attrs: { type: 'text', placeholder: 'Category', maxlength: '24' },
    });
    const bodyArea = el('textarea', {
      className: 'rgi-field-textarea rgi-prompts-body',
      attrs: { rows: '4', placeholder: 'Prompt text to insert into Gemini…', maxlength: '4000' },
    });
    const saveBtn = el('button', {
      className: 'rgi-btn rgi-btn-primary',
      text: 'Save snippet',
      attrs: { type: 'button' },
    });
    const cancelEditBtn = el('button', {
      className: 'rgi-btn rgi-btn-secondary',
      text: 'Cancel',
      attrs: { type: 'button' },
    });
    const formPanel = el('div', { className: 'rgi-panel rgi-prompts-form', attrs: { hidden: true } }, [
      el('div', { className: 'rgi-prompts-form-row' }, [titleInput, catInput]),
      bodyArea,
      el('div', { className: 'rgi-modal-actions' }, [cancelEditBtn, saveBtn]),
    ]);

    const openForm = (existing = null) => {
      editingId = existing?.id || null;
      titleInput.value = existing?.title || '';
      catInput.value = existing?.category || 'General';
      bodyArea.value = existing?.body || '';
      saveBtn.textContent = existing ? 'Update snippet' : 'Save snippet';
      formPanel.hidden = false;
      titleInput.focus();
    };

    const closeForm = () => {
      editingId = null;
      formPanel.hidden = true;
    };

    const renderList = () => {
      listEl.textContent = '';
      const q = normalizeText(query);
      const items = ctrl.store.getAll().filter((p) => {
        if (!q) return true;
        return normalizeText(`${p.title} ${p.category} ${p.body}`).includes(q);
      });

      if (items.length === 0) {
        listEl.appendChild(
          el('div', { className: 'rgi-prompts-empty', text: 'No prompt snippets match your filter.' })
        );
        return;
      }

      for (const item of items) {
        listEl.appendChild(
          el('div', { className: 'rgi-prompt-card' }, [
            el('div', { className: 'rgi-prompt-card-main' }, [
              el('div', { className: 'rgi-prompt-card-top' }, [
                el('span', { className: 'rgi-prompt-card-title', text: item.title }),
                el('span', { className: 'rgi-pill-muted', text: item.category }),
              ]),
              el('p', { className: 'rgi-prompt-card-preview', text: item.body }),
            ]),
            el('div', { className: 'rgi-prompt-card-actions' }, [
              el(
                'button',
                {
                  className: 'rgi-btn rgi-btn-primary rgi-prompt-insert-btn',
                  text: 'Insert',
                  attrs: { type: 'button', title: 'Insert into Gemini prompt box' },
                  events: { click: () => ctrl.insertPrompt(item.id) },
                }
              ),
              el(
                'button',
                {
                  className: 'rgi-icon-btn rgi-icon-btn-sm',
                  attrs: { type: 'button', title: 'Edit snippet', 'aria-label': 'Edit snippet' },
                  events: { click: () => openForm(item) },
                },
                [svgIcon(UI_ICONS.edit, 14)]
              ),
              el(
                'button',
                {
                  className: 'rgi-icon-btn rgi-icon-btn-sm',
                  attrs: { type: 'button', title: 'Delete snippet', 'aria-label': 'Delete snippet' },
                  events: {
                    click: async () => {
                      await ctrl.deletePrompt(item.id);
                      renderList();
                    },
                  },
                },
                [svgIcon(UI_ICONS.trash, 14)]
              ),
            ]),
          ])
        );
      }
    };

    searchInput.addEventListener('input', () => {
      query = searchInput.value;
      renderList();
    });

    cancelEditBtn.addEventListener('click', closeForm);
    saveBtn.addEventListener('click', async () => {
      const ok = await ctrl.savePrompt({
        id: editingId || '',
        title: titleInput.value,
        category: catInput.value,
        body: bodyArea.value,
      });
      if (ok) {
        closeForm();
        renderList();
      }
    });

    const newBtn = el(
      'button',
      {
        className: 'rgi-btn rgi-btn-secondary',
        attrs: { type: 'button' },
        events: { click: () => openForm(null) },
      },
      [svgIcon(UI_ICONS.plus, 15), el('span', { text: 'New snippet' })]
    );

    renderList();

    const { backdrop } = createModalDialog({
      titleId: 'rgi-prompts-modal-title',
      dialogClass: 'rgi-modal-prompts',
      onClose: () => ctrl.closeModal(),
      children: [
        buildModalHeader({
          titleId: 'rgi-prompts-modal-title',
          title: 'Prompt Library',
          subtitle: `Reusable snippets · Alt+Shift+P · synced via ${root.i18n?.getBrowserBrand?.().syncName || 'Browser Sync'}`,
          icon: UI_ICONS.note,
          badgeVariant: 'accent',
          onClose: () => ctrl.closeModal(),
        }),
        el('div', { className: 'rgi-prompts-toolbar' }, [searchInput, newBtn]),
        formPanel,
        listEl,
      ],
    });

    return {
      backdrop,
      focusInitial: () => searchInput.focus(),
    };
  }

  root.prompts = Object.assign(root.prompts || {}, { buildPromptsModal });
})();
