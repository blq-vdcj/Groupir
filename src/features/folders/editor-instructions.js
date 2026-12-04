(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, showToast } = root.dom;
  const UI_ICONS = root.icons.UI;

  function buildEditorInstructionsField({ store, folder, nameInput, getSelectedParentId, refreshPreview }) {
    const instHint = el('span', { className: 'rgi-field-hint' });

    const updateHint = () => {
      const parentId = getSelectedParentId();
      if (parentId) {
        const inherited = store.getEffectiveInstructions(parentId);
        if (inherited.sourceFolder) {
          instHint.textContent = `Stored locally. Leave blank to inherit instructions from "${inherited.sourceFolder.name}".`;
          return;
        }
      }
      instHint.textContent =
        'Stored locally. Pre-fills your prompt when clicking + on this folder (subfolders inherit automatically).';
    };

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
      const parentId = getSelectedParentId();
      const parentPath = parentId ? store.getFolderPathLabel(parentId) : '';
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
      if (file.size > 256 * 1024) {
        showToast('Markdown file exceeds the 256 KB safety limit.', 'error');
        return;
      }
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
    updateHint();

    const fieldEl = el('div', { className: 'rgi-field' }, [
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
    ]);

    return { fieldEl, instructionsArea, updateHint };
  }

  root.folders = Object.assign(root.folders || {}, { buildEditorInstructionsField });
})();
