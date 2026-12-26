(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { normalizeText, isVisible } = root.dom;
  const sel = root.selectors;

  const GITHUB_URL_RE = /^https:\/\/github\.com\/([a-zA-Z0-9_.-]+)\/([a-zA-Z0-9_.-]+)(?:\/[^\s]*)?$/i;

  const UPLOAD_BTN_KEYWORDS = [
    'add files',
    'upload',
    'attach',
    'open upload',
    'ajouter des fichiers',
    'importer des fichiers',
    'ouvrir le menu',
    'importer',
    'joindre',
    'ajouter',
  ];

  const MORE_IMPORTS_KEYWORDS = [
    "plus d'importations", 'plus d’importations', 'plus d importations',
    'more imports', 'more uploads', 'more options', 'weitere importe', 'más importaciones', 'altre importazioni',
  ];

  const IMPORT_CODE_KEYWORDS = [
    'import code', 'importer du code', 'github', 'code repository', 'dépôt de code', 'depot de code',
    'code importieren', 'importar código', 'importar codigo', 'importa codice', 'コードをインポート',
  ];

  const IMPORT_CONFIRM_KEYWORDS = [
    'import', 'importer', 'importieren', 'importar', 'importa', 'インポート', 'add', 'ajouter', 'connect', 'connecter',
  ];
  const CANCEL_DIALOG_KEYWORDS = ['cancel', 'annuler', 'abbrechen', 'cancelar', 'annulla', 'キャンセル', 'close', 'fermer'];
  const REMOVE_CHIP_KEYWORDS = [
    'remove', 'delete', 'close', 'clear', 'supprimer', 'retirer', 'fermer', 'entfernen', 'eliminar', 'rimuovi',
  ];

  function parseGithubRepoLabel(url) {
    const m = String(url || '').trim().match(GITHUB_URL_RE);
    return m ? `${m[1]}/${m[2].replace(/\.git$/i, '')}` : '';
  }

  function formatImportUrl(repoUrl, branch = '') {
    const cleanUrl = String(repoUrl || '').trim().replace(/\/+$/, '');
    const cleanBranch = String(branch || '').trim();
    if (!cleanBranch || /\/tree\//i.test(cleanUrl)) return cleanUrl;
    return `${cleanUrl}/tree/${cleanBranch}`;
  }

  function setNativeInputValue(input, value) {
    if (!input || !input.isConnected) return false;
    input.focus();
    const proto =
      input.tagName === 'TEXTAREA'
        ? window.HTMLTextAreaElement?.prototype
        : window.HTMLInputElement?.prototype;
    const descriptor = proto && Object.getOwnPropertyDescriptor(proto, 'value');
    if (descriptor && typeof descriptor.set === 'function') {
      descriptor.set.call(input, value);
    } else {
      input.value = value;
    }
    input.dispatchEvent(new Event('input', { bubbles: true, cancelable: true }));
    input.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
    return true;
  }

  function findComposerContainer() {
    const editor = sel.findPromptEditor();
    if (!editor) return null;
    const known = editor.closest(
      'input-area-v2, input-container, .input-area-container, .input-area, [class*="input-area"], form'
    );
    if (known) return known;

    let cur = editor.parentElement;
    for (let i = 0; i < 6 && cur && cur !== document.body; i += 1) {
      if (cur.querySelector('button, [role="button"]')) return cur;
      cur = cur.parentElement;
    }
    return editor.parentElement;
  }

  function findAttachedGithubChips(repoLabel = '') {
    const composer = findComposerContainer();
    if (!composer) return [];
    const normLabel = normalizeText(repoLabel);
    const repoShort = normLabel.includes('/') ? normLabel.split('/')[1] : normLabel;

    const candidates = composer.querySelectorAll(
      'uploader-file-preview, [class*="file-preview"], [class*="code-import"], [class*="github"], [class*="attachment"], [data-test-id*="file"], [data-test-id*="code"], mat-chip-row, mat-chip'
    );

    const matched = [];
    for (const chip of candidates) {
      if (sel.isOwnedByExtension(chip) || !isVisible(chip)) continue;
      const text = normalizeText(chip.textContent || chip.getAttribute('aria-label') || '');
      const hasGithubHint =
        text.includes('github') ||
        text.includes('code') ||
        (normLabel && text.includes(normLabel)) ||
        (repoShort && repoShort.length >= 3 && text.includes(repoShort));
      if (hasGithubHint) matched.push(chip);
    }
    return matched;
  }

  function findUploadMenuButton() {
    const editor = sel.findPromptEditor();
    const composer = findComposerContainer();

    if (composer) {
      const explicit = composer.querySelector(
        'uploader button, [class*="upload"] button, [data-test-id*="upload"] button, button[data-test-id*="upload"], button.upload-card-button'
      );
      if (explicit && !sel.isOwnedByExtension(explicit) && isVisible(explicit)) {
        return explicit;
      }

      const buttons = Array.from(composer.querySelectorAll('button, [role="button"]')).filter(
        (btn) => !sel.isOwnedByExtension(btn) && isVisible(btn)
      );

      for (const btn of buttons) {
        const label = normalizeText(
          `${btn.getAttribute('aria-label') || ''} ${btn.getAttribute('mattooltip') || ''} ${btn.getAttribute('data-test-id') || ''}`
        );
        if (UPLOAD_BTN_KEYWORDS.some((kw) => label.includes(kw))) return btn;
        const icon = btn.querySelector('mat-icon');
        const iconName = sel.getMatIconName(icon);
        if (iconName === 'add' || iconName === 'add_circle' || iconName === 'add_2' || iconName === 'attach_file') {
          return btn;
        }
      }

      if (editor) {
        const edRect = editor.getBoundingClientRect();
        let bestLeftBtn = null;
        let bestDist = Infinity;
        for (const btn of buttons) {
          const r = btn.getBoundingClientRect();
          if (r.width === 0 || r.height === 0 || r.width > 64) continue;
          const isToTheLeft = r.right <= edRect.left + 28;
          const isSameBand = Math.abs(r.top + r.height / 2 - (edRect.top + edRect.height / 2)) < 90;
          if (isToTheLeft && isSameBand) {
            const dist = Math.abs(edRect.left - r.right);
            if (dist < bestDist) {
              bestDist = dist;
              bestLeftBtn = btn;
            }
          }
        }
        if (bestLeftBtn) return bestLeftBtn;
      }
    }

    const globalBtn = document.querySelector(
      'uploader button, [data-test-id="upload-file-button"], button[aria-label*="upload" i], button[aria-label*="importer" i], button[aria-label*="ajouter des fichiers" i]'
    );
    if (globalBtn && !sel.isOwnedByExtension(globalBtn) && isVisible(globalBtn)) {
      return globalBtn;
    }
    return null;
  }

  function findMenuItemByKeywords(keywords) {
    const menus = sel.getOpenOverlayMenus();
    for (const menu of menus) {
      const items = menu.querySelectorAll('button, [role="menuitem"], [role="option"], a, li');
      for (const item of items) {
        if (sel.isOwnedByExtension(item) || !isVisible(item)) continue;
        const text = normalizeText(
          `${item.textContent || ''} ${item.getAttribute('aria-label') || ''} ${item.getAttribute('data-test-id') || ''}`
        );
        if (keywords.some((kw) => text.includes(kw))) return item;
      }
    }
    return null;
  }

  function findGithubDialogElements() {
    const dialogs = sel.getOpenGeminiDialogs();
    for (const dlg of dialogs) {
      const inputs = Array.from(dlg.querySelectorAll('input[type="text"], input[type="url"], input:not([type])')).filter(
        (inp) => !sel.isOwnedByExtension(inp) && isVisible(inp)
      );
      if (inputs.length === 0) continue;

      const urlInput =
        inputs.find((inp) => {
          const hint = normalizeText(
            `${inp.getAttribute('placeholder') || ''} ${inp.getAttribute('aria-label') || ''} ${inp.getAttribute('name') || ''}`
          );
          return hint.includes('github') || hint.includes('url') || hint.includes('repo') || hint.includes('dépôt') || hint.includes('depot');
        }) || inputs[0];

      const branchInput =
        inputs.find((inp) => {
          if (inp === urlInput) return false;
          const hint = normalizeText(
            `${inp.getAttribute('placeholder') || ''} ${inp.getAttribute('aria-label') || ''} ${inp.getAttribute('name') || ''}`
          );
          return hint.includes('branch') || hint.includes('branche');
        }) || null;

      const buttons = Array.from(dlg.querySelectorAll('button, [role="button"]')).filter(
        (btn) => !sel.isOwnedByExtension(btn) && isVisible(btn)
      );
      const submitBtn =
        buttons.find((btn) => btn.getAttribute('type') === 'submit') ||
        buttons.find((btn) => {
          const text = normalizeText(`${btn.textContent || ''} ${btn.getAttribute('aria-label') || ''}`);
          return IMPORT_CONFIRM_KEYWORDS.some((kw) => text === kw || text.startsWith(`${kw} `));
        }) ||
        buttons.filter((btn) => {
          const text = normalizeText(`${btn.textContent || ''} ${btn.getAttribute('aria-label') || ''}`);
          return text && !CANCEL_DIALOG_KEYWORDS.some((kw) => text === kw || text.startsWith(`${kw} `));
        }).slice(-1)[0] ||
        null;

      if (urlInput && submitBtn) {
        return { dialog: dlg, urlInput, branchInput, submitBtn };
      }
    }
    return null;
  }

  root.githubImport = Object.assign(root.githubImport || {}, {
    GITHUB_URL_RE,
    MORE_IMPORTS_KEYWORDS,
    IMPORT_CODE_KEYWORDS,
    REMOVE_CHIP_KEYWORDS,
    parseGithubRepoLabel,
    formatImportUrl,
    setNativeInputValue,
    findAttachedGithubChips,
    findUploadMenuButton,
    findMenuItemByKeywords,
    findGithubDialogElements,
  });
})();
