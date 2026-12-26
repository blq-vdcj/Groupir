(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});

  function getBrowserBrand() {
    const api = root.extApi || (typeof browser !== 'undefined' ? browser : typeof chrome !== 'undefined' ? chrome : null);
    let extUrl = '';
    try {
      extUrl = api?.runtime?.getURL ? api.runtime.getURL('') : '';
    } catch {
      extUrl = '';
    }
    const isFirefox =
      extUrl.startsWith('moz-extension://') ||
      (!extUrl && typeof browser !== 'undefined' && /firefox/i.test(navigator?.userAgent || ''));
    return isFirefox
      ? {
          isFirefox: true,
          browserName: 'Firefox',
          syncName: 'Firefox Sync',
          accountName: 'Firefox Account',
          syncToggleName: 'Add-ons',
        }
      : {
          isFirefox: false,
          browserName: 'Chrome',
          syncName: 'Chrome Sync',
          accountName: 'Google Account',
          syncToggleName: 'Extensions',
        };
  }

  function applyBrand(text, brand = getBrowserBrand()) {
    if (!text || brand.isFirefox) return text;
    return String(text)
      .replace(/Firefox Sync/g, brand.syncName)
      .replace(/Firefox Account/g, brand.accountName)
      .replace(/compte Firefox/gi, 'compte Google')
      .replace(/Firefox devices/g, `${brand.browserName} devices`)
      .replace(/appareils Firefox/gi, `appareils ${brand.browserName}`);
  }

  function t(key, fallback = '') {
    const api = root.extApi || (typeof browser !== 'undefined' ? browser : typeof chrome !== 'undefined' ? chrome : null);
    if (api?.i18n?.getMessage) {
      try {
        const msg = api.i18n.getMessage(key);
        if (msg) return applyBrand(msg);
      } catch {
        // Fallback below
      }
    }
    return applyBrand(fallback || key);
  }

  function localizeDocument(doc = document) {
    if (!doc?.querySelectorAll) return;
    const api = root.extApi || (typeof browser !== 'undefined' ? browser : typeof chrome !== 'undefined' ? chrome : null);
    const uiLang = (api?.i18n?.getUILanguage?.() || navigator?.language || 'en').split('-')[0].toLowerCase();
    if (doc.documentElement && uiLang) {
      doc.documentElement.lang = uiLang;
    }
    const brand = getBrowserBrand();
    for (const node of doc.querySelectorAll('[data-i18n]')) {
      const key = node.getAttribute('data-i18n');
      if (!key) continue;
      const localized = t(key, node.textContent || '');
      if (localized) node.textContent = localized;
    }
    for (const node of doc.querySelectorAll('[data-brand-sync]')) {
      if (node.textContent) {
        node.textContent = applyBrand(node.textContent, brand);
      }
      if (node.hasAttribute('title')) {
        node.setAttribute('title', applyBrand(node.getAttribute('title'), brand));
      }
      if (node.hasAttribute('aria-label')) {
        node.setAttribute('aria-label', applyBrand(node.getAttribute('aria-label'), brand));
      }
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => localizeDocument(document), { once: true });
    } else {
      localizeDocument(document);
    }
  }

  root.i18n = { t, localizeDocument, getBrowserBrand, applyBrand };
})();
