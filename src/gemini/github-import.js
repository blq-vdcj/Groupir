(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { sleep, waitFor, normalizeText, isVisible, simulateHover, robustClick, log } = root.dom;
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
    "plus d'importations",
    'plus d’importations',
    'plus d importations',
    'more imports',
    'more uploads',
    'more options',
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
    const editor = sel.findPromptEditor();
    const composer = findComposerContainer();

    // Strategy 1: Known upload button selectors & multilingual labels inside the composer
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
        if (UPLOAD_BTN_KEYWORDS.some((kw) => label.includes(kw))) {
          return btn;
        }
        const icon = btn.querySelector('mat-icon');
        const iconName = sel.getMatIconName(icon);
        if (iconName === 'add' || iconName === 'add_circle' || iconName === 'add_2' || iconName === 'attach_file') {
          return btn;
        }
      }

      // Strategy 2: Geometric fallback — the "+" button sitting directly to the left of the prompt editor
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

    // Strategy 3: Global fallback for uploader component outside detected composer wrapper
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
        if (keywords.some((kw) => text.includes(kw))) {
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

      // Wait for either "Import code" directly OR "More imports / Plus d'importations" submenu trigger
      const firstHit = await waitFor(
        () => {
          const direct = findMenuItemByKeywords(IMPORT_CODE_KEYWORDS);
          if (direct) return { kind: 'direct', el: direct };
          const more = findMenuItemByKeywords(MORE_IMPORTS_KEYWORDS);
          if (more) return { kind: 'more', el: more };
          return null;
        },
        { timeoutMs: 2200, intervalMs: 45 }
      );

      if (!firstHit) {
        return { ok: false, error: 'Could not find "Import code" in Gemini\'s upload menu.' };
      }

      let importItem = firstHit.kind === 'direct' ? firstHit.el : null;

      if (!importItem && firstHit.kind === 'more') {
        simulateHover([firstHit.el]);
        await sleep(80);
        robustClick(firstHit.el);
        importItem = await waitFor(() => findMenuItemByKeywords(IMPORT_CODE_KEYWORDS), {
          timeoutMs: 2200,
          intervalMs: 45,
        });
      }

      if (!importItem) {
        return { ok: false, error: 'Could not find "Import code" inside "More imports" submenu.' };
      }

      robustClick(importItem);

      const dlgParts = await waitFor(() => findGithubDialogElements(), {
        timeoutMs: 3200,
        intervalMs: 50,
      });
      if (!dlgParts) {
        return { ok: false, error: 'Gemini\'s GitHub import dialog did not open.' };
      }

      if (branch && dlgParts.branchInput) {
        setNativeInputValue(dlgParts.urlInput, repoUrl);
        setNativeInputValue(dlgParts.branchInput, branch);
      } else {
        setNativeInputValue(dlgParts.urlInput, formatImportUrl(repoUrl, branch));
      }

      const isSubmitReady = (btn) =>
        Boolean(
          btn &&
            btn.isConnected &&
            !btn.disabled &&
            btn.getAttribute('aria-disabled') !== 'true' &&
            !btn.classList.contains('mat-mdc-button-disabled')
        );

      const readyBtn = await waitFor(
        () => {
          const fresh = findGithubDialogElements();
          if (fresh && isSubmitReady(fresh.submitBtn)) return fresh.submitBtn;
          return isSubmitReady(dlgParts.submitBtn) ? dlgParts.submitBtn : null;
        },
        { timeoutMs: 3000, intervalMs: 50 }
      );

      if (!readyBtn) {
        return { ok: false, error: 'Gemini\'s Import button stayed disabled — check the repository URL.' };
      }

      await sleep(140);
      robustClick(readyBtn);

      let closed = await waitFor(() => !dlgParts.dialog.isConnected, {
        timeoutMs: 1200,
        intervalMs: 60,
      });

      // Retry once if Angular needed an extra tick after async URL validation
      if (!closed) {
        const fresh = findGithubDialogElements();
        const retryBtn = fresh?.submitBtn || readyBtn;
        if (retryBtn && retryBtn.isConnected) {
          retryBtn.focus();
          robustClick(retryBtn);
        }
        if (dlgParts.urlInput && dlgParts.urlInput.isConnected) {
          dlgParts.urlInput.dispatchEvent(
            new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true })
          );
        }
        closed = await waitFor(() => !dlgParts.dialog.isConnected, {
          timeoutMs: 5000,
          intervalMs: 80,
        });
      }

      if (!closed) {
        return { ok: false, error: 'Gemini\'s Import dialog did not close — click Importer manually.' };
      }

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
