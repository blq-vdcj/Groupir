(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;

  // Builds a consistent Material 3 modal header (tinted icon badge, title/subtitle, optional right slot & close button)
  function buildModalHeader({
    titleId,
    title,
    subtitle = '',
    icon = null,
    iconNode = null,
    badgeVariant = 'accent',
    rightSlot = null,
    onClose = null,
    closeDisabled = false,
  }) {
    const leading = iconNode
      ? iconNode
      : icon
        ? el(
            'span',
            {
              className: `rgi-modal-head-icon rgi-modal-head-icon-${badgeVariant}`,
              attrs: { 'aria-hidden': 'true' },
            },
            [svgIcon(icon, 18)]
          )
        : null;

    const copyChildren = [
      el('h2', {
        id: titleId,
        className: 'rgi-modal-title',
        text: title,
      }),
    ];
    if (subtitle) {
      copyChildren.push(el('p', { className: 'rgi-modal-subtitle', text: subtitle }));
    }

    const rightChildren = [];
    if (rightSlot) rightChildren.push(rightSlot);
    if (typeof onClose === 'function') {
      rightChildren.push(
        el(
          'button',
          {
            className: 'rgi-icon-btn rgi-modal-close',
            attrs: {
              type: 'button',
              title: 'Close',
              'aria-label': 'Close dialog',
              disabled: closeDisabled,
            },
            events: { click: onClose },
          },
          [svgIcon(UI_ICONS.close, 16)]
        )
      );
    }

    return el('div', { className: 'rgi-modal-head' }, [
      el('div', { className: 'rgi-modal-head-main' }, [
        leading,
        el('div', { className: 'rgi-modal-head-copy' }, copyChildren),
      ]),
      rightChildren.length > 0 ? el('div', { className: 'rgi-modal-head-right' }, rightChildren) : null,
    ]);
  }

  // Builds a consistent Material 3 backdrop + dialog container with click-outside dismissal
  function createModalDialog({
    titleId,
    dialogClass = '',
    onClose = null,
    canDismiss = null,
    children = [],
  }) {
    const dialog = el(
      'div',
      {
        className: `rgi-modal${dialogClass ? ` ${dialogClass}` : ''}`,
        attrs: {
          role: 'dialog',
          'aria-modal': 'true',
          'aria-labelledby': titleId,
        },
        dataset: { rgiOwned: 'true' },
        events: { click: (e) => e.stopPropagation() },
      },
      children
    );

    const backdrop = el(
      'div',
      {
        className: 'rgi-modal-backdrop',
        dataset: { rgiOwned: 'true' },
        events: {
          click: () => {
            if (typeof onClose !== 'function') return;
            if (typeof canDismiss === 'function' && !canDismiss()) return;
            onClose();
          },
        },
      },
      [dialog]
    );

    return { backdrop, dialog };
  }

  root.dom = Object.assign(root.dom || {}, {
    buildModalHeader,
    createModalDialog,
  });
})();
