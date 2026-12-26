(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
  const SAFE_CONV_KEY_RE = /^[a-zA-Z0-9_:-]{1,128}$/;

  let debugEnabled = false;

  function setDebug(enabled) {
    debugEnabled = Boolean(enabled);
  }

  function log(level, ...args) {
    if (level === 'debug' && !debugEnabled) return;
    const fn = console[level] || console.log;
    fn.call(console, '[Groupir]', ...args);
  }

  function normalizeText(value) {
    if (!value) return '';
    return String(value)
      .replace(/[\u200B-\u200D\uFEFF]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function isSafeKey(key) {
    return typeof key === 'string' && key.length > 0 && !FORBIDDEN_KEYS.has(key);
  }

  function createSafeMap() {
    return Object.create(null);
  }

  function canonicalKey(convIdOrRaw) {
    if (!convIdOrRaw) return '';
    const str = String(convIdOrRaw).trim();
    if (!str) return '';
    const normalized = str.startsWith('dom:')
      ? str
      : str.replace(/^(href:|jslog:c_|jslog:|attr:)/, '').replace(/^c_/, '');
    if (!isSafeKey(normalized) || !SAFE_CONV_KEY_RE.test(normalized)) {
      return '';
    }
    return normalized;
  }

  function isPersistableConvKey(convIdOrRaw) {
    const key = canonicalKey(convIdOrRaw);
    return key && !key.startsWith('dom:') ? key : '';
  }

  function isTypingTarget(node = document.activeElement) {
    if (!node) return false;
    return node.tagName === 'INPUT' || node.tagName === 'TEXTAREA' || Boolean(node.isContentEditable);
  }

  function el(tag, options = {}, children = []) {
    const node = document.createElement(tag);
    if (options.className) node.className = options.className;
    if (options.id) node.id = options.id;
    if (options.text !== undefined) node.textContent = String(options.text);

    if (options.attrs) {
      for (const [key, val] of Object.entries(options.attrs)) {
        if (/^on/i.test(key)) continue;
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

  root.dom = Object.assign(root.dom || {}, {
    setDebug,
    log,
    normalizeText,
    isSafeKey,
    createSafeMap,
    canonicalKey,
    isPersistableConvKey,
    isTypingTarget,
    el,
    svgIcon,
    isVisible,
    isAttachedAndDisplayed,
  });
})();
