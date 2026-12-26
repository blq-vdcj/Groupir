(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { normalizeText, isAttachedAndDisplayed } = root.dom;
  const {
    isOwnedByExtension,
    buildConversationUrl,
    getMatIconName,
    findSidebarRoot,
    extractConversationId,
    isPinnedConversation,
    extractConversationTitle,
  } = root.selectors;

  const ACTION_ARIA_RE =
    /(plus d['’]?options|autres options|options|menu|actions|more options|more actions|more)/i;
  const MORE_ICON_NAMES = new Set(['more_vert', 'more_horiz', 'more']);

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

      const byTestIdBtn = scope.querySelector(
        'button[data-test-id="actions-menu-button"], [data-test-id="actions-menu-button"] button'
      );
      if (byTestIdBtn && !isOwnedByExtension(byTestIdBtn)) return byTestIdBtn;

      const byClass = scope.querySelector(
        'button.mat-mdc-menu-trigger[aria-haspopup="menu"], button[aria-haspopup="menu"], button.conversation-actions-menu-button, .conversation-actions-container button'
      );
      if (byClass && !isOwnedByExtension(byClass)) return byClass;

      const wrapperTestId = scope.querySelector('[data-test-id="actions-menu-button"]');
      if (wrapperTestId && !isOwnedByExtension(wrapperTestId)) {
        const innerBtn =
          wrapperTestId.tagName === 'BUTTON' ? wrapperTestId : wrapperTestId.querySelector('button');
        return innerBtn && !isOwnedByExtension(innerBtn) ? innerBtn : wrapperTestId;
      }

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
        parent.querySelector(
          'button[data-test-id="actions-menu-button"], [data-test-id="actions-menu-button"], button[aria-haspopup="menu"], .conversation-actions-container'
        )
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
      includeActionsBtn = false,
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
        url:
          idInfo.href ||
          (idInfo.source === 'href' || idInfo.source === 'jslog' ? buildConversationUrl(idInfo.rawId) : null),
        title: extractConversationTitle(rowEl, linkEl),
        rowEl,
        linkEl,
        isPinned: pinned,
        hiddenByFolder,
        hiddenByTrash,
        actionsBtn: includeActionsBtn ? findActionsMenuButton(rowEl, linkEl) : null,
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

    const anchors = sidebarRoot.querySelectorAll('a[href*="/app/"], a[href*="/gem/"]');
    for (const anchor of anchors) {
      const href = anchor.getAttribute('href') || '';
      if (!/\/(?:app|gem\/[a-zA-Z0-9_-]{2,})\/[a-zA-Z0-9_-]{4,}/.test(href)) continue;
      addItem(resolveSingleRowContainer(anchor, 'a[href*="/app/"], a[href*="/gem/"]'), anchor);
    }

    return results;
  }

  function findConversationById(targetId, options = {}) {
    const { includeHiddenByFolders = false, includeTrashed = false } = options;
    const all = getConversations({
      excludePinned: false,
      includeHiddenByFolders,
      includeTrashed,
      includeActionsBtn: true,
    });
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
