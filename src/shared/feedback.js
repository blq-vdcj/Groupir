(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;

  function parseRgbLuminance(colorStr) {
    if (!colorStr) return null;
    const match = colorStr.match(/rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\s*\)/i);
    if (!match) return null;
    const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
    if (alpha === 0) return null;
    const r = parseInt(match[1], 10);
    const g = parseInt(match[2], 10);
    const b = parseInt(match[3], 10);
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }

  function detectDarkTheme() {
    const html = document.documentElement;
    const body = document.body;
    if (
      body?.classList.contains('dark-theme') ||
      html?.classList.contains('dark-theme') ||
      html?.getAttribute('data-theme') === 'dark' ||
      body?.getAttribute('data-theme') === 'dark'
    ) {
      return true;
    }
    if (
      body?.classList.contains('light-theme') ||
      html?.classList.contains('light-theme') ||
      html?.getAttribute('data-theme') === 'light'
    ) {
      return false;
    }

    const candidates = [
      document.querySelector('bard-sidenav'),
      document.querySelector('side-navigation-content'),
      body,
      html,
    ];
    for (const node of candidates) {
      if (!node) continue;
      const lum = parseRgbLuminance(window.getComputedStyle(node).backgroundColor);
      if (lum !== null) return lum < 0.5;
    }
    return Boolean(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  function syncTheme() {
    const dark = detectDarkTheme();
    document.documentElement.classList.toggle('rgi-theme-dark', dark);
    document.documentElement.classList.toggle('rgi-theme-light', !dark);
    return dark;
  }

  let activeToastEl = null;
  let activeToastTimer = null;

  function showToast(message, variant = 'info', durationMs = 4000) {
    if (activeToastTimer) {
      clearTimeout(activeToastTimer);
      activeToastTimer = null;
    }
    if (activeToastEl && activeToastEl.isConnected) {
      activeToastEl.remove();
    }

    const iconPath =
      variant === 'success'
        ? UI_ICONS.check
        : variant === 'error'
          ? UI_ICONS.error
          : UI_ICONS.info;

    const badge = el(
      'span',
      {
        className: `rgi-toast-badge rgi-toast-badge-${variant}`,
        attrs: { 'aria-hidden': 'true' },
      },
      [svgIcon(iconPath, 14)]
    );

    activeToastEl = el(
      'div',
      {
        className: `rgi-toast rgi-toast-${variant}`,
        attrs: { role: 'status', 'aria-live': 'polite' },
        dataset: { rgiOwned: 'true' },
      },
      [
        badge,
        el('span', { className: 'rgi-toast-text', text: message }),
        el(
          'button',
          {
            className: 'rgi-icon-btn rgi-toast-close',
            attrs: {
              type: 'button',
              title: 'Dismiss',
              'aria-label': 'Dismiss notification',
            },
            events: {
              click: () => {
                if (activeToastEl) activeToastEl.remove();
              },
            },
          },
          [svgIcon(UI_ICONS.close, 15)]
        ),
      ]
    );

    document.body.appendChild(activeToastEl);
    activeToastTimer = setTimeout(() => {
      if (activeToastEl && activeToastEl.isConnected) {
        activeToastEl.remove();
      }
    }, durationMs);
  }

  root.dom = Object.assign(root.dom || {}, {
    detectDarkTheme,
    syncTheme,
    showToast,
  });
})();
