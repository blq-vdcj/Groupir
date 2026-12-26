(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { normalizeText, canonicalKey } = root.dom;
  const sel = root.selectors;

  function buildPaletteItems() {
    const items = [];
    const foldersApi = root.features?.folders;
    const trashApi = root.features?.trash;
    const bulkApi = root.features?.bulkDelete;
    const handoffApi = root.features?.handoff;
    const githubApi = root.features?.githubRefresh;
    const outlineApi = root.features?.outline;
    const forkApi = root.features?.forkChat;
    const layoutApi = root.features?.layoutMode;
    const promptsApi = root.features?.prompts;
    const tagsApi = root.features?.tags;

    // 1. Quick Actions
    const actions = [
      {
        id: 'act-new-folder',
        kind: 'action',
        title: 'New folder',
        subtitle: 'Create a Material 3 folder or subfolder',
        shortcut: '',
        run: () => foldersApi?.openFolderEditorModal?.(null),
        visible: Boolean(foldersApi?.isEnabled?.()),
      },
      {
        id: 'act-handoff',
        kind: 'action',
        title: 'Send to Antigravity (Brief / Code Patch)',
        subtitle: 'Export active discussion as Markdown brief or Code Patch',
        shortcut: 'Alt+Shift+H',
        run: () => handoffApi?.openModal?.(),
        visible: Boolean(handoffApi),
      },
      {
        id: 'act-github-refresh',
        kind: 'action',
        title: 'Refresh GitHub repository',
        subtitle: 'Attach latest CODEBASE.md / DIFF.md or configure repo link',
        shortcut: '',
        run: () => githubApi?.refreshForCurrentChat?.(),
        visible: Boolean(githubApi),
      },
      {
        id: 'act-github-full',
        kind: 'action',
        title: 'Refresh GitHub (Full CODEBASE.md snapshot)',
        subtitle: 'Force full snapshot instead of Diff-Only update',
        shortcut: 'Alt+Click',
        run: () => githubApi?.refreshForCurrentChat?.({ forceFull: true }),
        visible: Boolean(githubApi && githubApi.getLinkForCurrentChat?.()),
      },
      {
        id: 'act-prompts',
        kind: 'action',
        title: 'Prompt Library (Snippets)',
        subtitle: 'Insert, create, or edit reusable prompt templates',
        shortcut: 'Alt+Shift+P',
        run: () => promptsApi?.openModal?.(),
        visible: Boolean(promptsApi),
      },
      {
        id: 'act-tags',
        kind: 'action',
        title: 'Manage tags on active chat',
        subtitle: 'Add or remove #tags for cross-folder filtering',
        shortcut: 'Alt+Shift+T',
        run: () => tagsApi?.openModal?.(),
        visible: Boolean(tagsApi),
      },
      {
        id: 'act-outline',
        kind: 'action',
        title: 'Jump to Turn (Chat outline)',
        subtitle: 'Navigate quickly across messages in the active chat',
        shortcut: 'Alt+Shift+O',
        run: () => outlineApi?.togglePopover?.(),
        visible: Boolean(outlineApi),
      },
      {
        id: 'act-fork',
        kind: 'action',
        title: 'Fork / Continue in new chat',
        subtitle: 'Summarize context & start a fresh chat in the same folder + GitHub repo',
        shortcut: 'Alt+Shift+F',
        run: () => forkApi?.forkCurrentChat?.(),
        visible: Boolean(forkApi),
      },
      {
        id: 'act-zen',
        kind: 'action',
        title: 'Toggle Zen mode',
        subtitle: 'Hide sidebar and distractions for focused reading',
        shortcut: 'Alt+Shift+Z',
        run: () => layoutApi?.toggleZenMode?.(),
        visible: Boolean(layoutApi),
      },
      {
        id: 'act-width',
        kind: 'action',
        title: 'Cycle reading width (Standard / Wide / Full)',
        subtitle: 'Expand Gemini chat width for wide code blocks & tables',
        shortcut: '',
        run: () => layoutApi?.cycleReadingWidth?.(),
        visible: Boolean(layoutApi),
      },
      {
        id: 'act-select',
        kind: 'action',
        title: 'Toggle multi-select mode',
        subtitle: 'Select, bulk move, or delete conversations',
        shortcut: 'Alt+Shift+S',
        run: () => bulkApi?.toggleSelectionMode?.(),
        visible: Boolean(bulkApi),
      },
      {
        id: 'act-trash',
        kind: 'action',
        title: 'Open Trash',
        subtitle: 'Restore or permanently purge deleted folders & chats',
        shortcut: '',
        run: () => trashApi?.openModal?.(),
        visible: Boolean(trashApi?.isEnabled?.()),
      },
    ];

    for (const act of actions) {
      if (act.visible) items.push(act);
    }

    // 2. Folders & Subfolders
    if (foldersApi?.isEnabled?.() && foldersApi.store) {
      const flat = foldersApi.store.getFlattenedTree?.() || [];
      for (const { folder } of flat) {
        const path = foldersApi.getFolderPathLabel?.(folder.id) || folder.name;
        const count = foldersApi.store.getRecursiveItemCount?.(folder.id) || 0;
        items.push({
          id: `folder:${folder.id}`,
          kind: 'folder',
          folder,
          title: folder.name,
          subtitle: `${path} · ${count} chat${count === 1 ? '' : 's'}`,
          run: () => {
            if (folder.collapsed) {
              folder.collapsed = false;
              foldersApi.store.save?.({ sync: false });
              foldersApi.renderSection?.();
            }
            foldersApi.openFolderEditorModal?.(folder);
          },
        });
      }

      // 3. Filed Conversations (even when hidden from Recent!)
      const filedItems = Object.values(foldersApi.store.state?.items || {});
      for (const item of filedItems) {
        const folderPath = foldersApi.getFolderPathLabel?.(item.folderId) || 'Folder';
        const chatTags = tagsApi?.getTagsForChat?.(item.key) || [];
        const tagSuffix = chatTags.length ? ` · ${chatTags.map((t) => `#${t}`).join(' ')}` : '';
        items.push({
          id: `filed:${item.key}`,
          kind: 'chat',
          title: item.title || 'Untitled conversation',
          subtitle: `Filed in ${folderPath}${tagSuffix}`,
          run: () => foldersApi.openFiledConversation?.(item),
        });
      }
    }

    // 4. Prompt Snippets
    if (promptsApi?.store) {
      for (const snippet of promptsApi.store.getAll()) {
        items.push({
          id: `prompt:${snippet.id}`,
          kind: 'action',
          title: `Insert: ${snippet.title}`,
          subtitle: `${snippet.category} · ${snippet.body.slice(0, 72)}`,
          run: () => promptsApi.insertPrompt(snippet.id),
        });
      }
    }

    // 5. Live Recent Conversations (deduplicated against filed chats)
    const seenKeys = new Set(items.filter((i) => i.kind === 'chat').map((i) => i.id.slice(6)));
    const recents = sel.getConversations?.({ includeHiddenByFolders: false }) || [];
    for (const conv of recents) {
      const convKey = canonicalKey(conv.id || conv.rawId);
      if (!conv.id || (convKey && seenKeys.has(convKey))) continue;
      if (convKey) seenKeys.add(convKey);
      const chatTags = tagsApi?.getTagsForChat?.(conv.id) || [];
      const tagSuffix = chatTags.length ? ` · ${chatTags.map((t) => `#${t}`).join(' ')}` : '';
      items.push({
        id: `recent:${conv.id}`,
        kind: 'chat',
        title: conv.title || 'Untitled conversation',
        subtitle: `${conv.isPinned ? 'Recent · Pinned' : 'Recent'}${tagSuffix}`,
        run: () => {
          if (conv.linkEl && conv.linkEl.isConnected) {
            conv.linkEl.click();
          } else if (conv.rowEl && conv.rowEl.isConnected) {
            conv.rowEl.click();
          }
        },
      });
    }

    return items;
  }

  function filterPaletteItems(items, query) {
    const q = normalizeText(query);
    if (!q) return items.slice(0, 40);
    const tokens = q.split(/\s+/).filter(Boolean);

    const scored = [];
    for (const item of items) {
      const hay = normalizeText(`${item.title} ${item.subtitle || ''} ${item.kind}`);
      if (!tokens.every((tok) => hay.includes(tok))) continue;
      const titleNorm = normalizeText(item.title);
      let score = 0;
      if (titleNorm === q) score += 100;
      else if (titleNorm.startsWith(q)) score += 60;
      else if (titleNorm.includes(q)) score += 35;
      if (item.kind === 'folder') score += 8;
      else if (item.kind === 'chat') score += 5;
      scored.push({ item, score });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 40).map((s) => s.item);
  }

  root.palette = Object.assign(root.palette || {}, {
    buildPaletteItems,
    filterPaletteItems,
  });
})();
