(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { normalizeText } = root.dom;
  const { isOwnedByExtension, getMatIconName, extractCleanText } = root.selectors;

  const PINNED_HEADER_RE =
    /^(épinglées?|épinglés?|pinned|pinned\s+chats?|fijados?|fissati|fixados?|angeheftet|固定)$/i;
  const PIN_ICON_NAMES = new Set(['push_pin', 'keep', 'keep_filled', 'pin']);

  let fallbackIdSeq = 0;

  function extractConversationId(linkEl, rowEl) {
    const anchor =
      (linkEl && linkEl.tagName === 'A' ? linkEl : null) ||
      linkEl?.querySelector?.('a[href*="/app/"], a[href*="/gem/"]') ||
      rowEl?.querySelector?.('a[href*="/app/"], a[href*="/gem/"]');
    const href = anchor?.getAttribute('href') || '';
    const hrefMatch =
      href.match(/\/app\/([a-zA-Z0-9_-]{4,})/) ||
      href.match(/\/gem\/[a-zA-Z0-9_-]{2,}\/([a-zA-Z0-9_-]{4,})/);
    if (hrefMatch) {
      return { id: `href:${hrefMatch[1]}`, source: 'href', rawId: hrefMatch[1], href };
    }

    const jslogTargets = [linkEl, rowEl, linkEl?.closest?.('[jslog]')];
    for (const target of jslogTargets) {
      const jslog = target?.getAttribute?.('jslog');
      if (!jslog) continue;
      const m = jslog.match(/(?:["'\[\s,:])(c_[a-zA-Z0-9_-]{6,})/);
      if (m) {
        return { id: `jslog:${m[1]}`, source: 'jslog', rawId: m[1] };
      }
    }

    for (const target of [linkEl, rowEl]) {
      if (!target) continue;
      const explicit =
        target.getAttribute('data-conversation-id') ||
        target.getAttribute('data-chat-id') ||
        target.getAttribute('data-thread-id');
      if (explicit) {
        return { id: `attr:${explicit}`, source: 'attr', rawId: explicit };
      }
    }

    const host = rowEl || linkEl;
    if (host) {
      if (!host.dataset.rgiFallbackId) {
        fallbackIdSeq += 1;
        host.dataset.rgiFallbackId = `dom:${fallbackIdSeq}`;
      }
      return { id: host.dataset.rgiFallbackId, source: 'dom', rawId: host.dataset.rgiFallbackId };
    }

    fallbackIdSeq += 1;
    return { id: `dom:${fallbackIdSeq}`, source: 'dom', rawId: `dom:${fallbackIdSeq}` };
  }

  function isPinnedConversation(rowEl, linkEl) {
    const targets = [rowEl, linkEl].filter(Boolean);

    for (const node of targets) {
      const cls = typeof node.className === 'string' ? node.className : '';
      if (/\bpinned\b/i.test(cls)) return true;
      if (node.getAttribute('data-pinned') === 'true') return true;
      const testId = node.getAttribute('data-test-id') || '';
      if (/pinned/i.test(testId)) return true;
    }

    if (rowEl && rowEl.closest('[data-test-id*="pinned" i], .pinned-conversations, .pinned-section')) {
      return true;
    }

    const searchRoot = rowEl || linkEl;
    if (searchRoot) {
      if (searchRoot.querySelector('[data-test-id="pin-icon"], [data-test-id="pinned-icon"], .pinned-icon, .pin-icon')) {
        return true;
      }
      const icons = searchRoot.querySelectorAll('mat-icon, [fonticon], [data-mat-icon-name]');
      for (const icon of icons) {
        if (isOwnedByExtension(icon)) continue;
        if (icon.closest('button[data-test-id="actions-menu-button"], .conversation-actions-container')) {
          continue;
        }
        const iconName = getMatIconName(icon);
        if (PIN_ICON_NAMES.has(iconName) || /épingl|pinned/i.test(iconName)) {
          return true;
        }
      }
    }

    const section = rowEl?.closest?.('conversations-list, section, .conversations-section');
    if (section) {
      const heading = section.querySelector(':scope > .title, :scope > h1, :scope > h2, :scope > h3, :scope > [data-test-id*="title"]');
      if (heading && !isOwnedByExtension(heading)) {
        const txt = normalizeText(extractCleanText(heading));
        if (PINNED_HEADER_RE.test(txt)) return true;
      }
    }

    return false;
  }

  function extractConversationTitle(rowEl, linkEl) {
    const titleSelectors = [
      '.conversation-title',
      '[data-test-id="conversation-title"]',
      '.gds-label-l',
      '.gds-body-m',
      '.title',
    ];
    for (const rootEl of [linkEl, rowEl]) {
      if (!rootEl) continue;
      for (const sel of titleSelectors) {
        const node = rootEl.querySelector(sel);
        if (!node || isOwnedByExtension(node)) continue;
        const text = extractCleanText(node);
        if (text) return text;
      }
    }

    const cleanLinkText = extractCleanText(linkEl);
    if (cleanLinkText) return cleanLinkText;

    const aria = linkEl?.getAttribute?.('aria-label') || linkEl?.getAttribute?.('title');
    if (aria && aria.trim()) return aria.trim();

    return 'Untitled conversation';
  }

  root.selectors = Object.assign(root.selectors || {}, {
    extractConversationId,
    isPinnedConversation,
    extractConversationTitle,
  });
})();
