(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, canonicalKey } = root.dom;
  const sel = root.selectors;

  // Synchronizes Recent sidebar rows with filed folders (hide filed chats or show pill badges, toggle drag)
  function syncRecentRowsWithFolders(ctrl, sidebar) {
    const store = ctrl.store;
    const all = sel.getConversations({
      excludePinned: false,
      includeHiddenByFolders: true,
      sidebarRoot: sidebar,
    });
    const inSelectionMode = Boolean(root.features?.bulkDelete?.selectionMode);
    const hideFiled = Boolean(ctrl.settings.hideFolderedFromRecent);
    let titlesUpdated = false;
    let shouldSync = false;

    for (const conv of all) {
      const key = canonicalKey(conv.id);
      const item = key ? store.state.items[key] : null;
      const folder = item ? store.getFolderById(item.folderId) : null;

      if (item && folder) {
        if (conv.title && conv.title !== 'Untitled conversation' && item.title !== conv.title) {
          item.title = conv.title;
          item.updatedAt = Date.now();
          titlesUpdated = true;
          shouldSync = true;
        }
        if (conv.url && item.url !== conv.url) {
          item.url = conv.url;
          titlesUpdated = true;
        }
      }

      if (folder && hideFiled) {
        conv.rowEl.classList.add('rgi-row-in-folder-hidden');
        const oldBadge = conv.rowEl.querySelector('.rgi-recent-folder-badge[data-rgi-owned="true"]');
        if (oldBadge) oldBadge.remove();
      } else {
        conv.rowEl.classList.remove('rgi-row-in-folder-hidden');
        let badge = conv.rowEl.querySelector('.rgi-recent-folder-badge[data-rgi-owned="true"]');
        if (folder && !hideFiled) {
          if (!badge) {
            badge = el('span', {
              className: 'rgi-recent-folder-badge',
              dataset: { rgiOwned: 'true' },
            });
            (conv.linkEl || conv.rowEl).appendChild(badge);
          }
          const pathLabel = store.getFolderPathLabel(folder.id);
          const badgeSig = `${folder.color}|${folder.name}|${pathLabel}`;
          if (badge.dataset.rgiBadgeSig !== badgeSig) {
            const frag = document.createDocumentFragment();
            frag.appendChild(
              el('span', { className: 'rgi-recent-folder-dot', style: { backgroundColor: folder.color } })
            );
            frag.appendChild(el('span', { className: 'rgi-recent-folder-badge-name', text: folder.name }));
            badge.setAttribute('title', `Folder: ${pathLabel}`);
            badge.replaceChildren(frag);
            badge.dataset.rgiBadgeSig = badgeSig;
          }
        } else if (badge) {
          badge.remove();
        }
      }

      if (!inSelectionMode && !conv.rowEl.classList.contains('rgi-row-in-folder-hidden')) {
        conv.rowEl.dataset.rgiDragConvId = conv.id;
        conv.rowEl.setAttribute('draggable', 'true');
      } else {
        delete conv.rowEl.dataset.rgiDragConvId;
        conv.rowEl.removeAttribute('draggable');
      }
    }

    if (titlesUpdated) store.save({ sync: shouldSync });
  }

  root.folders = Object.assign(root.folders || {}, { syncRecentRowsWithFolders });
})();
