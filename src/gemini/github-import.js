(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { sleep, waitFor, normalizeText, isVisible, robustClick, log } = root.dom;
  const sel = root.selectors;

  const GITHUB_URL_RE = /^https:\/\/github\.com\/([a-zA-Z0-9_.-]+)\/([a-zA-Z0-9_.-]+)(?:\/[^\s]*)?$/i;

  const UPLOAD_BTN_KEYWORDS = [
    'add files',
    'upload',
    'attach',
    'ajouter des fichiers',
    'importer des fichiers',
    'joindre',
    'ajouter',
  ];

  const IMPORT_CODE_KEYWORDS = [
    'import code',
    'importer du code',
    'github',
    'code repository',
    'dépôt de code',
    'depot de code',
  ];

  const IMPORT_CONFIRM_KEYWORDS = ['import', 'importer', 'add', 'ajouter', 'connect', 'connecter'];
  const REMOVE_CHIP_KEYWORDS = ['remove', 'delete', 'close', 'clear', 'supprimer', 'retirer', 'fermer'];

  function parseGithubRepoLabel(url) {
    const m = String(url || '').trim().match(GITHUB_URL_RE);
    return m ? `${m[1]}/${m[2].replace(/\.git$/i, '')}` : '';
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
    return (
      editor.closest('input-container, .input-area-container, .text-input-field, form, [class*="input-area"]') ||
      editor.parentElement?.parentElement ||
      editor.parentElement
    );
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

  async function removeAttachedGithubChips(repoLabel = '') {
    const chips = findAttachedGithubChips(repoLabel);
    let removed = 0;

    for (const chip of chips) {
      if (!chip.isConnected) continue;
      const btns = Array.from(chip.querySelectorAll('button, [role="button"]'));
      const removeBtn = btns.find((btn) => {
        if (!isVisible(btn)) return false;
        const label = normalizeText(
          `${btn.getAttribute('aria-label') || ''} ${btn.getAttribute('mattooltip') || ''} ${btn.textContent || ''}`
        );
        if (REMOVE_CHIP_KEYWORDS.some((kw) => label.includes(kw))) return true;
        const icon = btn.querySelector('mat-icon');
        const iconName = sel.getMatIconName(icon);
        return iconName === 'close' || iconName === 'cancel' || iconName === 'delete';
      });

      if (removeBtn) {
        robustClick(removeBtn);
        await waitFor(() => !chip.isConnected, { timeoutMs: 1200, intervalMs: 50 });
        removed += 1;
      }
    }
    return removed;
  }

  function findUploadMenuButton() {
    const composer = findComposerContainer();
    const roots = composer ? [composer, document] : [document];

    for (const scope of roots) {
      const buttons = scope.querySelectorAll('button, [role="button"]');
      for (const btn of buttons) {
        if (sel.isOwnedByExtension(btn) || !isVisible(btn)) continue;
        const label = normalizeText(
          `${btn.getAttribute('aria-label') || ''} ${btn.getAttribute('mattooltip') || ''} ${btn.getAttribute('data-test-id') || ''}`
        );
        if (UPLOAD_BTN_KEYWORDS.some((kw) => label.includes(kw))) {
          return btn;
        }
        const icon = btn.querySelector('mat-icon');
        const iconName = sel.getMatIconName(icon);
        if (scope === composer && (iconName === 'add' || iconName === 'add_circle' || iconName === 'attach_file')) {
          return btn;
        }
      }
    }
    return null;
  }

  function findImportCodeMenuItem() {
    const menus = sel.getOpenOverlayMenus();
    for (const menu of menus) {
      const items = menu.querySelectorAll('button, [role="menuitem"], [role="option"], a, li');
      for (const item of items) {
        if (sel.isOwnedByExtension(item) || !isVisible(item)) continue;
        const text = normalizeText(
          `${item.textContent || ''} ${item.getAttribute('aria-label') || ''} ${item.getAttribute('data-test-id') || ''}`
        );
        if (IMPORT_CODE_KEYWORDS.some((kw) => text.includes(kw))) {
          return item;
        }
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
        buttons.find((btn) => {
          const text = normalizeText(`${btn.textContent || ''} ${btn.getAttribute('aria-label') || ''}`);
          return IMPORT_CONFIRM_KEYWORDS.some((kw) => text === kw || text.startsWith(`${kw} `));
        }) || null;

      if (urlInput && submitBtn) {
        return { dialog: dlg, urlInput, branchInput, submitBtn };
      }
    }
    return null;
  }

  async function runNativeGithubImport({ repoUrl, branch = '' }) {
    const label = parseGithubRepoLabel(repoUrl);
    if (!label) {
      return { ok: false, error: 'Invalid GitHub repository URL.' };
    }

    try {
      await removeAttachedGithubChips(label);

      const uploadBtn = findUploadMenuButton();
      if (!uploadBtn) {
        return { ok: false, error: 'Could not locate Gemini\'s "+" upload button.' };
      }

      robustClick(uploadBtn);

      const importItem = await waitFor(() => findImportCodeMenuItem(), {
        timeoutMs: 2200,
        intervalMs: 45,
      });
      if (!importItem) {
        return { ok: false, error: 'Could not find "Import code / GitHub" in Gemini\'s upload menu.' };
      }

      robustClick(importItem);

      const dlgParts = await waitFor(() => findGithubDialogElements(), {
        timeoutMs: 3200,
        intervalMs: 50,
      });
      if (!dlgParts) {
        return { ok: false, error: 'Gemini\'s GitHub import dialog did not open.' };
      }

      setNativeInputValue(dlgParts.urlInput, repoUrl);
      if (branch && dlgParts.branchInput) {
        setNativeInputValue(dlgParts.branchInput, branch);
      }

      await waitFor(() => !dlgParts.submitBtn.disabled, { timeoutMs: 1200, intervalMs: 40 });
      await sleep(60);

      if (dlgParts.submitBtn.disabled) {
        return { ok: false, error: 'Gemini\'s Import button stayed disabled — check the repository URL.' };
      }

      robustClick(dlgParts.submitBtn);

      await waitFor(() => !dlgParts.dialog.isConnected, { timeoutMs: 5000, intervalMs: 80 });
      return { ok: true, label };
    } catch (err) {
      log('warn', 'GitHub refresh automation failed:', err);
      return { ok: false, error: err?.message || 'Unexpected error during GitHub refresh.' };
    }
  }

  root.githubImport = {
    GITHUB_URL_RE,
    parseGithubRepoLabel,
    findAttachedGithubChips,
    findGithubDialogElements,
    runNativeGithubImport,
  };
})();
