(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;

  const SCOPES = [
    { id: 'final', label: 'Final response' },
    { id: 'last-exchange', label: 'Last exchange' },
    { id: 'pick', label: 'Pick turns' },
    { id: 'full', label: 'Full chat' },
  ];

  function buildHandoffScopeControls({ turns, initialScope = 'final', selectedIndices, onChange }) {
    let scope = initialScope;
    const scopeBtns = [];

    const scopeBar = el('div', {
      className: 'rgi-segmented rgi-handoff-scopes',
      attrs: { role: 'tablist', 'aria-label': 'Conversation scope' },
    });

    const turnsPanel = el('div', {
      className: 'rgi-panel rgi-scroll-list rgi-handoff-turns',
      attrs: { hidden: true },
    });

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
          onChange(scope);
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
      onChange(scope);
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

    return {
      scopeBar,
      turnsPanel,
      getScope: () => scope,
      sync: syncScopeTabs,
    };
  }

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

  function buildHandoffModeRow({ initialMode = 'brief', githubLink = null, onModeChange }) {
    let mode = initialMode;
    const modeBriefBtn = el('button', {
      className: 'rgi-segmented-btn',
      text: 'Brief',
      attrs: { type: 'button', role: 'tab', 'aria-selected': 'false' },
    });
    const modePatchBtn = el('button', {
      className: 'rgi-segmented-btn',
      text: 'Code Patch',
      attrs: { type: 'button', role: 'tab', 'aria-selected': 'false' },
    });

    const sync = () => {
      const isPatch = mode === 'patch';
      modeBriefBtn.classList.toggle('rgi-active', !isPatch);
      modeBriefBtn.setAttribute('aria-selected', String(!isPatch));
      modePatchBtn.classList.toggle('rgi-active', isPatch);
      modePatchBtn.setAttribute('aria-selected', String(isPatch));
      onModeChange(mode);
    };

    modeBriefBtn.addEventListener('click', () => {
      mode = 'brief';
      sync();
    });
    modePatchBtn.addEventListener('click', () => {
      mode = 'patch';
      sync();
    });

    const gitPill = githubLink?.label
      ? el('span', {
          className: 'rgi-pill-muted rgi-handoff-git-pill',
          text: [
            githubLink.label,
            githubLink.branch ? `@${githubLink.branch}` : '',
            githubLink.lastSha ? ` · ${githubLink.lastSha.slice(0, 7)}` : '',
          ].join(''),
          attrs: { title: 'Linked GitHub repository metadata included in Code Patch frontmatter' },
        })
      : null;

    const modeRow = el('div', { className: 'rgi-handoff-mode-row' }, [
      el(
        'div',
        {
          className: 'rgi-segmented',
          attrs: { role: 'tablist', 'aria-label': 'Export format' },
        },
        [modeBriefBtn, modePatchBtn]
      ),
      gitPill,
    ]);

    return { modeRow, sync, getMode: () => mode };
  }

  root.handoff = Object.assign(root.handoff || {}, {
    copyToClipboard,
    buildHandoffModeRow,
    buildHandoffScopeControls,
  });
})();
