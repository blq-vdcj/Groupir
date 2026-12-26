(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { showToast, canonicalKey } = root.dom;
  const sel = root.selectors;

  const VALID_CONV_URL_RE =
    /^(?:https:\/\/gemini\.google\.com)?(?:\/u\/\d+)?\/(?:app|gem\/[a-zA-Z0-9_-]{2,})\/[a-zA-Z0-9_-]{4,}(?:[/?#]|$)/;

  function resolveConversationTargetUrl(item, live) {
    const liveAnchor =
      (live?.linkEl?.matches?.('a[href*="/app/"], a[href*="/gem/"]') ? live.linkEl : null) ||
      live?.linkEl?.querySelector?.('a[href*="/app/"], a[href*="/gem/"]') ||
      live?.rowEl?.querySelector?.('a[href*="/app/"], a[href*="/gem/"]');
    const liveHref = liveAnchor?.getAttribute('href');
    if (liveHref && VALID_CONV_URL_RE.test(liveHref)) {
      return liveHref;
    }

    if (live?.url && VALID_CONV_URL_RE.test(live.url)) {
      return live.url;
    }
    if (item?.url && VALID_CONV_URL_RE.test(item.url)) {
      return item.url;
    }

    const built = sel.buildConversationUrl(item?.rawId || item?.key);
    return VALID_CONV_URL_RE.test(built) ? built : null;
  }

  function openFiledConversation(ctrl, item, event = null) {
    if (!item) return;
    if (ctrl.newChat.pending) {
      ctrl.newChat.cancel();
    }

    const live = sel.findConversationById(item.id || item.rawId || item.key, {
      includeHiddenByFolders: true,
    });
    const targetUrl = resolveConversationTargetUrl(item, live);

    if (event && (event.ctrlKey || event.metaKey || event.button === 1)) {
      if (targetUrl) {
        window.open(targetUrl, '_blank', 'noopener,noreferrer');
      }
      return;
    }

    const currentInfo = sel.getCurrentConversationInfo();
    const currentKey = currentInfo ? canonicalKey(currentInfo.id) : null;
    if (currentKey && item.key && currentKey === item.key) {
      return;
    }

    const beforeHref = window.location.href;

    if (live && live.rowEl && live.rowEl.isConnected) {
      const clickTarget =
        (live.linkEl?.matches?.('a[href*="/app/"]') ? live.linkEl : null) ||
        live.linkEl?.querySelector?.('a[href*="/app/"]') ||
        live.rowEl.querySelector('a[href*="/app/"], [data-test-id="conversation"]') ||
        live.linkEl ||
        live.rowEl;

      const wasHidden = live.rowEl.classList.contains('rgi-row-in-folder-hidden');
      if (wasHidden) {
        live.rowEl.classList.remove('rgi-row-in-folder-hidden');
        live.rowEl.classList.add('rgi-row-offscreen-click');
      }

      try {
        clickTarget.click();
      } finally {
        if (wasHidden) {
          setTimeout(() => {
            live.rowEl.classList.remove('rgi-row-offscreen-click');
            if (ctrl.settings.hideFolderedFromRecent && ctrl.store.state.items[item.key]) {
              live.rowEl.classList.add('rgi-row-in-folder-hidden');
            }
          }, 60);
        }
      }

      if (targetUrl) {
        setTimeout(() => {
          if (window.location.href === beforeHref) {
            window.location.assign(targetUrl);
          }
        }, 250);
      }
      return;
    }

    if (targetUrl) {
      window.location.assign(targetUrl);
    } else {
      showToast(
        'Unable to locate this conversation. Click "Load more" in Recent or remove it from the folder.',
        'info'
      );
    }
  }

  root.folders = Object.assign(root.folders || {}, { openFiledConversation });
})();
