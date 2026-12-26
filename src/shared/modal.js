(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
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

  const FOCUSABLE_SELECTOR =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  // Builds a consistent Material 3 backdrop + dialog container with click-outside dismissal & keyboard focus trap
  function createModalDialog({
    titleId,
    dialogClass = '',
    onClose = null,
    canDismiss = null,
    children = [],
  }) {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const dialog = el(
      'div',
      {
        className: `rgi-modal${dialogClass ? ` ${dialogClass}` : ''}`,
        attrs: {
          role: 'dialog',
          'aria-modal': 'true',
          'aria-labelledby': titleId,
          tabindex: '-1',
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

    const isTopmostModal = () => {
      const all = document.querySelectorAll('.rgi-modal-backdrop');
      return all.length > 0 && all[all.length - 1] === backdrop;
    };

    const onDocKeyDown = (e) => {
      if (!backdrop.isConnected || !isTopmostModal()) return;
      if (e.key === 'Escape' && e.isTrusted) {
        if (typeof canDismiss === 'function' && !canDismiss()) return;
        if (typeof onClose === 'function') {
          e.preventDefault();
          e.stopImmediatePropagation();
          onClose();
        }
        return;
      }
      if (e.key !== 'Tab') return;
      const focusables = Array.from(dialog.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
        (n) => n.offsetParent !== null
      );
      if (focusables.length === 0) {
        e.preventDefault();
        dialog.focus({ preventScroll: true });
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!dialog.contains(document.activeElement)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onDocKeyDown, true);

    const origRemove = backdrop.remove.bind(backdrop);
    backdrop.remove = () => {
      document.removeEventListener('keydown', onDocKeyDown, true);
      origRemove();
      if (previousFocus && previousFocus.isConnected && !document.querySelector('.rgi-modal-backdrop')) {
        try {
          previousFocus.focus({ preventScroll: true });
        } catch {
          // Ignore focus restore error
        }
      }
    };

    return { backdrop, dialog };
  }

  root.dom = Object.assign(root.dom || {}, {
    buildModalHeader,
    createModalDialog,
  });
})();
