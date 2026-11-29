(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { normalizeText, isVisible, log } = root.dom;
  const {
    isOwnedByExtension,
    isGeminiAppPage,
    getAccountPrefix,
    getMatIconName,
    extractCleanText,
    findSidebarRoot,
    findConversationsListContainer,
    findRecentHeader,
    getConversations,
  } = root.selectors;

  const DELETE_EXACT_RE =
    /^(supprimer|delete|löschen|eliminar|elimina|excluir|verwijderen|usuń|удалить|削除|删除|삭제)$/i;

  const DELETE_PREFIX_RE =
    /^(supprimer|delete|löschen|eliminar|elimina|excluir)\b/i;

  const UNPIN_EXCLUDE_RE = /(épingl|pin|archiv|masquer|hide|renom|rename|partag|share)/i;

  const CONFIRM_DELETE_RE =
    /^(supprimer|delete|confirmer|confirm|oui|yes|löschen|eliminar|elimina|excluir|削除|删除|삭제)$/i;

  const DELETE_DIALOG_CONTEXT_RE =
    /(supprimer|effacer|delete|remove|löschen|eliminar|elimina|excluir|verwijderen|usuń|удалить|削除|删除|삭제)/i;

  const CANCEL_BUTTON_RE =
    /^(annuler|cancel|fermer|close|non|no|abbrechen|cancelar|annulla|キャンセル|取消)$/i;

  const NEW_CHAT_RE =
    /^(nouvelle discussion|nouveau chat|new chat|neuer chat|nuevo chat|nuova chat|novo chat)$/i;

  const DELETE_ICON_NAMES = new Set(['delete', 'delete_outline', 'delete_forever', 'trash']);
  const NEW_CHAT_ICON_NAMES = new Set(['edit_square', 'chat_add_on', 'add_comment', 'add']);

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
    const scopes =
      menus.length > 0 ? menus : [document.querySelector('.cdk-overlay-container')].filter(Boolean);

    for (const scope of scopes) {
      const direct = scope.querySelector('[data-test-id="delete-button"]');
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

      // Only allow 2-button fallback when the dialog text explicitly mentions deletion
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

  function findNewChatButton(sidebarRoot = findSidebarRoot()) {
    const scope = sidebarRoot || document;
    const explicit = scope.querySelector(
      'button[data-test-id="new-chat-button"], a[data-test-id="new-chat-button"], [data-test-id="new-chat-button"] button, [data-test-id="new-chat-button"] a, [data-test-id="new-chat-button"]'
    );
    if (explicit && !isOwnedByExtension(explicit) && isVisible(explicit)) return explicit;

    const prefix = getAccountPrefix();
    const expectedHref = `${prefix}/app`;
    const links = scope.querySelectorAll('a[href]');
    for (const a of links) {
      if (isOwnedByExtension(a) || !isVisible(a)) continue;
      if (a.closest('[data-test-id="conversation"], .conversation-items-container')) continue;
      const href = (a.getAttribute('href') || '').replace(/\?.*$/, '').replace(/\/$/, '');
      if (href === expectedHref || href === '/app') return a;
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
      if (icon && NEW_CHAT_ICON_NAMES.has(getMatIconName(icon))) return btn;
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
      const node = document.querySelector(sel);
      if (node && !isOwnedByExtension(node) && isVisible(node)) return node;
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

  root.selectors = Object.assign(root.selectors || {}, {
    getOpenOverlayMenus,
    findDeleteMenuItem,
    getOpenGeminiDialogs,
    findConfirmDeleteButton,
    findNewChatButton,
    findPromptEditor,
    insertTextIntoPromptEditor,
    getDiagnostics,
  });
})();
