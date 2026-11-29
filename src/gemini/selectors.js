(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { normalizeText, isVisible, isAttachedAndDisplayed, log } = root.dom;

  const RECENT_HEADER_RE =
    /^(récentes?|récent|recent|recents|chats?\s+récents?|recent\s+chats?|historique|recientes|recenti|recentes|zuletzt|最近)$/i;

  const PINNED_HEADER_RE =
    /^(épinglées?|épinglés?|pinned|pinned\s+chats?|fijados?|fissati|fixados?|angeheftet|固定)$/i;

  const DELETE_EXACT_RE =
    /^(supprimer|delete|löschen|eliminar|elimina|excluir|verwijderen|usuń|удалить|削除|删除|삭제)$/i;

  const DELETE_PREFIX_RE =
    /^(supprimer|delete|löschen|eliminar|elimina|excluir)\b/i;

  const UNPIN_EXCLUDE_RE = /(épingl|pin|archiv|masquer|hide|renom|rename|partag|share)/i;

  const CONFIRM_DELETE_RE =
    /^(supprimer|delete|confirmer|confirm|oui|yes|löschen|eliminar|elimina|excluir|削除|删除|삭제)$/i;

  const CANCEL_BUTTON_RE =
    /^(annuler|cancel|fermer|close|non|no|abbrechen|cancelar|annulla|キャンセル|取消)$/i;

  const LOAD_MORE_RE =
    /^(afficher plus|voir plus|plus|charger plus|show more|load more|more|mehr anzeigen|mostrar más)$/i;

  const ACTION_ARIA_RE =
    /(plus d['’]?options|autres options|options|menu|actions|more options|more actions|more)/i;

  const NEW_CHAT_RE =
    /^(nouvelle discussion|nouveau chat|new chat|neuer chat|nuevo chat|nuova chat|novo chat)$/i;

  const PIN_ICON_NAMES = new Set(['push_pin', 'keep', 'keep_filled', 'pin']);
  const MORE_ICON_NAMES = new Set(['more_vert', 'more_horiz', 'more']);
  const DELETE_ICON_NAMES = new Set(['delete', 'delete_outline', 'delete_forever', 'trash']);
  const NEW_CHAT_ICON_NAMES = new Set(['edit_square', 'chat_add_on', 'add_comment', 'add']);

  let fallbackIdSeq = 0;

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
    return prefix ? prefix.slice(1) : 'default';
  }

  function getCurrentConversationInfo(urlString = window.location.href) {
    try {
      const url = new URL(urlString);
      if (url.hostname !== 'gemini.google.com') return null;
      const m = url.pathname.match(/^(?:\/u\/\d+)?\/app\/([a-zA-Z0-9_-]{4,})(?:\/|$)/);
      if (!m) return null;
      const prefix = getAccountPrefix(urlString);
      return {
        id: `href:${m[1]}`,
        rawId: m[1],
        url: `${prefix}/app/${m[1]}`,
      };
    } catch {
      return null;
    }
  }

  function buildConversationUrl(rawId, urlString = window.location.href) {
    if (!rawId) return `${getAccountPrefix(urlString)}/app`;
    const clean = String(rawId).replace(/^c_/, '');
    return `${getAccountPrefix(urlString)}/app/${clean}`;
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
      return convList.closest('bard-sidenav, side-navigation-content, mat-sidenav, nav, aside') || convList.parentElement || convList;
    }

    // Return primary sidenav even when user has 0 conversations yet
    for (const sel of ['bard-sidenav', 'side-navigation-content', 'mat-sidenav']) {
      const el = document.querySelector(sel);
      if (el && !isOwnedByExtension(el)) return el;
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
      const el = scope.querySelector(sel);
      if (el && !isOwnedByExtension(el)) return el;
    }

    const firstConv = scope.querySelector('[data-test-id="conversation"], .conversation-items-container');
    if (firstConv && !isOwnedByExtension(firstConv)) {
      return firstConv.closest('conversations-list, infinite-scroller, [role="list"]') || firstConv.parentElement;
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
        if (txt && RECENT_HEADER_RE.test(txt)) {
          return node;
        }
      }
    }

    // Generic scan of compact heading/label elements inside sidebar
    const candidates = sidebarRoot.querySelectorAll('h1, h2, h3, h4, p, span, div');
    for (const node of candidates) {
      if (isOwnedByExtension(node)) continue;
      if (node.closest('a, button, [data-test-id="conversation"], .conversation-items-container')) continue;
      // Prefer leaf-ish text containers to avoid matching large wrappers
      if (node.children.length > 2) continue;
      const txt = normalizeText(extractCleanText(node));
      if (!txt || txt.length > 32) continue;
      if (RECENT_HEADER_RE.test(txt)) {
        return node;
      }
    }

    return null;
  }

  function extractConversationId(linkEl, rowEl) {
    // 1. Href (/app/<id> or /u/0/app/<id>)
    const anchor =
      (linkEl && linkEl.tagName === 'A' ? linkEl : null) ||
      linkEl?.querySelector?.('a[href*="/app/"]') ||
      rowEl?.querySelector?.('a[href*="/app/"]');
    const href = anchor?.getAttribute('href') || '';
    const hrefMatch = href.match(/\/app\/([a-zA-Z0-9_-]{4,})/);
    if (hrefMatch) {
      return { id: `href:${hrefMatch[1]}`, source: 'href', rawId: hrefMatch[1] };
    }

    // 2. Gemini jslog conversation ID (e.g. "c_9f38a1b2c3d4e5f6")
    const jslogTargets = [linkEl, rowEl, linkEl?.closest?.('[jslog]')];
    for (const target of jslogTargets) {
      const jslog = target?.getAttribute?.('jslog');
      if (!jslog) continue;
      const m = jslog.match(/(?:["'\[\s,:])(c_[a-zA-Z0-9_-]{6,})/);
      if (m) {
        return { id: `jslog:${m[1]}`, source: 'jslog', rawId: m[1] };
      }
    }

    // 3. Explicit data attributes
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

    // 4. Stable per-DOM-node fallback ID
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

    // Check dedicated pinned section ancestor
    if (rowEl && rowEl.closest('[data-test-id*="pinned" i], .pinned-conversations, .pinned-section')) {
      return true;
    }

    // Check pin icon inside the row (excluding extension UI and actions button)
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

    // Check if inside a section whose direct header says "Épinglées" / "Pinned"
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
        const el = rootEl.querySelector(sel);
        if (!el || isOwnedByExtension(el)) continue;
        const text = extractCleanText(el);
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

      // Priority 1: Explicit Gemini test ID
      const byTestId = scope.querySelector(
        'button[data-test-id="actions-menu-button"], [data-test-id="actions-menu-button"] button, [data-test-id="actions-menu-button"]'
      );
      if (byTestId && !isOwnedByExtension(byTestId)) return byTestId;

      // Priority 2: Known Gemini classes
      const byClass = scope.querySelector(
        'button.conversation-actions-menu-button, .conversation-actions-container button'
      );
      if (byClass && !isOwnedByExtension(byClass)) return byClass;

      // Priority 3: ARIA menu trigger or three-dots icon button
      const buttons = scope.querySelectorAll('button');
      for (const btn of buttons) {
        if (isOwnedByExtension(btn)) continue;
        if (btn === linkEl) continue;
        if (btn.getAttribute('aria-haspopup') === 'menu') return btn;

        const icon = btn.querySelector('mat-icon, [fonticon], [data-mat-icon-name]');
        if (icon && MORE_ICON_NAMES.has(getMatIconName(icon))) {
          return btn;
        }
        const aria = normalizeText(btn.getAttribute('aria-label') || btn.getAttribute('title') || '');
        if (aria && ACTION_ARIA_RE.test(aria)) {
          return btn;
        }
      }
    }

    return null;
  }

  function resolveSingleRowContainer(linkEl, itemSelector) {
    const preferred = linkEl.closest(
      '.conversation-items-container, gem-nav-list-item, [data-test-id="conversation-item"], li'
    );
    if (preferred && !isOwnedByExtension(preferred)) {
      const count = preferred.querySelectorAll(itemSelector).length;
      if (count === 1) {
        return preferred;
      }
    }
    const parent = linkEl.parentElement;
    if (
      parent &&
      !isOwnedByExtension(parent) &&
      !parent.matches('conversations-list, [data-test-id="all-conversations"], .conversations-container, ul, ol')
    ) {
      const count = parent.querySelectorAll(itemSelector).length;
      if (count === 1 && parent.querySelector('button[data-test-id="actions-menu-button"], .conversation-actions-container')) {
        return parent;
      }
    }
    return linkEl;
  }

  function getConversations(options = {}) {
    const {
      excludePinned = false,
      includeHiddenByFolders = false,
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
      if (!hiddenByFolder && !isAttachedAndDisplayed(rowEl)) return;
      if (hiddenByFolder && !includeHiddenByFolders) return;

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
        actionsBtn: findActionsMenuButton(rowEl, linkEl),
      });
    };

    // Strategy 1: Official Gemini data-test-id="conversation"
    const testIdItems = sidebarRoot.querySelectorAll('[data-test-id="conversation"]');
    if (testIdItems.length > 0) {
      for (const convEl of testIdItems) {
        const rowEl = resolveSingleRowContainer(convEl, '[data-test-id="conversation"]');
        addItem(rowEl, convEl);
      }
      return results;
    }

    // Strategy 2: .conversation-items-container rows
    const rowContainers = sidebarRoot.querySelectorAll('.conversation-items-container');
    if (rowContainers.length > 0) {
      for (const rowEl of rowContainers) {
        if (rowEl.querySelector('.conversation-items-container')) continue;
        const linkEl =
          rowEl.querySelector('a[href*="/app/"], .conversation, [role="button"]') || rowEl;
        addItem(rowEl, linkEl);
      }
      return results;
    }

    // Strategy 3: Semantic anchor fallback for /app/<conversationId> links
    const anchors = sidebarRoot.querySelectorAll('a[href*="/app/"]');
    for (const anchor of anchors) {
      const href = anchor.getAttribute('href') || '';
      if (!/\/app\/[a-zA-Z0-9_-]{6,}/.test(href)) continue;
      if (/\/gems?\//i.test(href)) continue;
      const rowEl = resolveSingleRowContainer(anchor, 'a[href*="/app/"]');
      addItem(rowEl, anchor);
    }

    return results;
  }

  function findConversationById(targetId, options = {}) {
    const { includeHiddenByFolders = false } = options;
    const all = getConversations({ excludePinned: false, includeHiddenByFolders });
    const direct = all.find((item) => item.id === targetId);
    if (direct) return direct;
    // Also allow matching between href:<id> and jslog:c_<id>
    const normalizedTarget = String(targetId || '').replace(/^(href:|jslog:c_|jslog:|attr:)/, '');
    if (!normalizedTarget) return null;
    return (
      all.find(
        (item) => String(item.rawId || '').replace(/^c_/, '') === normalizedTarget
      ) || null
    );
  }

  function getOpenOverlayMenus() {
    const panels = document.querySelectorAll(
      '.cdk-overlay-container .mat-mdc-menu-panel, .cdk-overlay-container [role="menu"], [role="menu"], .mat-mdc-menu-panel'
    );
    const open = [];
    const seen = new Set();
    for (const panel of panels) {
      if (seen.has(panel) || isOwnedByExtension(panel)) continue;
      if (isVisible(panel)) {
        seen.add(panel);
        open.push(panel);
      }
    }
    return open;
  }

  function findDeleteMenuItem() {
    const menus = getOpenOverlayMenus();
    const scopes = menus.length > 0 ? menus : [document.querySelector('.cdk-overlay-container')].filter(Boolean);

    for (const scope of scopes) {
      // Priority 1: Explicit Gemini data-test-id="delete-button"
      const direct = scope.querySelector('[data-test-id="delete-button"]');
      if (direct && !isOwnedByExtension(direct) && isVisible(direct)) {
        const innerBtn = direct.tagName === 'BUTTON' ? direct : direct.querySelector('button');
        return innerBtn && isVisible(innerBtn) ? innerBtn : direct;
      }

      const items = scope.querySelectorAll('[role="menuitem"], button.mat-mdc-menu-item, button, mat-option');

      // Priority 2: Icon-based (locale independent!)
      for (const item of items) {
        if (isOwnedByExtension(item) || !isVisible(item)) continue;
        const icons = item.querySelectorAll('mat-icon, [fonticon], [data-mat-icon-name]');
        for (const icon of icons) {
          if (DELETE_ICON_NAMES.has(getMatIconName(icon))) {
            return item;
          }
        }
      }

      // Priority 3: Multi-language text match (strict first, then safe prefix)
      for (const item of items) {
        if (isOwnedByExtension(item) || !isVisible(item)) continue;
        const txt = normalizeText(extractCleanText(item));
        if (DELETE_EXACT_RE.test(txt)) return item;
      }
      for (const item of items) {
        if (isOwnedByExtension(item) || !isVisible(item)) continue;
        const txt = normalizeText(extractCleanText(item));
        if (DELETE_PREFIX_RE.test(txt) && !UNPIN_EXCLUDE_RE.test(txt)) {
          return item;
        }
      }
    }

    return null;
  }

  function getOpenGeminiDialogs() {
    const nodes = document.querySelectorAll(
      'mat-dialog-container, [role="dialog"], [role="alertdialog"], .cdk-overlay-pane .mat-mdc-dialog-surface, message-dialog'
    );
    const dialogs = [];
    const seen = new Set();
    for (const node of nodes) {
      if (seen.has(node) || isOwnedByExtension(node)) continue;
      if (isVisible(node)) {
        seen.add(node);
        dialogs.push(node);
      }
    }
    return dialogs;
  }

  function findConfirmDeleteButton() {
    const dialogs = getOpenGeminiDialogs();
    if (dialogs.length === 0) return null;

    for (const dialog of dialogs) {
      // Priority 1: Explicit Gemini data-test-id="confirm-button"
      const direct = dialog.querySelector('[data-test-id="confirm-button"]');
      if (direct && !isOwnedByExtension(direct) && isVisible(direct)) {
        const innerBtn = direct.tagName === 'BUTTON' ? direct : direct.querySelector('button');
        return innerBtn && isVisible(innerBtn) ? innerBtn : direct;
      }

      const buttons = Array.from(dialog.querySelectorAll('button')).filter(
        (btn) => !isOwnedByExtension(btn) && isVisible(btn) && !btn.disabled
      );

      // Priority 2: Localized confirm / delete button text (excluding cancel)
      for (const btn of buttons) {
        if (btn.getAttribute('data-test-id') === 'cancel-button') continue;
        const txt = normalizeText(extractCleanText(btn) || btn.textContent);
        if (!txt || CANCEL_BUTTON_RE.test(txt)) continue;
        if (CONFIRM_DELETE_RE.test(txt)) {
          return btn;
        }
      }

      // Priority 3: Standard 2-button confirm dialog where one button is Cancel
      if (buttons.length === 2) {
        const nonCancel = buttons.filter((btn) => {
          const txt = normalizeText(extractCleanText(btn) || btn.textContent);
          return btn.getAttribute('data-test-id') !== 'cancel-button' && !CANCEL_BUTTON_RE.test(txt);
        });
        if (nonCancel.length === 1) {
          return nonCancel[0];
        }
      }
    }

    return null;
  }

  function findLoadMoreButton(sidebarRoot = findSidebarRoot()) {
    if (!sidebarRoot) return null;
    const direct = sidebarRoot.querySelector(
      'button[data-test-id="load-more-button"], button[data-test-id="show-more-button"]'
    );
    if (direct && !isOwnedByExtension(direct) && isVisible(direct)) {
      return direct;
    }

    const buttons = sidebarRoot.querySelectorAll('button');
    for (const btn of buttons) {
      if (isOwnedByExtension(btn) || !isVisible(btn)) continue;
      if (btn.closest('[data-test-id="conversation"], .conversation-items-container')) continue;
      const txt = normalizeText(extractCleanText(btn) || btn.textContent);
      if (LOAD_MORE_RE.test(txt)) {
        return btn;
      }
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
      if (candidate.scrollHeight > candidate.clientHeight + 20) {
        return candidate;
      }
    }

    // Climb from first conversation item to find scrollable ancestor
    const firstConv = sidebarRoot.querySelector('[data-test-id="conversation"], .conversation-items-container');
    let cur = firstConv?.parentElement || null;
    while (cur && cur !== document.body) {
      const style = window.getComputedStyle(cur);
      const canScroll = /(auto|scroll|overlay)/.test(style.overflowY);
      if (canScroll && cur.scrollHeight > cur.clientHeight + 20) {
        return cur;
      }
      cur = cur.parentElement;
    }
    return null;
  }

  function findNewChatButton(sidebarRoot = findSidebarRoot()) {
    const scope = sidebarRoot || document;
    const explicit = scope.querySelector(
      'button[data-test-id="new-chat-button"], a[data-test-id="new-chat-button"], [data-test-id="new-chat-button"] button, [data-test-id="new-chat-button"] a, [data-test-id="new-chat-button"]'
    );
    if (explicit && !isOwnedByExtension(explicit) && isVisible(explicit)) {
      return explicit;
    }

    const prefix = getAccountPrefix();
    const expectedHref = `${prefix}/app`;
    const links = scope.querySelectorAll('a[href]');
    for (const a of links) {
      if (isOwnedByExtension(a) || !isVisible(a)) continue;
      if (a.closest('[data-test-id="conversation"], .conversation-items-container')) continue;
      const href = (a.getAttribute('href') || '').replace(/\?.*$/, '').replace(/\/$/, '');
      if (href === expectedHref || href === '/app') {
        return a;
      }
    }

    const buttons = scope.querySelectorAll('button, a[role="button"]');
    for (const btn of buttons) {
      if (isOwnedByExtension(btn) || !isVisible(btn)) continue;
      if (btn.closest('[data-test-id="conversation"], .conversation-items-container')) continue;
      const label = normalizeText(
        btn.getAttribute('aria-label') || extractCleanText(btn) || btn.textContent
      );
      if (label && NEW_CHAT_RE.test(label)) return btn;
      const icon = btn.querySelector('mat-icon, [fonticon], [data-mat-icon-name]');
      if (icon && NEW_CHAT_ICON_NAMES.has(getMatIconName(icon))) {
        return btn;
      }
    }
    return null;
  }

  function findPromptEditor() {
    const selectors = [
      'rich-textarea .ql-editor[contenteditable="true"]',
      'rich-textarea [contenteditable="true"]',
      '.ql-editor[contenteditable="true"][role="textbox"]',
      'input-area-v2 [contenteditable="true"]',
      '[contenteditable="true"][role="textbox"]',
      'input-area-v2 textarea',
      'main textarea',
    ];
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (el && !isOwnedByExtension(el) && isVisible(el)) {
        return el;
      }
    }
    return null;
  }

  function insertTextIntoPromptEditor(editor, text) {
    if (!editor || !editor.isConnected || !text) return false;
    try {
      editor.focus();

      if (editor.tagName === 'TEXTAREA' || editor.tagName === 'INPUT') {
        const current = editor.value.trim();
        editor.value = current ? `${text}\n\n${current}` : `${text}\n\n`;
        editor.dispatchEvent(new Event('input', { bubbles: true }));
        editor.dispatchEvent(new Event('change', { bubbles: true }));
        editor.setSelectionRange(editor.value.length, editor.value.length);
        return true;
      }

      // Quill / Angular contenteditable editor: build safe DOM <p> lines
      const existingText = (editor.textContent || '').trim();
      const lines = text.split(/\r?\n/);

      editor.textContent = '';
      editor.classList.remove('ql-blank');

      for (const line of lines) {
        const p = document.createElement('p');
        if (line.length > 0) {
          p.textContent = line;
        } else {
          p.appendChild(document.createElement('br'));
        }
        editor.appendChild(p);
      }

      // Blank separator + cursor line for the user's message
      const sep = document.createElement('p');
      sep.appendChild(document.createElement('br'));
      editor.appendChild(sep);

      let caretLine = sep;
      if (existingText) {
        const existingP = document.createElement('p');
        existingP.textContent = existingText;
        editor.appendChild(existingP);
        caretLine = existingP;
      }

      editor.dispatchEvent(
        new InputEvent('input', {
          bubbles: true,
          cancelable: true,
          inputType: 'insertText',
          data: text,
        })
      );
      editor.dispatchEvent(new Event('change', { bubbles: true }));

      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(caretLine);
        range.collapse(false);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      return true;
    } catch (err) {
      log('warn', 'Failed to pre-fill prompt editor:', err);
      return false;
    }
  }

  function getDiagnostics() {
    const sidebar = findSidebarRoot();
    const listContainer = findConversationsListContainer(sidebar);
    const header = findRecentHeader(sidebar);
    const all = getConversations({ excludePinned: false, includeHiddenByFolders: true, sidebarRoot: sidebar });
    const pinnedCount = all.filter((c) => c.isPinned).length;
    const diag = {
      isGeminiApp: isGeminiAppPage(),
      hasSidebar: Boolean(sidebar),
      hasListContainer: Boolean(listContainer),
      hasRecentHeader: Boolean(header),
      recentHeaderText: header ? extractCleanText(header) : null,
      totalConversations: all.length,
      pinnedConversations: pinnedCount,
      recentConversations: all.length - pinnedCount,
    };
    log('debug', 'Diagnostics:', diag);
    return diag;
  }

  root.selectors = {
    isOwnedByExtension,
    isGeminiAppPage,
    getAccountPrefix,
    getAccountKey,
    getCurrentConversationInfo,
    buildConversationUrl,
    findSidebarRoot,
    findConversationsListContainer,
    findRecentHeader,
    getConversations,
    findConversationById,
    findActionsMenuButton,
    getOpenOverlayMenus,
    findDeleteMenuItem,
    getOpenGeminiDialogs,
    findConfirmDeleteButton,
    findLoadMoreButton,
    findScrollableHistoryContainer,
    findNewChatButton,
    findPromptEditor,
    insertTextIntoPromptEditor,
    getDiagnostics,
  };
})();
