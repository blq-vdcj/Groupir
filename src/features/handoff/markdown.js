(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const MAX_IMPORT_BYTES = 256 * 1024; // 256 KB safety cap for Markdown files
  const MAX_INSTRUCTIONS_LEN = 4000;

  const CONSOLIDATE_PROMPT =
    'Please synthesize our final agreed plan/specification into one clean, self-contained Markdown brief ready for implementation. Keep only the final decisions, requirements, and code snippets — discard all earlier rejected drafts.';

  function slugify(str, fallback = 'untitled') {
    const clean = String(str || '')
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48);
    return clean || fallback;
  }

  function estimateTokens(text) {
    const len = String(text || '').length;
    if (len === 0) return 0;
    return Math.max(1, Math.round(len / 4));
  }

  function formatByteSize(text) {
    const bytes = new TextEncoder().encode(String(text || '')).length;
    if (bytes < 1024) return `${bytes} B`;
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  function selectTurnsForScope(turns, scope, selectedIndices) {
    if (!Array.isArray(turns) || turns.length === 0) return [];

    if (scope === 'final') {
      for (let i = turns.length - 1; i >= 0; i -= 1) {
        if (turns[i].role === 'model') return [turns[i]];
      }
      return [turns[turns.length - 1]];
    }

    if (scope === 'last-exchange') {
      let lastModelIdx = -1;
      for (let i = turns.length - 1; i >= 0; i -= 1) {
        if (turns[i].role === 'model') {
          lastModelIdx = i;
          break;
        }
      }
      if (lastModelIdx === -1) return [turns[turns.length - 1]];
      if (lastModelIdx > 0 && turns[lastModelIdx - 1].role === 'user') {
        return [turns[lastModelIdx - 1], turns[lastModelIdx]];
      }
      return [turns[lastModelIdx]];
    }

    if (scope === 'pick') {
      const set = selectedIndices instanceof Set ? selectedIndices : new Set(selectedIndices || []);
      return turns.filter((t) => set.has(t.index));
    }

    return turns;
  }

  function buildHandoffMarkdown({
    title = 'Gemini conversation',
    url = '',
    folderPath = '',
    folderInstructions = '',
    turns = [],
    scope = 'final',
    selectedIndices = null,
    includeInstructions = true,
  }) {
    const chosen = selectTurnsForScope(turns, scope, selectedIndices);
    const lines = [`# Handoff: ${title}`, ''];

    const meta = [];
    if (folderPath) meta.push(`- **Folder**: ${folderPath}`);
    if (url && /^https:\/\/gemini\.google\.com\//i.test(url)) meta.push(`- **Source**: ${url}`);
    meta.push(`- **Exported**: ${new Date().toISOString().slice(0, 10)}`);
    lines.push(...meta, '');

    if (includeInstructions && folderInstructions && folderInstructions.trim()) {
      lines.push('## Context & Constraints', '', folderInstructions.trim(), '');
    }

    if (chosen.length === 0) {
      lines.push('_(No messages selected.)_');
      return lines.join('\n');
    }

    if (chosen.length === 1 && chosen[0].role === 'model') {
      lines.push('## Final Specification / Brief', '', chosen[0].markdown);
      return lines.join('\n').trim();
    }

    lines.push('## Selected Conversation Context', '');
    for (const turn of chosen) {
      const heading = turn.role === 'user' ? '### User' : '### Gemini';
      lines.push(heading, '', turn.markdown, '');
    }
    return lines.join('\n').trim();
  }

  function yamlEscape(str) {
    const clean = String(str || '').replace(/[\r\n]+/g, ' ').trim();
    if (!clean) return '""';
    return /[:#"'[\]{},&*?|>!%@`]/.test(clean) ? JSON.stringify(clean) : clean;
  }

  function buildRuleMarkdown({ folderName = 'Folder', folderPath = '', instructions = '' }) {
    const desc = `Rules exported from Groupir folder "${folderPath || folderName}"`;
    return [
      '---',
      `description: ${yamlEscape(desc)}`,
      '---',
      '',
      `# ${folderName}`,
      '',
      String(instructions || '').trim(),
      '',
    ].join('\n');
  }

  function buildSkillMarkdown({ folderName = 'Folder', folderPath = '', instructions = '' }) {
    const slug = slugify(folderName, 'groupir-skill');
    const desc = `Workflow instructions exported from Groupir folder "${folderPath || folderName}".`;
    return [
      '---',
      `name: ${slug}`,
      `description: ${yamlEscape(desc)}`,
      '---',
      '',
      `# ${folderName}`,
      '',
      String(instructions || '').trim(),
      '',
    ].join('\n');
  }

  // Safely parses a local Markdown Rule or SKILL.md file (strips optional YAML frontmatter)
  function parseMarkdownInstructionFile(rawText) {
    if (typeof rawText !== 'string' || !rawText.trim()) {
      return { ok: false, error: 'Selected Markdown file is empty.' };
    }
    const bytes = new TextEncoder().encode(rawText).length;
    if (bytes > MAX_IMPORT_BYTES) {
      return { ok: false, error: 'Markdown file exceeds the 256 KB safety limit.' };
    }

    let body = rawText.replace(/\r\n/g, '\n').trim();
    let name = '';

    const fmMatch = body.match(/^---\n([\s\S]*?)\n---\s*/);
    if (fmMatch) {
      const fmBlock = fmMatch[1];
      const nameMatch = fmBlock.match(/^name:\s*(.+)$/m);
      if (nameMatch) name = nameMatch[1].trim().replace(/^["']|["']$/g, '');
      body = body.slice(fmMatch[0].length).trim();
    }

    if (!body) {
      return { ok: false, error: 'No instruction text found after frontmatter.' };
    }

    const truncated = body.length > MAX_INSTRUCTIONS_LEN;
    return {
      ok: true,
      name,
      body: body.slice(0, MAX_INSTRUCTIONS_LEN).trim(),
      truncated,
    };
  }

  function downloadTextFile(filename, text, mimeType = 'text/markdown;charset=utf-8') {
    const blob = new Blob([text], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  root.handoff = Object.assign(root.handoff || {}, {
    CONSOLIDATE_PROMPT,
    slugify,
    estimateTokens,
    formatByteSize,
    selectTurnsForScope,
    buildHandoffMarkdown,
    buildRuleMarkdown,
    buildSkillMarkdown,
    parseMarkdownInstructionFile,
    downloadTextFile,
  });
})();
