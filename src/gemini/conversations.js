(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { normalizeText, isAttachedAndDisplayed } = root.dom;
  const {
    isOwnedByExtension,
    buildConversationUrl,
    getMatIconName,
    extractCleanText,
    findSidebarRoot,
  } = root.selectors;

  const PINNED_HEADER_RE =
    /^(épinglées?|épinglés?|pinned|pinned\s+chats?|fijados?|fissati|fixados?|angeheftet|固定)$/i;

  const ACTION_ARIA_RE =
    /(plus d['’]?options|autres options|options|menu|actions|more options|more actions|more)/i;

  const PIN_ICON_NAMES = new Set(['push_pin', 'keep', 'keep_filled', 'pin']);
  const MORE_ICON_NAMES = new Set(['more_vert', 'more_horiz', 'more']);

  let fallbackIdSeq = 0;

  function extractConversationId(linkEl, rowEl) {
    const anchor =
      (linkEl && linkEl.tagName === 'A' ? linkEl : null) ||
      linkEl?.querySelector?.('a[href*="/app/"]') ||
      rowEl?.querySelector?.('a[href*="/app/"]');
    const href = anchor?.getAttribute('href') || '';
    const hrefMatch = href.match(/\/app\/([a-zA-Z0-9_-]{4,})/);
    if (hrefMatch) {
      return { id: `href:${hrefMatch[1]}`, source: 'href', rawId: hrefMatch[1] };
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

  function findActionsMenuButton(rowEl, linkEl) {
    const scopes = [rowEl];
    if (rowEl && rowEl.parentElement) {
      const siblingConvs = rowEl.parentElement.querySelectorAll('[data-test-id="conversation"]');
      if (siblingConvs.length === 1) {
        scopes.push(rowEl.parentElement);
      }
    }

    for (const scope of scopes) {
      if (!scope || !scope.isConnected) continue;

      const byTestId = scope.querySelector(
        'button[data-test-id="actions-menu-button"], [data-test-id="actions-menu-button"] button, [data-test-id="actions-menu-button"]'
      );
      if (byTestId && !isOwnedByExtension(byTestId)) return byTestId;

      const byClass = scope.querySelector(
        'button.conversation-actions-menu-button, .conversation-actions-container button'
      );
      if (byClass && !isOwnedByExtension(byClass)) return byClass;

      const buttons = scope.querySelectorAll('button');
      for (const btn of buttons) {
        if (isOwnedByExtension(btn)) continue;
        if (btn === linkEl) continue;
        if (btn.getAttribute('aria-haspopup') === 'menu') return btn;

        const icon = btn.querySelector('mat-icon, [fonticon], [data-mat-icon-name]');
        if (icon && MORE_ICON_NAMES.has(getMatIconName(icon))) return btn;

        const aria = normalizeText(btn.getAttribute('aria-label') || btn.getAttribute('title') || '');
        if (aria && ACTION_ARIA_RE.test(aria)) return btn;
      }
    }

    return null;
  }

  function resolveSingleRowContainer(linkEl, itemSelector) {
    const preferred = linkEl.closest(
      '.conversation-items-container, gem-nav-list-item, [data-test-id="conversation-item"], li'
    );
    if (preferred && !isOwnedByExtension(preferred)) {
      if (preferred.querySelectorAll(itemSelector).length === 1) {
        return preferred;
      }
    }
    const parent = linkEl.parentElement;
    if (
      parent &&
      !isOwnedByExtension(parent) &&
      !parent.matches('conversations-list, [data-test-id="all-conversations"], .conversations-container, ul, ol')
    ) {
      if (
        parent.querySelectorAll(itemSelector).length === 1 &&
        parent.querySelector('button[data-test-id="actions-menu-button"], .conversation-actions-container')
      ) {
        return parent;
      }
    }
    return linkEl;
  }

  function getConversations(options = {}) {
    const {
      excludePinned = false,
      includeHiddenByFolders = false,
      includeTrashed = false,
      sidebarRoot = findSidebarRoot(),
    } = options;
    if (!sidebarRoot) return [];

    const seenRows = new Set();
    const results = [];

    const addItem = (rowEl, linkEl) => {
      if (!rowEl || !linkEl) return;
      if (isOwnedByExtension(rowEl) || isOwnedByExtension(linkEl)) return;
      if (seenRows.has(rowEl)) return;

      const hiddenByFolder = rowEl.classList.contains('rgi-row-in-folder-hidden');
      const hiddenByTrash = rowEl.classList.contains('rgi-row-in-trash-hidden');
      if (!hiddenByFolder && !hiddenByTrash && !isAttachedAndDisplayed(rowEl)) return;
      if (hiddenByFolder && !includeHiddenByFolders) return;
      if (hiddenByTrash && !includeTrashed) return;

      seenRows.add(rowEl);
      const idInfo = extractConversationId(linkEl, rowEl);
      const pinned = isPinnedConversation(rowEl, linkEl);
      if (excludePinned && pinned) return;

      results.push({
        id: idInfo.id,
        idSource: idInfo.source,
        rawId: idInfo.rawId,
        url: idInfo.source === 'href' || idInfo.source === 'jslog' ? buildConversationUrl(idInfo.rawId) : null,
        title: extractConversationTitle(rowEl, linkEl),
        rowEl,
        linkEl,
        isPinned: pinned,
        hiddenByFolder,
        hiddenByTrash,
        actionsBtn: findActionsMenuButton(rowEl, linkEl),
      });
    };

    const testIdItems = sidebarRoot.querySelectorAll('[data-test-id="conversation"]');
    if (testIdItems.length > 0) {
      for (const convEl of testIdItems) {
        addItem(resolveSingleRowContainer(convEl, '[data-test-id="conversation"]'), convEl);
      }
      return results;
    }

    const rowContainers = sidebarRoot.querySelectorAll('.conversation-items-container');
    if (rowContainers.length > 0) {
      for (const rowEl of rowContainers) {
        if (rowEl.querySelector('.conversation-items-container')) continue;
        const linkEl = rowEl.querySelector('a[href*="/app/"], .conversation, [role="button"]') || rowEl;
        addItem(rowEl, linkEl);
      }
      return results;
    }

    const anchors = sidebarRoot.querySelectorAll('a[href*="/app/"]');
    for (const anchor of anchors) {
      const href = anchor.getAttribute('href') || '';
      if (!/\/app\/[a-zA-Z0-9_-]{6,}/.test(href)) continue;
      if (/\/gems?\//i.test(href)) continue;
      addItem(resolveSingleRowContainer(anchor, 'a[href*="/app/"]'), anchor);
    }

    return results;
  }

  function findConversationById(targetId, options = {}) {
    const { includeHiddenByFolders = false, includeTrashed = false } = options;
    const all = getConversations({ excludePinned: false, includeHiddenByFolders, includeTrashed });
    const direct = all.find((item) => item.id === targetId);
    if (direct) return direct;

    const normalizedTarget = String(targetId || '').replace(/^(href:|jslog:c_|jslog:|attr:)/, '');
    if (!normalizedTarget) return null;
    return (
      all.find((item) => String(item.rawId || '').replace(/^c_/, '') === normalizedTarget) || null
    );
  }

  root.selectors = Object.assign(root.selectors || {}, {
    getConversations,
    findConversationById,
    findActionsMenuButton,
  });
})();
