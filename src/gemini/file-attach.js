(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { sleep, waitFor, normalizeText, isVisible, robustClick, log } = root.dom;
  const sel = root.selectors;
  const { REMOVE_CHIP_KEYWORDS } = root.githubImport;

  function findPromptDropZone() {
    const xapZone = document.querySelector('[xapfileselectordropzone], [class*="dropzone"], [class*="drop-zone"]');
    if (xapZone && !sel.isOwnedByExtension(xapZone)) return xapZone;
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

  function buildPageFileDataTransfer(filename, content, mimeType) {
    const pageWin = window.wrappedJSObject || window;
    const FileCtor = pageWin.File || File;
    const DtCtor = pageWin.DataTransfer || DataTransfer;
    const parts = typeof cloneInto === 'function' ? cloneInto([content], pageWin) : [content];
    const opts =
      typeof cloneInto === 'function'
        ? cloneInto({ type: mimeType, lastModified: Date.now() }, pageWin)
        : { type: mimeType, lastModified: Date.now() };
    const dt = new DtCtor();
    const file = new FileCtor(parts, filename, opts);
    dt.items.add(file);
    return { pageWin, dt };
  }

  function dispatchPageEvent(target, type, kind, { pageWin, dt }) {
    const rawTarget = target.wrappedJSObject || target;
    const EventCtor = kind === 'paste' ? pageWin.ClipboardEvent || ClipboardEvent : pageWin.DragEvent || DragEvent;
    const init = pageWin.Object ? new pageWin.Object() : {};
    init.bubbles = true;
    init.cancelable = true;
    if (kind === 'paste') {
      init.clipboardData = dt;
    } else {
      init.dataTransfer = dt;
    }
    const ev = new EventCtor(type, init);
    rawTarget.dispatchEvent(ev);
  }

  function tryFileInputAttach({ pageWin, dt }) {
    const inputs = Array.from(document.querySelectorAll('input[type="file"]')).filter(
      (inp) => !sel.isOwnedByExtension(inp) && !inp.disabled
    );
    const EventCtor = pageWin.Event || Event;
    for (const input of inputs) {
      try {
        const rawInput = input.wrappedJSObject || input;
        rawInput.files = dt.files;
        const evInit = pageWin.Object ? new pageWin.Object() : {};
        evInit.bubbles = true;
        rawInput.dispatchEvent(new EventCtor('input', evInit));
        rawInput.dispatchEvent(new EventCtor('change', evInit));
        return true;
      } catch {
        // Try next input
      }
    }
    return false;
  }

  async function waitForAttachedChip(filename, beforeAnyCount, timeoutMs = 2400) {
    const baseFrag = normalizeText(filename.replace(/\.md$/i, '')).slice(0, 10);
    return waitFor(
      () => {
        if (baseFrag && findAttachedFileChips(baseFrag).length > 0) return true;
        if (findAttachedFileChips('').length > beforeAnyCount) return true;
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
      const beforeAnyCount = findAttachedFileChips('').length;

      // Strategy 1: Page-realm Drag-and-drop on Gemini's dropzone
      const dropBundle = buildPageFileDataTransfer(filename, content, mimeType);
      dispatchPageEvent(dropZone, 'dragenter', 'drop', dropBundle);
      dispatchPageEvent(dropZone, 'dragover', 'drop', dropBundle);
      dispatchPageEvent(dropZone, 'drop', 'drop', dropBundle);

      if (await waitForAttachedChip(filename, beforeAnyCount, 1500)) {
        return { ok: true, method: 'drop' };
      }

      // Strategy 2: Page-realm Clipboard paste on the prompt editor
      editor.focus();
      const pasteBundle = buildPageFileDataTransfer(filename, content, mimeType);
      dispatchPageEvent(editor, 'paste', 'paste', pasteBundle);

      if (await waitForAttachedChip(filename, beforeAnyCount, 1500)) {
        return { ok: true, method: 'paste' };
      }

      // Strategy 3: Hidden <input type="file"> fallback
      const inputBundle = buildPageFileDataTransfer(filename, content, mimeType);
      if (tryFileInputAttach(inputBundle)) {
        await sleep(120);
        if (await waitForAttachedChip(filename, beforeAnyCount, 1800)) {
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
