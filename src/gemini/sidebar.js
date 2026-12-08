(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { normalizeText, isVisible } = root.dom;
  const { isOwnedByExtension, extractCleanText } = root.selectors;

  const RECENT_HEADER_RE =
    /^(récentes?|récent|recent|recents|chats?\s+récents?|recent\s+chats?|historique|recientes|recenti|recentes|zuletzt|最近)$/i;

  const LOAD_MORE_RE =
    /^(afficher plus|voir plus|plus|charger plus|show more|load more|more|mehr anzeigen|mostrar más)$/i;

  function findSidebarRoot() {
    const candidates = [
      'bard-sidenav-container bard-sidenav',
      'bard-sidenav',
      'side-navigation-content',
      'mat-sidenav',
      '[data-test-id="side-nav"]',
      'nav[aria-label]',
      '[role="navigation"]',
    ];
    for (const sel of candidates) {
      const nodes = document.querySelectorAll(sel);
      for (const node of nodes) {
        if (isOwnedByExtension(node)) continue;
        if (
          node.querySelector(
            'conversations-list, [data-test-id="all-conversations"], [data-test-id="conversation"], .conversation-items-container, a[href*="/app/"]'
          )
        ) {
          return node;
        }
      }
    }

    const convList = document.querySelector(
      'conversations-list, [data-test-id="all-conversations"], .conversations-container'
    );
    if (convList && !isOwnedByExtension(convList)) {
      return (
        convList.closest('bard-sidenav, side-navigation-content, mat-sidenav, nav, aside') ||
        convList.parentElement ||
        convList
      );
    }

    for (const sel of ['bard-sidenav', 'side-navigation-content', 'mat-sidenav']) {
      const node = document.querySelector(sel);
      if (node && !isOwnedByExtension(node)) return node;
    }
    return null;
  }

  function findConversationsListContainer(sidebarRoot = findSidebarRoot()) {
    const scope = sidebarRoot || document;
    const directSelectors = [
      '[data-test-id="all-conversations"]',
      'conversations-list .conversations-container',
      'conversations-list',
      '.conversations-container',
      '.chat-history-list',
    ];
    for (const sel of directSelectors) {
      const node = scope.querySelector(sel);
      if (node && !isOwnedByExtension(node)) return node;
    }

    const firstConv = scope.querySelector('[data-test-id="conversation"], .conversation-items-container');
    if (firstConv && !isOwnedByExtension(firstConv)) {
      return (
        firstConv.closest('conversations-list, infinite-scroller, [role="list"]') ||
        firstConv.parentElement
      );
    }
    return null;
  }

  function findRecentHeader(sidebarRoot = findSidebarRoot()) {
    if (!sidebarRoot) return null;

    const explicitSelectors = [
      '[data-test-id="conversations-list-title"]',
      '[data-test-id="recent-conversations-title"]',
      'conversations-list .title',
      'conversations-list h1',
      'conversations-list h2',
      'conversations-list h3',
      '.chat-history .title',
      '.chat-history-header',
      '.recent-title',
    ];

    for (const sel of explicitSelectors) {
      const nodes = sidebarRoot.querySelectorAll(sel);
      for (const node of nodes) {
        if (isOwnedByExtension(node)) continue;
        const txt = normalizeText(extractCleanText(node) || node.textContent);
        if (txt && RECENT_HEADER_RE.test(txt)) return node;
      }
    }

    const candidates = sidebarRoot.querySelectorAll('h1, h2, h3, h4, p, span, div');
    for (const node of candidates) {
      if (isOwnedByExtension(node)) continue;
      if (node.closest('a, button, [data-test-id="conversation"], .conversation-items-container')) continue;
      if (node.children.length > 2) continue;
      const txt = normalizeText(extractCleanText(node));
      if (!txt || txt.length > 32) continue;
      if (RECENT_HEADER_RE.test(txt)) return node;
    }

    return null;
  }

  // Ensures injected sidebar blocks never mount inside a horizontal flex shell (like bard-sidenav)
  function isVerticalFlowContainer(container) {
    if (!container || !container.isConnected) return false;
    const style = window.getComputedStyle(container);
    if (style.display === 'flex' || style.display === 'inline-flex') {
      return style.flexDirection === 'column' || style.flexDirection === 'column-reverse';
    }
    if (style.display === 'grid' || style.display === 'inline-grid') {
      return false;
    }
    return true;
  }

  // Shared vertical anchor resolver for sidebar sections (Folders, Trash) above Recent
  function findVerticalSidebarAnchor(sidebarRoot = findSidebarRoot(), options = {}) {
    if (!sidebarRoot) return null;
    const { allowListFallback = false } = options;

    const candidates = [];
    const convListTag = sidebarRoot.querySelector('conversations-list');
    if (convListTag && !isOwnedByExtension(convListTag)) {
      candidates.push(convListTag);
    }

    const recentHeader = findRecentHeader(sidebarRoot);
    if (recentHeader) {
      const headerParent = recentHeader.parentElement;
      if (
        headerParent &&
        headerParent !== sidebarRoot &&
        !headerParent.querySelector('[data-test-id="conversation"], .conversation-items-container')
      ) {
        candidates.push(headerParent);
      }
      candidates.push(recentHeader);
    }

    const listContainer = findConversationsListContainer(sidebarRoot);
    if (listContainer && !isOwnedByExtension(listContainer)) {
      candidates.push(listContainer);
    }

    for (const anchor of candidates) {
      let target = anchor;
      let parent = target.parentElement;
      while (parent && sidebarRoot.contains(parent) && !isVerticalFlowContainer(parent)) {
        target = parent;
        parent = target.parentElement;
      }
      if (parent && sidebarRoot.contains(parent) && isVerticalFlowContainer(parent)) {
        return { parent, beforeNode: target };
      }
    }

    if (allowListFallback && listContainer && isVerticalFlowContainer(listContainer)) {
      const firstNonOwned =
        Array.from(listContainer.children).find((ch) => !isOwnedByExtension(ch)) || null;
      return { parent: listContainer, beforeNode: firstNonOwned };
    }

    return null;
  }

  function findLoadMoreButton(sidebarRoot = findSidebarRoot()) {
    if (!sidebarRoot) return null;
    const direct = sidebarRoot.querySelector(
      'button[data-test-id="load-more-button"], button[data-test-id="show-more-button"]'
    );
    if (direct && !isOwnedByExtension(direct) && isVisible(direct)) return direct;

    const buttons = sidebarRoot.querySelectorAll('button');
    for (const btn of buttons) {
      if (isOwnedByExtension(btn) || !isVisible(btn)) continue;
      if (btn.closest('[data-test-id="conversation"], .conversation-items-container')) continue;
      const txt = normalizeText(extractCleanText(btn) || btn.textContent);
      if (LOAD_MORE_RE.test(txt)) return btn;
    }
    return null;
  }

  function findScrollableHistoryContainer(sidebarRoot = findSidebarRoot()) {
    if (!sidebarRoot) return null;
    const directCandidates = [
      sidebarRoot.querySelector('infinite-scroller'),
      sidebarRoot.querySelector('.overflow-container'),
      sidebarRoot.querySelector('conversations-list'),
      sidebarRoot.querySelector('[data-test-id="all-conversations"]'),
      sidebarRoot,
    ].filter(Boolean);

    for (const candidate of directCandidates) {
      if (candidate.scrollHeight > candidate.clientHeight + 20) return candidate;
    }

    const firstConv = sidebarRoot.querySelector('[data-test-id="conversation"], .conversation-items-container');
    let cur = firstConv?.parentElement || null;
    while (cur && cur !== document.body) {
      const style = window.getComputedStyle(cur);
      if (/(auto|scroll|overlay)/.test(style.overflowY) && cur.scrollHeight > cur.clientHeight + 20) {
        return cur;
      }
      cur = cur.parentElement;
    }
    return null;
  }

  function preserveSidebarScroll(sidebarRoot, fn) {
    const scroller = findScrollableHistoryContainer(sidebarRoot);
    const prevScrollTop = scroller ? scroller.scrollTop : null;
    try {
      return fn();
    } finally {
      if (scroller && prevScrollTop !== null && scroller.isConnected) {
        if (Math.abs(scroller.scrollTop - prevScrollTop) > 1) {
          scroller.scrollTop = prevScrollTop;
        }
      }
    }
  }

  root.selectors = Object.assign(root.selectors || {}, {
    findSidebarRoot,
    findConversationsListContainer,
    findRecentHeader,
    isVerticalFlowContainer,
    findVerticalSidebarAnchor,
    findLoadMoreButton,
    findScrollableHistoryContainer,
    preserveSidebarScroll,
  });
})();
