(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { isOwnedByExtension, getCurrentConversationInfo, findConversationById, domToMarkdown } =
    root.selectors;

  function makePreview(md, maxLen = 110) {
    const flat = String(md || '')
      .replace(/```[\s\S]*?```/g, '[code]')
      .replace(/[#>*`[\]()]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (flat.length <= maxLen) return flat || '(empty)';
    return `${flat.slice(0, maxLen - 1).trim()}…`;
  }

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
        element: node,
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

  root.selectors = Object.assign(root.selectors || {}, {
    extractConversationTurns,
    getActiveChatTitle,
  });
})();
