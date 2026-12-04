(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, showToast, createModalDialog, buildModalHeader } = root.dom;
  const UI_ICONS = root.icons.UI;
  const {
    slugify,
    estimateTokens,
    formatByteSize,
    buildHandoffMarkdown,
    buildPatchMarkdown,
    buildPatchFilename,
    downloadTextFile,
    copyToClipboard,
    buildHandoffModeRow,
    buildHandoffScopeControls,
  } = root.handoff;

  function buildHandoffModal(ctrl, { title, url, folderPath, folderInstructions, turns, githubLink = null }) {
    let includeInstructions = Boolean(folderInstructions && folderInstructions.trim());
    let exportMode = githubLink ? 'patch' : 'brief';

    const selectedIndices = new Set();
    let defaultIdx = turns.length - 1;
    for (let i = turns.length - 1; i >= 0; i -= 1) {
      if (turns[i].role === 'model') {
        defaultIdx = turns[i].index;
        break;
      }
    }
    if (defaultIdx >= 0) selectedIndices.add(defaultIdx);

    const statsPill = el('span', { className: 'rgi-pill-muted rgi-handoff-stats' });

    const previewArea = el('textarea', {
      className: 'rgi-field-textarea rgi-handoff-preview rgi-scroll-list',
      attrs: {
        rows: '9',
        spellcheck: 'false',
        'aria-label': 'Handoff Markdown preview',
      },
    });

    const updateStats = () => {
      const val = previewArea.value;
      statsPill.textContent = `~${estimateTokens(val)} tokens · ${formatByteSize(val)}`;
    };

    let currentScope = 'final';
    const rebuildPreview = () => {
      const payload = {
        title,
        url,
        folderPath,
        folderInstructions,
        turns,
        scope: currentScope,
        selectedIndices,
        includeInstructions,
        githubLink,
      };
      previewArea.value =
        exportMode === 'patch' ? buildPatchMarkdown(payload) : buildHandoffMarkdown(payload);
      updateStats();
    };

    const scopeControls = buildHandoffScopeControls({
      turns,
      initialScope: currentScope,
      selectedIndices,
      onChange: (nextScope) => {
        currentScope = nextScope;
        rebuildPreview();
      },
    });

    previewArea.addEventListener('input', updateStats);

    let instToggleRow = null;
    if (folderInstructions && folderInstructions.trim()) {
      const checkBtn = el(
        'button',
        {
          className: `rgi-checkbox rgi-checkbox-sm${includeInstructions ? ' rgi-checked' : ''}`,
          attrs: { type: 'button', role: 'checkbox', 'aria-checked': String(includeInstructions) },
        },
        [svgIcon(UI_ICONS.check, 12)]
      );
      const toggleInst = () => {
        includeInstructions = !includeInstructions;
        checkBtn.classList.toggle('rgi-checked', includeInstructions);
        checkBtn.setAttribute('aria-checked', String(includeInstructions));
        rebuildPreview();
      };
      instToggleRow = el(
        'div',
        {
          className: 'rgi-handoff-inst-toggle',
          attrs: { role: 'button', tabindex: '0' },
          events: {
            click: toggleInst,
            keydown: (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleInst();
              }
            },
          },
        },
        [
          checkBtn,
          el('span', {
            text: folderPath
              ? `Include folder instructions (${folderPath})`
              : 'Include folder instructions',
          }),
        ]
      );
    }

    const consolidateLabel = el('span', { text: 'Consolidate in Gemini' });
    const consolidateBtn = el(
      'button',
      {
        className: 'rgi-btn rgi-btn-secondary',
        attrs: { type: 'button' },
        events: {
          click: () => {
            if (exportMode === 'patch') {
              ctrl.insertPatchPrompt();
            } else {
              ctrl.insertConsolidatePrompt();
            }
          },
        },
      },
      [svgIcon(UI_ICONS.spark, 14), consolidateLabel]
    );

    const downloadLabel = el('span', { text: 'Download .md' });
    const downloadBtn = el(
      'button',
      {
        className: 'rgi-btn rgi-btn-secondary',
        attrs: { type: 'button', title: 'Download as Markdown (.md) file' },
        events: {
          click: () => {
            const filename =
              exportMode === 'patch'
                ? buildPatchFilename({ title, githubLink })
                : `handoff-${slugify(title, 'gemini-chat')}.md`;
            downloadTextFile(filename, previewArea.value);
            showToast(`Downloaded ${filename}.`, 'success');
          },
        },
      },
      [svgIcon(UI_ICONS.download, 15), downloadLabel]
    );

    const copyLabel = el('span', { text: 'Copy brief' });
    const copyBtn = el(
      'button',
      {
        className: 'rgi-btn rgi-btn-primary',
        attrs: { type: 'button' },
        events: {
          click: async () => {
            const ok = await copyToClipboard(previewArea.value);
            if (ok) {
              ctrl.closeModal();
              showToast(
                exportMode === 'patch'
                  ? 'Copied Antigravity code patch to clipboard.'
                  : 'Copied Antigravity handoff brief to clipboard.',
                'success'
              );
            } else {
              showToast('Clipboard blocked — use Download .md or copy from preview.', 'error');
            }
          },
        },
      },
      [svgIcon(UI_ICONS.copy, 15), copyLabel]
    );

    const previewLabel = el('span', { className: 'rgi-field-label' });
    const modeControls = buildHandoffModeRow({
      initialMode: exportMode,
      githubLink,
      onModeChange: (nextMode) => {
        exportMode = nextMode;
        const isPatch = exportMode === 'patch';
        consolidateLabel.textContent = isPatch ? 'Prepare Patch in Gemini' : 'Consolidate in Gemini';
        consolidateBtn.title = isPatch
          ? 'Pre-fill Gemini prompt to output a structured Antigravity Patch (summary, files, diffs)'
          : 'Pre-fill Gemini prompt to synthesize only final decisions before exporting';
        downloadLabel.textContent = isPatch ? 'Download patch .md' : 'Download .md';
        copyLabel.textContent = isPatch ? 'Copy patch' : 'Copy brief';
        previewLabel.textContent = isPatch
          ? 'Antigravity Patch Markdown (includes repo & base SHA frontmatter)'
          : 'Markdown brief (editable before export)';
        rebuildPreview();
      },
    });

    scopeControls.sync();
    modeControls.sync();

    const subtitle = folderPath
      ? `${title} · ${folderPath}`
      : `${title} · ${turns.length} message${turns.length === 1 ? '' : 's'}`;

    const { backdrop } = createModalDialog({
      titleId: 'rgi-handoff-modal-title',
      dialogClass: 'rgi-modal-handoff',
      onClose: () => ctrl.closeModal(),
      children: [
        buildModalHeader({
          titleId: 'rgi-handoff-modal-title',
          title: 'Send to Antigravity',
          subtitle,
          icon: UI_ICONS.spark,
          badgeVariant: 'accent',
          onClose: () => ctrl.closeModal(),
        }),
        modeControls.modeRow,
        el('div', { className: 'rgi-handoff-controls' }, [scopeControls.scopeBar, statsPill]),
        scopeControls.turnsPanel,
        instToggleRow,
        el('div', { className: 'rgi-field rgi-handoff-preview-field' }, [
          previewLabel,
          previewArea,
        ]),
        el('div', { className: 'rgi-modal-actions rgi-modal-actions-split' }, [
          el('div', { className: 'rgi-modal-actions-left' }, [consolidateBtn]),
          el('div', { className: 'rgi-modal-actions-right' }, [downloadBtn, copyBtn]),
        ]),
      ],
    });

    return {
      backdrop,
      focusInitial: () => copyBtn.focus(),
    };
  }

  root.handoff = Object.assign(root.handoff || {}, { buildHandoffModal });
})();
