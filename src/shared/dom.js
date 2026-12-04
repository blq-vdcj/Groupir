(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});

  const SVG_NS = 'http://www.w3.org/2000/svg';
  let debugEnabled = false;

  function setDebug(enabled) {
    debugEnabled = Boolean(enabled);
  }

  function log(level, ...args) {
    if (level === 'debug' && !debugEnabled) return;
    const fn = console[level] || console.log;
    fn.call(console, '[Groupir]', ...args);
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

  const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
  const SAFE_CONV_KEY_RE = /^[a-zA-Z0-9_:-]{1,128}$/;

  function isSafeKey(key) {
    return typeof key === 'string' && key.length > 0 && !FORBIDDEN_KEYS.has(key);
  }

  function createSafeMap() {
    return Object.create(null);
  }

  // Normalize conversation IDs across href:<id>, jslog:c_<id>, attr:<id>, and raw <id>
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

  function hasExternalMutations(mutations, isOwnedFn) {
    for (const m of mutations) {
      if (isOwnedFn(m.target)) continue;
      if (m.type === 'childList') {
        const touched = [...m.addedNodes, ...m.removedNodes];
        const allOwned =
          touched.length > 0 &&
          touched.every((node) => node instanceof Element && isOwnedFn(node));
        if (allOwned) continue;
      }
      return true;
    }
    return false;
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
          if (result) finish(result);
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

      const mouseInit = { bubbles: true, cancelable: true, view: window, clientX, clientY };
      const nonBubblingInit = { bubbles: false, cancelable: false, view: window, clientX, clientY };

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

  root.dom = Object.assign(root.dom || {}, {
    setDebug,
    log,
    sleep,
    normalizeText,
    isSafeKey,
    createSafeMap,
    canonicalKey,
    el,
    svgIcon,
    isVisible,
    isAttachedAndDisplayed,
    hasExternalMutations,
    waitFor,
    simulateHover,
    robustClick,
  });
})();
