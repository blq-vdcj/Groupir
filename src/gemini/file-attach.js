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
    const scope = findPromptDropZone();
    if (!scope) return [];

    const candidates = scope.querySelectorAll(
      'file-preview, uploader-file-preview, [class*="file-preview"], [class*="attachment"], mat-chip, mat-chip-row'
    );
    const hits = [];
    for (const node of candidates) {
      if (sel.isOwnedByExtension(node) || !isVisible(node)) continue;
      const text = normalizeText(
        `${node.textContent || ''} ${node.getAttribute('aria-label') || ''} ${node.getAttribute('title') || ''}`
      );
      if (!text) continue;
      if (!frag || text.includes(frag)) hits.push(node);
    }
    return hits;
  }

  async function removePreviousFileChips(matchName) {
    const frag = normalizeText(String(matchName || '').replace(/\.md$/i, ''));
    if (!frag) return 0;
    const chips = findAttachedFileChips(frag);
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

  const MAX_CHUNK_BYTES = 130 * 1024; // Stay safely below Gemini's ~150 KB per-file truncation cap

  function utf8Len(str) {
    return new TextEncoder().encode(String(str || '')).length;
  }

  function splitMarkdownIntoChunks(filename, content, maxBytes = MAX_CHUNK_BYTES) {
    const text = String(content || '');
    if (utf8Len(text) <= maxBytes) {
      return [{ filename, content: text }];
    }

    const dotIdx = filename.lastIndexOf('.');
    const stem = dotIdx > 0 ? filename.slice(0, dotIdx) : filename;
    const ext = dotIdx > 0 ? filename.slice(dotIdx) : '.md';

    const splitLargeSection = (sec) => {
      if (utf8Len(sec) <= maxBytes) return [sec];
      const parts = [];
      let buf = '', bufBytes = 0;
      for (const line of sec.split('\n')) {
        const next = buf ? `\n${line}` : line, nb = utf8Len(next);
        if (buf && bufBytes + nb > maxBytes) { parts.push(buf); buf = line; bufBytes = utf8Len(line); }
        else { buf += next; bufBytes += nb; }
      }
      if (buf) parts.push(buf);
      return parts;
    };
    const sections = text.split(/\n(?=### File: )/).flatMap(splitLargeSection);
    const rawChunks = [];
    let current = '', currentBytes = 0;
    for (const sec of sections) {
      const piece = current ? `\n${sec}` : sec, pieceBytes = utf8Len(piece);
      if (current && currentBytes + pieceBytes > maxBytes) {
        rawChunks.push(current.trimEnd() + '\n');
        current = sec;
        currentBytes = utf8Len(sec);
      } else { current += piece; currentBytes += pieceBytes; }
    }
    if (current.trim()) rawChunks.push(current.trimEnd() + '\n');

    const total = rawChunks.length;
    return rawChunks.map((body, idx) => {
      const partNum = idx + 1;
      const prefix = idx === 0 ? '' : `# ${stem} (Part ${partNum}/${total})\n\n`;
      return {
        filename: `${stem}-${partNum}${ext}`,
        content: `${prefix}${body}`,
      };
    });
  }

  function buildPageFilesDataTransfer(files, mimeType) {
    const pageWin = window.wrappedJSObject || window;
    const FileCtor = pageWin.File || File;
    const DtCtor = pageWin.DataTransfer || DataTransfer;
    const dt = new DtCtor();
    const now = Date.now();
    for (const entry of files) {
      const parts = typeof cloneInto === 'function' ? cloneInto([entry.content], pageWin) : [entry.content];
      const opts =
        typeof cloneInto === 'function'
          ? cloneInto({ type: mimeType, lastModified: now }, pageWin)
          : { type: mimeType, lastModified: now };
      dt.items.add(new FileCtor(parts, entry.filename, opts));
    }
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
    rawTarget.dispatchEvent(new EventCtor(type, init));
  }

  function tryFileInputAttach({ pageWin, dt }) {
    const inputs = Array.from(document.querySelectorAll('input[type="file"]')).filter((inp) => {
      if (sel.isOwnedByExtension(inp) || inp.disabled) return false;
      const accept = String(inp.getAttribute('accept') || '').trim().toLowerCase();
      if (accept && /^(?:image|audio|video)\//i.test(accept) && !accept.includes('text') && !accept.includes('.md') && !accept.includes('*/*')) {
        return false;
      }
      return true;
    });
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

  async function waitForAttachedChip(filename, beforeAnyCount, timeoutMs = 2000) {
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

  async function attachTextFileToPrompt({ filename, content, mimeType = 'text/markdown' }) {
    const editor = sel.findPromptEditor();
    const dropZone = findPromptDropZone();
    if (!editor || !dropZone) {
      return { ok: false, error: 'Could not locate Gemini\'s prompt editor.' };
    }

    const chunks = splitMarkdownIntoChunks(filename, content);

    try {
      await removePreviousFileChips(filename);
      const beforeAnyCount = findAttachedFileChips('').length;
      const firstFile = chunks[0].filename;

      const dropTargets = [dropZone, document.body].filter(Boolean);
      for (const target of dropTargets) {
        const dropBundle = buildPageFilesDataTransfer(chunks, mimeType);
        dispatchPageEvent(target, 'dragenter', 'drop', dropBundle);
        dispatchPageEvent(target, 'dragover', 'drop', dropBundle);
        dispatchPageEvent(target, 'drop', 'drop', dropBundle);
        if (await waitForAttachedChip(firstFile, beforeAnyCount, 1200)) {
          return { ok: true, method: 'drop', fileCount: chunks.length, chunks };
        }
      }

      editor.focus();
      const pasteBundle = buildPageFilesDataTransfer(chunks, mimeType);
      dispatchPageEvent(editor, 'paste', 'paste', pasteBundle);
      if (await waitForAttachedChip(firstFile, beforeAnyCount, 1400)) {
        return { ok: true, method: 'paste', fileCount: chunks.length, chunks };
      }

      const inputBundle = buildPageFilesDataTransfer(chunks, mimeType);
      if (tryFileInputAttach(inputBundle)) {
        await sleep(120);
        if (await waitForAttachedChip(firstFile, beforeAnyCount, 1600)) {
          return { ok: true, method: 'file-input', fileCount: chunks.length, chunks };
        }
      }

      return { ok: false, error: 'Gemini did not accept the attached files.', chunks };
    } catch (err) {
      log('warn', 'Direct Markdown attachment failed:', err);
      return { ok: false, error: err?.message || 'File attachment failed.', chunks };
    }
  }

  root.githubImport = Object.assign(root.githubImport || {}, {
    splitMarkdownIntoChunks,
    attachTextFileToPrompt,
  });
})();
