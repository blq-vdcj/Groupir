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

  root.handoff = Object.assign(root.handoff || {}, { buildHandoffScopeControls });
})();
