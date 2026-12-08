(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { normalizeText, isVisible, log } = root.dom;
  const {
    isOwnedByExtension,
    isGeminiAppPage,
    getMatIconName,
    extractCleanText,
    findSidebarRoot,
    findConversationsListContainer,
    findRecentHeader,
    getConversations,
  } = root.selectors;

  const DELETE_EXACT_RE =
    /^(supprimer|delete|löschen|eliminar|elimina|excluir|verwijderen|usuń|удалить|削除|删除|삭제)$/i;
  const DELETE_PREFIX_RE = /^(supprimer|delete|löschen|eliminar|elimina|excluir)\b/i;
  const UNPIN_EXCLUDE_RE = /(épingl|pin|archiv|masquer|hide|renom|rename|partag|share)/i;
  const CONFIRM_DELETE_RE =
    /^(supprimer|delete|confirmer|confirm|oui|yes|löschen|eliminar|elimina|excluir|削除|删除|삭제)$/i;
  const DELETE_DIALOG_CONTEXT_RE =
    /(supprimer|effacer|delete|remove|löschen|eliminar|elimina|excluir|verwijderen|usuń|удалить|削除|删除|삭제)/i;
  const CANCEL_BUTTON_RE =
    /^(annuler|cancel|fermer|close|non|no|abbrechen|cancelar|annulla|キャンセル|取消)$/i;
  const DELETE_ICON_NAMES = new Set(['delete', 'delete_outline', 'delete_forever', 'trash']);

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
    const scopes = [...menus];
    for (const container of document.querySelectorAll('.cdk-overlay-container')) {
      if (!scopes.includes(container)) scopes.push(container);
    }
    try {
      for (const pop of document.querySelectorAll('[popover]:popover-open')) {
        if (!isOwnedByExtension(pop) && !scopes.includes(pop)) scopes.push(pop);
      }
    } catch {
      // :popover-open unsupported in older engines
    }

    for (const scope of scopes) {
      const direct = scope.querySelector(
        '[data-test-id="delete-button"], [data-test-id="delete-conversation-button"]'
      );
      if (direct && !isOwnedByExtension(direct) && isVisible(direct)) {
        const innerBtn = direct.tagName === 'BUTTON' ? direct : direct.querySelector('button');
        return innerBtn && isVisible(innerBtn) ? innerBtn : direct;
      }

      const items = scope.querySelectorAll('[role="menuitem"], button.mat-mdc-menu-item, button, mat-option');

      for (const item of items) {
        if (isOwnedByExtension(item) || !isVisible(item)) continue;
        const icons = item.querySelectorAll('mat-icon, [fonticon], [data-mat-icon-name]');
        for (const icon of icons) {
          if (DELETE_ICON_NAMES.has(getMatIconName(icon))) return item;
        }
      }

      for (const item of items) {
        if (isOwnedByExtension(item) || !isVisible(item)) continue;
        if (DELETE_EXACT_RE.test(normalizeText(extractCleanText(item)))) return item;
      }
      for (const item of items) {
        if (isOwnedByExtension(item) || !isVisible(item)) continue;
        const txt = normalizeText(extractCleanText(item));
        if (DELETE_PREFIX_RE.test(txt) && !UNPIN_EXCLUDE_RE.test(txt)) return item;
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

  function findConfirmDeleteButton(options = {}) {
    const { ignoredDialogs = null } = options;
    const dialogs = getOpenGeminiDialogs().filter((d) => !ignoredDialogs || !ignoredDialogs.has(d));
    if (dialogs.length === 0) return null;

    for (const dialog of dialogs) {
      const direct = dialog.querySelector('[data-test-id="confirm-button"]');
      if (direct && !isOwnedByExtension(direct) && isVisible(direct)) {
        const innerBtn = direct.tagName === 'BUTTON' ? direct : direct.querySelector('button');
        return innerBtn && isVisible(innerBtn) ? innerBtn : direct;
      }

      const buttons = Array.from(dialog.querySelectorAll('button')).filter(
        (btn) => !isOwnedByExtension(btn) && isVisible(btn) && !btn.disabled
      );

      for (const btn of buttons) {
        if (btn.getAttribute('data-test-id') === 'cancel-button') continue;
        const txt = normalizeText(extractCleanText(btn) || btn.textContent);
        if (!txt || CANCEL_BUTTON_RE.test(txt)) continue;
        if (CONFIRM_DELETE_RE.test(txt)) return btn;
      }

      if (buttons.length === 2) {
        const dialogText = normalizeText(dialog.textContent || '');
        if (DELETE_DIALOG_CONTEXT_RE.test(dialogText)) {
          const nonCancel = buttons.filter((btn) => {
            const txt = normalizeText(extractCleanText(btn) || btn.textContent);
            return btn.getAttribute('data-test-id') !== 'cancel-button' && !CANCEL_BUTTON_RE.test(txt);
          });
          if (nonCancel.length === 1) return nonCancel[0];
        }
      }
    }

    return null;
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

  root.selectors = Object.assign(root.selectors || {}, {
    getOpenOverlayMenus,
    findDeleteMenuItem,
    getOpenGeminiDialogs,
    findConfirmDeleteButton,
    getDiagnostics,
  });
})();
