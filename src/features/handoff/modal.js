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
  } = root.handoff;

  const SCOPES = [
    { id: 'final', label: 'Final response' },
    { id: 'last-exchange', label: 'Last exchange' },
    { id: 'pick', label: 'Pick turns' },
    { id: 'full', label: 'Full chat' },
  ];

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

  // Builds the Material 3 "Send to Antigravity" structured handoff modal
  function buildHandoffModal(ctrl, { title, url, folderPath, folderInstructions, turns }) {
    let scope = 'final';
    let includeInstructions = Boolean(folderInstructions && folderInstructions.trim());

    // Default checked turn for "Pick turns": only the final model response (or last turn)
    const selectedIndices = new Set();
    let defaultIdx = turns.length - 1;
    for (let i = turns.length - 1; i >= 0; i -= 1) {
      if (turns[i].role === 'model') {
        defaultIdx = turns[i].index;
        break;
      }
    }
    if (defaultIdx >= 0) selectedIndices.add(defaultIdx);

    const scopeBtns = [];
    const scopeBar = el('div', {
      className: 'rgi-segmented rgi-handoff-scopes',
      attrs: { role: 'tablist', 'aria-label': 'Conversation scope' },
    });

    const turnsPanel = el('div', {
      className: 'rgi-panel rgi-scroll-list rgi-handoff-turns',
      attrs: { hidden: true },
    });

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

    const rebuildPreview = () => {
      previewArea.value = buildHandoffMarkdown({
        title,
        url,
        folderPath,
        folderInstructions,
        turns,
        scope,
        selectedIndices,
        includeInstructions,
      });
      updateStats();
    };

    const renderTurnsPicker = () => {
      turnsPanel.hidden = scope !== 'pick';
      if (scope !== 'pick') return;
      turnsPanel.textContent = '';

      for (const turn of turns) {
        const checked = selectedIndices.has(turn.index);
        const checkBtn = el(
          'button',
          {
            className: `rgi-checkbox rgi-checkbox-sm${checked ? ' rgi-checked' : ''}`,
            attrs: { type: 'button', role: 'checkbox', 'aria-checked': String(checked) },
          },
          [svgIcon(UI_ICONS.check, 12)]
        );

        const toggle = () => {
          if (selectedIndices.has(turn.index)) {
            selectedIndices.delete(turn.index);
          } else {
            selectedIndices.add(turn.index);
          }
          renderTurnsPicker();
          rebuildPreview();
        };

        turnsPanel.appendChild(
          el(
            'div',
            {
              className: `rgi-handoff-turn-row${checked ? ' rgi-selected' : ''}`,
              attrs: { role: 'button', tabindex: '0' },
              events: {
                click: toggle,
                keydown: (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggle();
                  }
                },
              },
            },
            [
              checkBtn,
              el('span', {
                className: `rgi-handoff-role rgi-handoff-role-${turn.role}`,
                text: turn.role === 'user' ? 'You' : 'Gemini',
              }),
              el('span', { className: 'rgi-handoff-turn-preview', text: turn.preview }),
            ]
          )
        );
      }
    };

    const syncScopeTabs = () => {
      for (const entry of scopeBtns) {
        const active = entry.id === scope;
        entry.btn.classList.toggle('rgi-active', active);
        entry.btn.setAttribute('aria-selected', String(active));
      }
      renderTurnsPicker();
      rebuildPreview();
    };

    for (const sc of SCOPES) {
      const btn = el('button', {
        className: 'rgi-segmented-btn',
        text: sc.label,
        attrs: { type: 'button', role: 'tab', 'aria-selected': 'false' },
        events: {
          click: () => {
            scope = sc.id;
            syncScopeTabs();
          },
        },
      });
      scopeBtns.push({ id: sc.id, btn });
      scopeBar.appendChild(btn);
    }

    previewArea.addEventListener('input', updateStats);

    // Optional "Include folder instructions" toggle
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
        events: {
          click: () => ctrl.insertConsolidatePrompt(),
        },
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

    syncScopeTabs();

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
        el('div', { className: 'rgi-handoff-controls' }, [scopeBar, statsPill]),
        turnsPanel,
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
