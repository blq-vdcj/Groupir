(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;
  const { buildFolderBadge } = root.folders;

  function buildPendingChatPill(store, folder, { onInsertInstructions, onCancel }) {
    const effective = store.getEffectiveInstructions(folder.id);
    const depth = store.getFolderDepth(folder.id);

    return el(
      'div',
      {
        className: 'rgi-pending-pill',
        attrs: { role: 'status', 'aria-live': 'polite' },
        dataset: { rgiOwned: 'true' },
      },
      [
        buildFolderBadge(folder, depth, 'sm'),
        el('span', {
          className: 'rgi-pending-pill-text',
          text: `New chat → ${store.getFolderPathLabel(folder.id)}`,
        }),
        effective.text
          ? el(
              'button',
              {
                className: 'rgi-pending-pill-btn',
                attrs: {
                  type: 'button',
                  title: 'Insert local default instructions into the prompt',
                },
                events: { click: onInsertInstructions },
              },
              [svgIcon(UI_ICONS.note, 13), el('span', { text: 'Insert instructions' })]
            )
          : null,
        el(
          'button',
          {
            className: 'rgi-icon-btn rgi-pending-pill-close',
            attrs: {
              type: 'button',
              title: 'Cancel auto-filing for this chat',
              'aria-label': 'Cancel new chat in folder',
            },
            events: { click: onCancel },
          },
          [svgIcon(UI_ICONS.close, 14)]
        ),
      ]
    );
  }

  root.folders = Object.assign(root.folders || {}, { buildPendingChatPill });
})();
