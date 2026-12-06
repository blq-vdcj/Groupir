(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const api = root.extApi || (typeof browser !== 'undefined' ? browser : chrome);
  const { GITHUB_URL_RE, attachTextFileToPrompt } = root.githubImport;

  async function tryDirectCodebaseImport(link, { preferDiff = false } = {}) {
    if (!api?.runtime?.sendMessage) return { ok: false, reason: 'no_runtime' };
    const match = String(link?.repoUrl || '').match(GITHUB_URL_RE);
    if (!match) return { ok: false, reason: 'invalid_repo' };
    const owner = match[1];
    const repo = match[2].replace(/\.git$/i, '');

    const targets = preferDiff ? ['DIFF.md', 'CODEBASE.md'] : ['CODEBASE.md'];
    let resp = null;
    for (const targetFile of targets) {
      try {
        resp = await api.runtime.sendMessage({
          type: 'RGI_GITHUB_FETCH_CODEBASE',
          owner,
          repo,
          branch: link.branch || 'gemini',
          targetFile,
        });
      } catch {
        return { ok: false, reason: 'runtime_error' };
      }
      if (resp && resp.ok && resp.markdown) break;
      if (resp?.reason !== 'not_found') break;
    }

    if (!resp || !resp.ok || !resp.markdown) {
      return { ok: false, reason: resp?.reason || 'fetch_failed', error: resp?.error || '' };
    }

    const filename = resp.filename || 'CODEBASE.md';
    const attached = await attachTextFileToPrompt({
      filename,
      content: resp.markdown,
    });
    if (attached.ok) {
      return {
        ok: true,
        mode: 'attached',
        isDiff: filename === 'DIFF.md',
        filename,
        fileCount: attached.fileCount || 1,
        kb: Math.max(1, Math.round((resp.byteLength || 0) / 1024)),
      };
    }

    if (root.handoff?.downloadTextFile) {
      const parts =
        Array.isArray(attached.chunks) && attached.chunks.length
          ? attached.chunks
          : [{ filename, content: resp.markdown }];
      for (const part of parts) {
        root.handoff.downloadTextFile(part.filename, part.content);
      }
      return {
        ok: true,
        mode: 'downloaded',
        isDiff: filename === 'DIFF.md',
        filename,
        fileCount: parts.length,
        kb: Math.max(1, Math.round((resp.byteLength || 0) / 1024)),
      };
    }

    return { ok: false, reason: 'attach_failed', error: attached.error || '' };
  }

  root.githubRefresh = Object.assign(root.githubRefresh || {}, {
    tryDirectCodebaseImport,
  });
})();
