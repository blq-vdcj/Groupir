(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { normalizeText, isVisible, log } = root.dom;
  const {
    isOwnedByExtension,
    getAccountPrefix,
    getMatIconName,
    extractCleanText,
    findSidebarRoot,
  } = root.selectors;

  const NEW_CHAT_RE =
    /^(nouvelle discussion|nouveau chat|new chat|neuer chat|nuevo chat|nuova chat|novo chat)$/i;
  const NEW_CHAT_ICON_NAMES = new Set(['edit_square', 'chat_add_on', 'add_comment', 'add']);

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

  function writeEditorContent(editor, text, { replace = false } = {}) {
    if (!editor || !editor.isConnected || !text) return false;
    try {
      editor.focus();

      if (editor.tagName === 'TEXTAREA' || editor.tagName === 'INPUT') {
        const current = editor.value.trim();
        editor.value = replace ? text : current ? `${text}\n\n${current}` : `${text}\n\n`;
        editor.dispatchEvent(new Event('input', { bubbles: true }));
        editor.dispatchEvent(new Event('change', { bubbles: true }));
        editor.setSelectionRange(editor.value.length, editor.value.length);
        return true;
      }

      const existingText = replace ? '' : (editor.textContent || '').trim();
      const lines = String(text).split(/\r?\n/);

      editor.textContent = '';
      editor.classList.remove('ql-blank');

      let lastLine = null;
      for (const line of lines) {
        const p = document.createElement('p');
        if (line.length > 0) {
          p.textContent = line;
        } else {
          p.appendChild(document.createElement('br'));
        }
        editor.appendChild(p);
        lastLine = p;
      }

      let caretLine = lastLine;
      if (!replace) {
        const sep = document.createElement('p');
        sep.appendChild(document.createElement('br'));
        editor.appendChild(sep);
        caretLine = sep;
        if (existingText) {
          const existingP = document.createElement('p');
          existingP.textContent = existingText;
          editor.appendChild(existingP);
          caretLine = existingP;
        }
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
      if (selection && caretLine) {
        const range = document.createRange();
        range.selectNodeContents(caretLine);
        range.collapse(false);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      return true;
    } catch (err) {
      log('warn', 'Failed to write prompt editor:', err);
      return false;
    }
  }

  function insertTextIntoPromptEditor(editor, text) {
    return writeEditorContent(editor, text, { replace: false });
  }

  function fillPromptEditor(text, { mode = 'replace' } = {}) {
    const editor = findPromptEditor();
    if (!editor) return false;
    return writeEditorContent(editor, text, { replace: mode !== 'prepend' });
  }

  root.selectors = Object.assign(root.selectors || {}, {
    findNewChatButton,
    findPromptEditor,
    insertTextIntoPromptEditor,
    fillPromptEditor,
  });
})();
