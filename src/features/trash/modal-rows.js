(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, canonicalKey } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;
  const { formatRemaining } = root.trash;

  function buildTrashEmptyState(ctrl, policy) {
    return el('div', { className: 'rgi-panel rgi-trash-empty' }, [
      svgIcon(UI_ICONS.trashOutline, 32),
      el('p', { className: 'rgi-trash-empty-title', text: 'Trash is empty' }),
      el('p', {
        className: 'rgi-trash-empty-sub',
        text:
          policy === 'manual'
            ? 'Deleted folders and conversations will wait here until you purge them manually.'
            : `Deleted folders and conversations wait here for ${ctrl.getPolicyLabel(policy)} before permanent auto-purge.`,
      }),
    ]);
  }

  function buildTrashFolderRow(ctrl, f, remaining, foldersApi) {
    const badge = foldersApi?.buildFolderBadge
      ? foldersApi.buildFolderBadge(f, f.parentId ? 1 : 0, 'sm')
      : el('span', {
          className: 'rgi-folder-badge',
          text: f.name[0]?.toUpperCase() || 'F',
          style: { backgroundColor: f.color },
        });

    return el('div', { className: 'rgi-trash-item' }, [
      badge,
      el('div', { className: 'rgi-trash-item-copy' }, [
        el('div', { className: 'rgi-trash-item-title', text: f.name, attrs: { title: f.name } }),
        el('div', { className: 'rgi-trash-item-meta', text: `Folder · ${remaining}` }),
      ]),
      el('div', { className: 'rgi-trash-item-actions' }, [
        el(
          'button',
          {
            className: 'rgi-icon-btn',
            attrs: { type: 'button', title: 'Restore folder', 'aria-label': `Restore ${f.name}` },
            events: { click: () => ctrl.restoreFolder(f.id) },
          },
          [svgIcon(UI_ICONS.restore, 16)]
        ),
        el(
          'button',
          {
            className: 'rgi-icon-btn rgi-trash-del-btn',
            attrs: { type: 'button', title: 'Delete permanently', 'aria-label': `Delete ${f.name} permanently` },
            events: { click: () => ctrl.purgeItems({ folderIds: [f.id] }) },
          },
          [svgIcon(UI_ICONS.trash, 15)]
        ),
      ]),
    ]);
  }

  function buildTrashConversationRow(ctrl, c, remaining, isLoaded) {
    const metaBits = [];
    if (c.originalFolderName) metaBits.push(`From ${c.originalFolderName}`);
    metaBits.push(remaining);
    if (!isLoaded) metaBits.push('Not loaded in sidebar');

    return el('div', { className: 'rgi-trash-item' }, [
      el('span', { className: 'rgi-trash-chat-icon', attrs: { 'aria-hidden': 'true' } }, [
        svgIcon(UI_ICONS.chat, 15),
      ]),
      el('div', { className: 'rgi-trash-item-copy' }, [
        el('div', { className: 'rgi-trash-item-title', text: c.title, attrs: { title: c.title } }),
        el('div', { className: 'rgi-trash-item-meta', text: metaBits.join(' · ') }),
      ]),
      el('div', { className: 'rgi-trash-item-actions' }, [
        el(
          'button',
          {
            className: 'rgi-icon-btn',
            attrs: { type: 'button', title: 'Restore conversation', 'aria-label': `Restore ${c.title}` },
            events: { click: () => ctrl.restoreConversation(c.key) },
          },
          [svgIcon(UI_ICONS.restore, 16)]
        ),
        isLoaded
          ? el(
              'button',
              {
                className: 'rgi-icon-btn rgi-trash-del-btn',
                attrs: {
                  type: 'button',
                  title: 'Delete permanently from Gemini',
                  'aria-label': `Delete ${c.title} permanently`,
                },
                events: { click: () => ctrl.purgeItems({ convKeys: [c.key] }) },
              },
              [svgIcon(UI_ICONS.trash, 15)]
            )
          : el(
              'button',
              {
                className: 'rgi-icon-btn',
                attrs: {
                  type: 'button',
                  title: 'Remove entry from Trash list (not loaded in sidebar)',
                  'aria-label': `Remove ${c.title} from Trash`,
                },
                events: { click: () => ctrl.removeConversationEntryOnly(c.key) },
              },
              [svgIcon(UI_ICONS.close, 15)]
            ),
      ]),
    ]);
  }

  function buildTrashItemList(ctrl, st, policy) {
    const listEl = el('div', { className: 'rgi-trash-list rgi-scroll-list' });
    const foldersApi = root.features?.folders;
    const loadedKeys = new Set();
    if (st.conversations.length > 0) {
      const allLive = sel.getConversations({
        excludePinned: false,
        includeHiddenByFolders: true,
        includeTrashed: true,
      });
      for (const live of allLive) {
        const k = canonicalKey(live.id || live.rawId);
        if (k) loadedKeys.add(k);
      }
    }

    const combined = [
      ...st.folders.map((f) => ({ kind: 'folder', trashedAt: f.trashedAt, data: f })),
      ...st.conversations.map((c) => ({ kind: 'conv', trashedAt: c.trashedAt, data: c })),
    ].sort((a, b) => (b.trashedAt || 0) - (a.trashedAt || 0));

    let hasUnloaded = false;

    for (const entry of combined) {
      const remaining = formatRemaining(entry.trashedAt, policy);
      if (entry.kind === 'folder') {
        listEl.appendChild(buildTrashFolderRow(ctrl, entry.data, remaining, foldersApi));
      } else {
        const key = canonicalKey(entry.data.key || entry.data.id || entry.data.rawId);
        const isLoaded = Boolean(key && loadedKeys.has(key));
        if (!isLoaded) hasUnloaded = true;
        listEl.appendChild(buildTrashConversationRow(ctrl, entry.data, remaining, isLoaded));
      }
    }

    return { listEl, hasUnloaded };
  }

  function buildTrashUnloadedHint(onLoaded) {
    return el('div', { className: 'rgi-trash-unloaded-hint' }, [
      el('span', { text: 'Some older conversations are not loaded in the sidebar yet.' }),
      el('button', {
        className: 'rgi-link-btn',
        text: 'Load more',
        attrs: { type: 'button' },
        events: {
          click: async () => {
            await root.features?.bulkDelete?.loadMoreRecent?.();
            onLoaded();
          },
        },
      }),
    ]);
  }

  root.trash = Object.assign(root.trash || {}, {
    buildTrashEmptyState,
    buildTrashItemList,
    buildTrashUnloadedHint,
  });
})();
