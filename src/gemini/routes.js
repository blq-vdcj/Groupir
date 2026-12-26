(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { normalizeText } = root.dom;

  function isOwnedByExtension(node) {
    if (!node || !node.closest) return false;
    return Boolean(node.closest('[data-rgi-owned="true"]'));
  }

  function isGeminiAppPage(urlString = window.location.href) {
    try {
      const url = new URL(urlString);
      if (url.hostname === 'gemini.google.com') {
        const path = url.pathname || '/';
        if (/^\/(faq|updates|policy|privacy|terms|about)(\/|$)/i.test(path)) {
          return false;
        }
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  function getAccountPrefix(urlString = window.location.href) {
    try {
      const url = new URL(urlString);
      const m = url.pathname.match(/^(\/u\/\d+)(?:\/|$)/);
      return m ? m[1] : '';
    } catch {
      return '';
    }
  }

  function getAccountKey(urlString = window.location.href) {
    const prefix = getAccountPrefix(urlString);
    if (!prefix || prefix === '/u/0') return 'default';
    return prefix.slice(1);
  }

  function getCurrentConversationInfo(urlString = window.location.href) {
    try {
      const url = new URL(urlString);
      if (url.hostname !== 'gemini.google.com') return null;
      const appMatch = url.pathname.match(/^(?:\/u\/\d+)?\/app\/([a-zA-Z0-9_-]{4,})(?:\/|$)/);
      const gemMatch = !appMatch
        ? url.pathname.match(/^(?:\/u\/\d+)?\/gem\/([a-zA-Z0-9_-]{2,})\/([a-zA-Z0-9_-]{4,})(?:\/|$)/)
        : null;
      if (!appMatch && !gemMatch) return null;
      const prefix = getAccountPrefix(urlString);
      if (gemMatch) {
        return {
          id: `href:${gemMatch[2]}`,
          rawId: gemMatch[2],
          gemId: gemMatch[1],
          url: `${prefix}/gem/${gemMatch[1]}/${gemMatch[2]}`,
        };
      }
      return {
        id: `href:${appMatch[1]}`,
        rawId: appMatch[1],
        url: `${prefix}/app/${appMatch[1]}`,
      };
    } catch {
      return null;
    }
  }

  const SAFE_RAW_ID_RE = /^[a-zA-Z0-9_-]{4,128}$/;

  function buildConversationUrl(rawId, urlOrAccountKey = window.location.href) {
    let prefix = '';
    if (typeof urlOrAccountKey === 'string' && /^u\/\d+$/.test(urlOrAccountKey)) {
      prefix = `/${urlOrAccountKey}`;
    } else if (urlOrAccountKey !== 'default') {
      prefix = getAccountPrefix(urlOrAccountKey);
    }
    if (!rawId) return `${prefix}/app`;
    const clean = String(rawId).trim().replace(/^c_/, '');
    if (!SAFE_RAW_ID_RE.test(clean)) {
      return `${prefix}/app`;
    }
    return `${prefix}/app/${clean}`;
  }

  function getMatIconName(iconEl) {
    if (!iconEl) return '';
    const fontIcon = iconEl.getAttribute('fonticon');
    if (fontIcon) return normalizeText(fontIcon);
    const dataName = iconEl.getAttribute('data-mat-icon-name');
    if (dataName) return normalizeText(dataName);
    const aria = iconEl.getAttribute('aria-label');
    if (aria) return normalizeText(aria);
    return normalizeText(iconEl.textContent);
  }

  function extractCleanText(element) {
    if (!element) return '';
    const parts = [];
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
      acceptNode(textNode) {
        const parent = textNode.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest('mat-icon, svg, [data-rgi-owned="true"], .rgi-row-check-wrap')) {
          return NodeFilter.FILTER_REJECT;
        }
        const nestedBtn = parent.closest('button');
        if (nestedBtn && nestedBtn !== element && element.contains(nestedBtn)) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    let current = walker.nextNode();
    while (current) {
      const chunk = current.nodeValue.trim();
      if (chunk) parts.push(chunk);
      current = walker.nextNode();
    }
    return parts.join(' ').replace(/\s+/g, ' ').trim();
  }

  root.selectors = Object.assign(root.selectors || {}, {
    isOwnedByExtension,
    isGeminiAppPage,
    getAccountPrefix,
    getAccountKey,
    getCurrentConversationInfo,
    buildConversationUrl,
    getMatIconName,
    extractCleanText,
  });
})();
