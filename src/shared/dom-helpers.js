(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});

  const SVG_NS = 'http://www.w3.org/2000/svg';
  let debugEnabled = false;

  function setDebug(enabled) {
    debugEnabled = Boolean(enabled);
  }

  function log(level, ...args) {
    if (level === 'debug' && !debugEnabled) return;
    const prefix = '[ReGroupIni]';
    const fn = console[level] || console.log;
    fn.call(console, prefix, ...args);
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function normalizeText(value) {
    if (!value) return '';
    return String(value)
      .replace(/[\u200B-\u200D\uFEFF]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function el(tag, options = {}, children = []) {
    const node = document.createElement(tag);
    if (options.className) {
      node.className = options.className;
    }
    if (options.id) {
      node.id = options.id;
    }
    if (options.text !== undefined) {
      node.textContent = String(options.text);
    }
    if (options.attrs) {
      for (const [key, val] of Object.entries(options.attrs)) {
        if (val !== undefined && val !== null && val !== false) {
          node.setAttribute(key, val === true ? '' : String(val));
        }
      }
    }
    if (options.dataset) {
      for (const [key, val] of Object.entries(options.dataset)) {
        if (val !== undefined && val !== null) {
          node.dataset[key] = String(val);
        }
      }
    }
    if (options.style) {
      Object.assign(node.style, options.style);
    }
    if (options.events) {
      for (const [eventName, handler] of Object.entries(options.events)) {
        node.addEventListener(eventName, handler);
      }
    }
    const list = Array.isArray(children) ? children : [children];
    for (const child of list) {
      if (child === null || child === undefined || child === false) continue;
      if (typeof child === 'string' || typeof child === 'number') {
        node.appendChild(document.createTextNode(String(child)));
      } else {
        node.appendChild(child);
      }
    }
    return node;
  }

  function svgIcon(paths, size = 18, viewBox = '0 0 24 24') {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', viewBox);
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('fill', 'currentColor');
    svg.classList.add('rgi-svg-icon');

    const pathList = Array.isArray(paths) ? paths : [paths];
    for (const entry of pathList) {
      const path = document.createElementNS(SVG_NS, 'path');
      if (typeof entry === 'string') {
        path.setAttribute('d', entry);
      } else if (entry && typeof entry === 'object') {
        for (const [k, v] of Object.entries(entry)) {
          path.setAttribute(k, String(v));
        }
      }
      svg.appendChild(path);
    }
    return svg;
  }

  function isVisible(element) {
    if (!element || !element.isConnected) return false;
    const style = window.getComputedStyle(element);
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    const stealth = document.documentElement.classList.contains('rgi-stealth-deleting');
    if (!stealth && parseFloat(style.opacity) === 0) return false;
    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function isAttachedAndDisplayed(element) {
    if (!element || !element.isConnected) return false;
    const style = window.getComputedStyle(element);
    return style.display !== 'none' && style.visibility !== 'hidden';
  }

  function waitFor(predicate, options = {}) {
    const {
      timeoutMs = 3000,
      intervalMs = 60,
      observeTarget = document.body,
      shouldAbort = null,
    } = options;

    return new Promise((resolve) => {
      let settled = false;
      let timerId = null;
      let intervalId = null;
      let observer = null;

      const finish = (value) => {
        if (settled) return;
        settled = true;
        if (timerId !== null) clearTimeout(timerId);
        if (intervalId !== null) clearInterval(intervalId);
        if (observer) observer.disconnect();
        resolve(value);
      };

      const check = () => {
        if (shouldAbort && shouldAbort()) {
          finish(null);
          return;
        }
        try {
          const result = predicate();
          if (result) {
            finish(result);
          }
        } catch (err) {
          log('debug', 'waitFor predicate error:', err);
        }
      };

      check();
      if (settled) return;

      if (observeTarget && typeof MutationObserver !== 'undefined') {
        observer = new MutationObserver(check);
        observer.observe(observeTarget, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['class', 'style', 'aria-hidden', 'aria-expanded', 'disabled'],
        });
      }

      intervalId = setInterval(check, intervalMs);
      timerId = setTimeout(() => finish(null), timeoutMs);
    });
  }

  function simulateHover(targets) {
    const list = Array.isArray(targets) ? targets : [targets];
    for (const target of list) {
      if (!target || !target.isConnected) continue;
      const rect = target.getBoundingClientRect();
      const clientX = Math.round(rect.left + Math.max(4, rect.width / 2));
      const clientY = Math.round(rect.top + Math.max(4, rect.height / 2));

      const mouseInit = {
        bubbles: true,
        cancelable: true,
        view: window,
        clientX,
        clientY,
      };
      const nonBubblingInit = {
        bubbles: false,
        cancelable: false,
        view: window,
        clientX,
        clientY,
      };

      if (typeof PointerEvent !== 'undefined') {
        target.dispatchEvent(new PointerEvent('pointerover', { ...mouseInit, pointerType: 'mouse' }));
        target.dispatchEvent(new PointerEvent('pointerenter', { ...nonBubblingInit, pointerType: 'mouse' }));
        target.dispatchEvent(new PointerEvent('pointermove', { ...mouseInit, pointerType: 'mouse' }));
      }
      target.dispatchEvent(new MouseEvent('mouseover', mouseInit));
      target.dispatchEvent(new MouseEvent('mouseenter', nonBubblingInit));
      target.dispatchEvent(new MouseEvent('mousemove', mouseInit));
    }
  }

  function robustClick(element) {
    if (!element || !element.isConnected) return false;
    const rect = element.getBoundingClientRect();
    const clientX = Math.round(rect.left + Math.max(2, rect.width / 2));
    const clientY = Math.round(rect.top + Math.max(2, rect.height / 2));

    const common = {
      bubbles: true,
      cancelable: true,
      view: window,
      button: 0,
      buttons: 1,
      clientX,
      clientY,
    };

    try {
      if (typeof PointerEvent !== 'undefined') {
        element.dispatchEvent(new PointerEvent('pointerdown', { ...common, pointerType: 'mouse' }));
      }
      element.dispatchEvent(new MouseEvent('mousedown', common));
      if (typeof PointerEvent !== 'undefined') {
        element.dispatchEvent(new PointerEvent('pointerup', { ...common, buttons: 0, pointerType: 'mouse' }));
      }
      element.dispatchEvent(new MouseEvent('mouseup', { ...common, buttons: 0 }));
      element.click();
      return true;
    } catch (err) {
      log('warn', 'robustClick failed:', err);
      try {
        element.click();
        return true;
      } catch {
        return false;
      }
    }
  }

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
      const bg = window.getComputedStyle(node).backgroundColor;
      const lum = parseRgbLuminance(bg);
      if (lum !== null) {
        return lum < 0.5;
      }
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  const TOAST_ICONS = {
    check: 'M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
    close: 'M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
    info: 'M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z',
    error: 'M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z',
  };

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
        ? TOAST_ICONS.check
        : variant === 'error'
          ? TOAST_ICONS.error
          : TOAST_ICONS.info;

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
          [svgIcon(TOAST_ICONS.close, 15)]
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

  root.dom = {
    setDebug,
    log,
    sleep,
    normalizeText,
    el,
    svgIcon,
    isVisible,
    isAttachedAndDisplayed,
    waitFor,
    simulateHover,
    robustClick,
    detectDarkTheme,
    showToast,
  };
})();
