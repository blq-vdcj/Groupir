(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { sleep, waitFor, normalizeText, isVisible, robustClick, log } = root.dom;
  const sel = root.selectors;
  const { REMOVE_CHIP_KEYWORDS } = root.githubImport;

  function findPromptDropZone() {
    const editor = sel.findPromptEditor();
    if (!editor) return null;
    return (
      editor.closest('input-area-v2, .input-area, .text-input-field, form, [class*="input-area"]') ||
      editor.parentElement ||
      editor
    );
  }

  function findAttachedFileChips(matchFragment = '') {
    const frag = normalizeText(matchFragment);
    const zone = findPromptDropZone();
    const scope = zone?.parentElement || document.body;
    if (!scope) return [];

    const candidates = scope.querySelectorAll(
      'file-preview, uploader-file-preview, [class*="file-preview"], [class*="attachment"], [class*="chip"], mat-chip, mat-chip-row'
    );
    const hits = [];
    for (const node of candidates) {
      if (sel.isOwnedByExtension(node) || !isVisible(node)) continue;
      const text = normalizeText(
        `${node.textContent || ''} ${node.getAttribute('aria-label') || ''} ${node.getAttribute('title') || ''}`
      );
      if (!text) continue;
      if (!frag || text.includes(frag)) {
        hits.push(node);
      }
    }
    return hits;
  }

  async function removePreviousSnapshotChips(repoName) {
    const cleanRepo = normalizeText(String(repoName || '').replace(/[^a-zA-Z0-9._-]+/g, '-'));
    if (!cleanRepo) return 0;

    const chips = findAttachedFileChips(cleanRepo).filter((chip) => {
      const txt = normalizeText(`${chip.textContent || ''} ${chip.getAttribute('title') || ''}`);
      return txt.includes('.md') || txt.includes(cleanRepo);
    });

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
        const iconName = sel.getMatIconName(btn.querySelector('mat-icon'));
        return iconName === 'close' || iconName === 'cancel' || iconName === 'delete';
      });
      if (removeBtn) {
        robustClick(removeBtn);
        await waitFor(() => !chip.isConnected, { timeoutMs: 1000, intervalMs: 50 });
        removed += 1;
      }
    }
    return removed;
  }

  function buildFileDataTransfer(filename, content, mimeType) {
    const dt = new DataTransfer();
    const file = new File([content], filename, { type: mimeType, lastModified: Date.now() });
    dt.items.add(file);
    return dt;
  }

  function tryFileInputAttach(dt) {
    const inputs = Array.from(document.querySelectorAll('input[type="file"]')).filter(
      (inp) => !sel.isOwnedByExtension(inp) && !inp.disabled
    );
    for (const input of inputs) {
      try {
        input.files = dt.files;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
        return true;
      } catch {
        // Try next input
      }
    }
    return false;
  }

  async function waitForAttachedChip(filename, beforeCount, timeoutMs = 2400) {
    const baseFrag = normalizeText(filename.replace(/\.md$/i, ''));
    return waitFor(
      () => {
        if (findAttachedFileChips(baseFrag).length > 0) return true;
        if (findAttachedFileChips('.md').length > beforeCount) return true;
        return false;
      },
      { timeoutMs, intervalMs: 70 }
    );
  }

  async function attachTextFileToPrompt({ filename, content, repoName = '', mimeType = 'text/markdown' }) {
    const editor = sel.findPromptEditor();
    const dropZone = findPromptDropZone();
    if (!editor || !dropZone) {
      return { ok: false, error: 'Could not locate Gemini\'s prompt editor.' };
    }

    try {
      await removePreviousSnapshotChips(repoName || filename);
      const beforeMdCount = findAttachedFileChips('.md').length;

      // Strategy 1: Clipboard paste event on the prompt editor
      editor.focus();
      const pasteDt = buildFileDataTransfer(filename, content, mimeType);
      const pasteEvent = new ClipboardEvent('paste', {
        bubbles: true,
        cancelable: true,
        clipboardData: pasteDt,
      });
      editor.dispatchEvent(pasteEvent);

      if (await waitForAttachedChip(filename, beforeMdCount, 1400)) {
        return { ok: true, method: 'paste' };
      }

      // Strategy 2: Drag-and-drop event on Gemini's composer dropzone
      const dropDt = buildFileDataTransfer(filename, content, mimeType);
      dropZone.dispatchEvent(new DragEvent('dragenter', { bubbles: true, cancelable: true, dataTransfer: dropDt }));
      dropZone.dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: dropDt }));
      dropZone.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dropDt }));

      if (await waitForAttachedChip(filename, beforeMdCount, 1600)) {
        return { ok: true, method: 'drop' };
      }

      // Strategy 3: Hidden <input type="file"> fallback
      const inputDt = buildFileDataTransfer(filename, content, mimeType);
      if (tryFileInputAttach(inputDt)) {
        await sleep(120);
        if (await waitForAttachedChip(filename, beforeMdCount, 1800)) {
          return { ok: true, method: 'file-input' };
        }
      }

      return { ok: false, error: 'Gemini did not accept the attached Markdown file.' };
    } catch (err) {
      log('warn', 'Direct Markdown attachment failed:', err);
      return { ok: false, error: err?.message || 'File attachment failed.' };
    }
  }

  root.githubImport = Object.assign(root.githubImport || {}, {
    attachTextFileToPrompt,
  });
})();
