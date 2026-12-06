(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});

  function t(key, fallback = '') {
    const api = root.extApi || (typeof browser !== 'undefined' ? browser : typeof chrome !== 'undefined' ? chrome : null);
    if (api?.i18n?.getMessage) {
      try {
        const msg = api.i18n.getMessage(key);
        if (msg) return msg;
      } catch {
        // Fallback below
      }
    }
    return fallback || key;
  }

  function localizeDocument(doc = document) {
    if (!doc?.querySelectorAll) return;
    for (const node of doc.querySelectorAll('[data-i18n]')) {
      const key = node.getAttribute('data-i18n');
      if (!key) continue;
      const localized = t(key, node.textContent || '');
      if (localized) node.textContent = localized;
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => localizeDocument(document), { once: true });
    } else {
      localizeDocument(document);
    }
  }

  root.i18n = { t, localizeDocument };
})();
