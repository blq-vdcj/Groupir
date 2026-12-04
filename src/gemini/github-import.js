(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { sleep, waitFor, normalizeText, isVisible, simulateHover, robustClick, log } = root.dom;
  const sel = root.selectors;
  const {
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
  } = root.githubImport;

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

  function isSubmitReady(btn) {
    return Boolean(
      btn &&
        btn.isConnected &&
        !btn.disabled &&
        btn.getAttribute('aria-disabled') !== 'true' &&
        !btn.classList.contains('mat-mdc-button-disabled')
    );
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

  root.githubImport = Object.assign(root.githubImport || {}, {
    runNativeGithubImport,
  });
})();
