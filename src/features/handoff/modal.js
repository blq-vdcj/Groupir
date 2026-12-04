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
    downloadTextFile,
    buildHandoffScopeControls,
  } = root.handoff;

  async function copyToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fallback below
      }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }

  function buildHandoffModal(ctrl, { title, url, folderPath, folderInstructions, turns }) {
    let includeInstructions = Boolean(folderInstructions && folderInstructions.trim());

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
      previewArea.value = buildHandoffMarkdown({
        title,
        url,
        folderPath,
        folderInstructions,
        turns,
        scope: currentScope,
        selectedIndices,
        includeInstructions,
      });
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

    const consolidateBtn = el(
      'button',
      {
        className: 'rgi-btn rgi-btn-secondary',
        attrs: {
          type: 'button',
          title: 'Pre-fill Gemini prompt to synthesize only final decisions before exporting',
        },
        events: { click: () => ctrl.insertConsolidatePrompt() },
      },
      [svgIcon(UI_ICONS.spark, 14), el('span', { text: 'Consolidate in Gemini' })]
    );

    const downloadBtn = el(
      'button',
      {
        className: 'rgi-btn rgi-btn-secondary',
        attrs: { type: 'button', title: 'Download as Markdown (.md) file' },
        events: {
          click: () => {
            const filename = `handoff-${slugify(title, 'gemini-chat')}.md`;
            downloadTextFile(filename, previewArea.value);
            showToast(`Downloaded ${filename}.`, 'success');
          },
        },
      },
      [svgIcon(UI_ICONS.download, 15), el('span', { text: 'Download .md' })]
    );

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
              showToast('Copied Antigravity handoff brief to clipboard.', 'success');
            } else {
              showToast('Clipboard blocked — use Download .md or copy from preview.', 'error');
            }
          },
        },
      },
      [svgIcon(UI_ICONS.copy, 15), el('span', { text: 'Copy brief' })]
    );

    scopeControls.sync();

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
        el('div', { className: 'rgi-handoff-controls' }, [scopeControls.scopeBar, statsPill]),
        scopeControls.turnsPanel,
        instToggleRow,
        el('div', { className: 'rgi-field rgi-handoff-preview-field' }, [
          el('span', { className: 'rgi-field-label', text: 'Markdown brief (editable before export)' }),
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
