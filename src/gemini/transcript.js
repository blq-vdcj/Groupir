(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { isOwnedByExtension, getCurrentConversationInfo, findConversationById, findPromptEditor } =
    root.selectors;

  const SKIP_TAGS = new Set([
    'BUTTON',
    'SVG',
    'MAT-ICON',
    'SCRIPT',
    'STYLE',
    'NOSCRIPT',
    'TEMPLATE',
    'MAT-RIPPLE',
  ]);

  const SKIP_SELECTOR =
    '[data-rgi-owned="true"], [aria-hidden="true"], .code-block-decoration, .buttons, .response-footer, .action-buttons, .feedback-buttons, .tts-button, .source-inline-chip-container, model-thoughts, .thoughts-container';

  function detectCodeLanguage(node) {
    const codeEl = node.matches('code') ? node : node.querySelector('code');
    const cls = `${node.className || ''} ${codeEl?.className || ''}`;
    const langMatch = cls.match(/\blanguage-([a-z0-9_+#.-]+)\b/i);
    if (langMatch) return langMatch[1].toLowerCase();

    const block = node.closest('code-block, .code-block');
    if (block) {
      const header = block.querySelector('.code-block-decoration span, .header-label, [data-test-id="code-language"]');
      const label = (header?.textContent || '').trim().toLowerCase();
      if (label && /^[a-z0-9_+#.-]{1,20}$/.test(label)) return label;
    }
    return '';
  }

  function serializeTable(tableEl) {
    const rows = Array.from(tableEl.querySelectorAll('tr'));
    if (rows.length === 0) return '';
    const matrix = rows.map((tr) =>
      Array.from(tr.querySelectorAll('th, td')).map((cell) =>
        serializeChildren(cell, { inline: true }).replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim()
      )
    );
    const colCount = Math.max(...matrix.map((r) => r.length), 0);
    if (colCount === 0) return '';
    const pad = (row) => Array.from({ length: colCount }, (_, i) => row[i] || '');
    const header = pad(matrix[0]);
    const sep = header.map(() => '---');
    const body = matrix.slice(1).map(pad);
    const lines = [
      `| ${header.join(' | ')} |`,
      `| ${sep.join(' | ')} |`,
      ...body.map((r) => `| ${r.join(' | ')} |`),
    ];
    return `\n\n${lines.join('\n')}\n\n`;
  }

  function serializeList(listEl, ordered, depth) {
    const items = Array.from(listEl.children).filter((c) => c.tagName === 'LI');
    if (items.length === 0) return '';
    const indent = '  '.repeat(depth);
    const lines = items.map((li, idx) => {
      const marker = ordered ? `${idx + 1}. ` : '- ';
      const content = serializeChildren(li, { listDepth: depth + 1 }).trim();
      return `${indent}${marker}${content.replace(/\n{2,}/g, `\n${indent}  `)}`;
    });
    return `\n\n${lines.join('\n')}\n\n`;
  }

  function serializeNode(node, ctx = {}) {
    if (!node) return '';
    if (node.nodeType === Node.TEXT_NODE) {
      return node.nodeValue || '';
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    if (SKIP_TAGS.has(node.tagName) || isOwnedByExtension(node)) return '';
    if (node.matches && node.matches(SKIP_SELECTOR)) return '';

    const tag = node.tagName;

    if (tag === 'PRE') {
      const codeEl = node.querySelector('code') || node;
      const rawCode = (codeEl.textContent || '').replace(/\r\n/g, '\n').replace(/\n+$/, '');
      const lang = detectCodeLanguage(node);
      const fence = rawCode.includes('```') ? '~~~~' : '```';
      return `\n\n${fence}${lang}\n${rawCode}\n${fence}\n\n`;
    }

    if (tag === 'CODE') {
      if (node.closest('pre')) return node.textContent || '';
      const raw = (node.textContent || '').replace(/\r?\n/g, ' ');
      return raw.includes('`') ? `\`\` ${raw} \`\`` : `\`${raw}\``;
    }

    if (/^H[1-6]$/.test(tag)) {
      const level = Number(tag[1]);
      const text = serializeChildren(node, { inline: true }).trim();
      return text ? `\n\n${'#'.repeat(level)} ${text}\n\n` : '';
    }

    if (tag === 'BR') return '\n';
    if (tag === 'HR') return '\n\n---\n\n';
    if (tag === 'STRONG' || tag === 'B') {
      const inner = serializeChildren(node, ctx).trim();
      return inner ? `**${inner}**` : '';
    }
    if (tag === 'EM' || tag === 'I') {
      const inner = serializeChildren(node, ctx).trim();
      return inner ? `*${inner}*` : '';
    }
    if (tag === 'A') {
      const inner = serializeChildren(node, { inline: true }).trim();
      const href = node.getAttribute('href') || '';
      if (inner && /^https?:\/\//i.test(href)) {
        return `[${inner}](${href})`;
      }
      return inner;
    }
    if (tag === 'BLOCKQUOTE') {
      const inner = serializeChildren(node, ctx).trim();
      if (!inner) return '';
      return `\n\n${inner
        .split('\n')
        .map((line) => `> ${line}`)
        .join('\n')}\n\n`;
    }
    if (tag === 'UL') return serializeList(node, false, ctx.listDepth || 0);
    if (tag === 'OL') return serializeList(node, true, ctx.listDepth || 0);
    if (tag === 'TABLE') return serializeTable(node);
    if (tag === 'P') {
      const inner = serializeChildren(node, ctx).trim();
      return inner ? `\n\n${inner}\n\n` : '';
    }

    const inner = serializeChildren(node, ctx);
    if (tag === 'DIV' && !ctx.inline && inner.trim()) {
      return `${inner}\n`;
    }
    return inner;
  }

  function serializeChildren(parent, ctx = {}) {
    let out = '';
    for (const child of parent.childNodes) {
      out += serializeNode(child, ctx);
    }
    return out;
  }

  function cleanMarkdown(raw) {
    return String(raw || '')
      .replace(/\r\n/g, '\n')
      .replace(/[ \t]+\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  function domToMarkdown(rootEl) {
    if (!rootEl) return '';
    return cleanMarkdown(serializeNode(rootEl, {}));
  }

  function makePreview(md, maxLen = 110) {
    const flat = String(md || '')
      .replace(/```[\s\S]*?```/g, '[code]')
      .replace(/[#>*`[\]()]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (flat.length <= maxLen) return flat || '(empty)';
    return `${flat.slice(0, maxLen - 1).trim()}…`;
  }

  // Extracts chronological user & model turns from the active Gemini conversation
  function extractConversationTurns() {
    const main =
      document.querySelector('main, chat-window, infinite-scroller.chat-history, [data-test-id="chat-history-container"]') ||
      document.body;
    if (!main) return [];

    const nodes = main.querySelectorAll(
      'user-query, model-response, [data-test-id="user-query"], [data-test-id="model-response"]'
    );

    const turns = [];
    const seen = new Set();

    for (const node of nodes) {
      if (isOwnedByExtension(node)) continue;
      // Skip nested duplicates (e.g., [data-test-id="user-query"] inside <user-query>)
      if (node.parentElement?.closest('user-query, model-response')) continue;
      if (seen.has(node)) continue;
      seen.add(node);

      const isUser =
        node.tagName === 'USER-QUERY' || node.getAttribute('data-test-id') === 'user-query';

      const contentEl = isUser
        ? node.querySelector('.query-text, .user-query-container, [data-test-id="user-query-text"]') || node
        : node.querySelector('message-content .markdown, .model-response-text .markdown, message-content, .markdown') || node;

      const md = domToMarkdown(contentEl);
      if (!md) continue;

      turns.push({
        index: turns.length,
        role: isUser ? 'user' : 'model',
        markdown: md,
        preview: makePreview(md),
      });
    }

    return turns;
  }

  function getActiveChatTitle(turns = []) {
    const cur = getCurrentConversationInfo();
    if (cur) {
      const live = findConversationById(cur.id, { includeHiddenByFolders: true });
      if (live?.title && live.title !== 'Untitled conversation') {
        return live.title;
      }
    }
    const docTitle = (document.title || '')
      .replace(/^\s*Gemini\s*[-–—|·]\s*/i, '')
      .replace(/\s*[-–—|·]\s*Gemini\s*$/i, '')
      .trim();
    if (docTitle && !/^google\s+gemini$/i.test(docTitle)) {
      return docTitle;
    }
    const firstUser = turns.find((t) => t.role === 'user');
    if (firstUser) return makePreview(firstUser.markdown, 64);
    return 'Gemini conversation';
  }

  function fillPromptEditor(text) {
    const editor = findPromptEditor();
    if (!editor) return false;
    editor.focus();
    if (editor.tagName === 'TEXTAREA' || editor.tagName === 'INPUT') {
      editor.value = text;
      editor.dispatchEvent(new Event('input', { bubbles: true }));
      return true;
    }
    editor.textContent = text;
    editor.dispatchEvent(new InputEvent('input', { bubbles: true, data: text, inputType: 'insertText' }));
    return true;
  }

  root.selectors = Object.assign(root.selectors || {}, {
    domToMarkdown,
    extractConversationTurns,
    getActiveChatTitle,
    fillPromptEditor,
  });
})();
