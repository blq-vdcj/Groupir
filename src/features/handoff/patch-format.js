(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { slugify, selectTurnsForScope } = root.handoff;

  const PATCH_PREPARE_PROMPT = [
    'Please synthesize ONLY our final agreed code changes into one clean, auditable Antigravity Patch in Markdown.',
    'Discard all earlier rejected drafts and follow this exact structure:',
    '',
    '## Summary & Rationale',
    '- Brief explanation of what changes and why.',
    '',
    '## Affected Files',
    '- List each repository-relative path (e.g. `src/path/to/file.js`).',
    '',
    '## Proposed Changes',
    '- For each file, provide either a unified `diff` block or a fenced code block headed by `### File: <relative/path>` with exact code.',
    '',
    '## Risks & Verification',
    '- Edge cases, security notes, and how to verify the change.',
  ].join('\n');

  function yamlQuote(str) {
    const clean = String(str || '').replace(/[\r\n]+/g, ' ').trim();
    if (!clean) return '""';
    return /[:#"'[\]{},&*?|>!%@`]/.test(clean) ? JSON.stringify(clean) : clean;
  }

  function formatTimestampSlug(date = new Date()) {
    const pad = (n) => String(n).padStart(2, '0');
    return [
      date.getUTCFullYear(),
      pad(date.getUTCMonth() + 1),
      pad(date.getUTCDate()),
      '-',
      pad(date.getUTCHours()),
      pad(date.getUTCMinutes()),
    ].join('');
  }

  function buildPatchFilename({ title = 'gemini-chat', githubLink = null } = {}) {
    const repoPart = githubLink?.label ? slugify(githubLink.label, 'repo') : slugify(title, 'gemini-chat');
    return `groupir-patch-${repoPart}-${formatTimestampSlug()}.md`;
  }

  function buildPatchMarkdown({
    title = 'Gemini conversation',
    url = '',
    folderPath = '',
    folderInstructions = '',
    turns = [],
    scope = 'final',
    selectedIndices = null,
    includeInstructions = true,
    githubLink = null,
  }) {
    const chosen = selectTurnsForScope(turns, scope, selectedIndices);
    const fm = [
      '---',
      'format: groupir-antigravity-patch',
      'schema_version: 1',
      'source: gemini-chat',
    ];

    if (githubLink?.label) fm.push(`repo: ${yamlQuote(githubLink.label)}`);
    if (githubLink?.repoUrl) fm.push(`repo_url: ${yamlQuote(githubLink.repoUrl)}`);
    if (githubLink?.branch) fm.push(`branch: ${yamlQuote(githubLink.branch)}`);
    if (githubLink?.lastSha) fm.push(`base_sha: ${yamlQuote(githubLink.lastSha)}`);
    if (folderPath) fm.push(`folder: ${yamlQuote(folderPath)}`);
    if (url && /^https:\/\/gemini\.google\.com\//i.test(url)) fm.push(`chat_url: ${yamlQuote(url)}`);
    fm.push(`exported_at: ${new Date().toISOString()}`);
    fm.push('---', '');

    const lines = [...fm, `# Antigravity Patch: ${title}`, ''];

    if (includeInstructions && folderInstructions && folderInstructions.trim()) {
      lines.push('## Folder Context & Constraints', '', folderInstructions.trim(), '');
    }

    if (chosen.length === 0) {
      lines.push('_(No messages selected.)_');
      return lines.join('\n');
    }

    if (chosen.length === 1 && chosen[0].role === 'model') {
      lines.push(chosen[0].markdown);
      return lines.join('\n').trim();
    }

    lines.push('## Selected Conversation Context', '');
    for (const turn of chosen) {
      const heading = turn.role === 'user' ? '### User' : '### Gemini';
      lines.push(heading, '', turn.markdown, '');
    }
    return lines.join('\n').trim();
  }

  root.handoff = Object.assign(root.handoff || {}, {
    PATCH_PREPARE_PROMPT,
    buildPatchFilename,
    buildPatchMarkdown,
  });
})();
