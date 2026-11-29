(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { el, svgIcon, waitFor, sleep, detectDarkTheme, showToast, log } = root.dom;
  const sel = root.selectors;

  const FOLDERS_STORAGE_KEY = 'regroupini_folders_v1';
  const PENDING_SESSION_KEY = 'rgi_pending_folder_v1';
  const PENDING_MAX_AGE_MS = 30 * 60 * 1000;

  const FOLDER_COLORS = [
    { name: 'Blue', hex: '#4285f4' },
    { name: 'Purple', hex: '#a142f4' },
    { name: 'Teal', hex: '#00acc1' },
    { name: 'Green', hex: '#34a853' },
    { name: 'Amber', hex: '#fbbc04' },
    { name: 'Orange', hex: '#fa7b17' },
    { name: 'Rose', hex: '#e91e63' },
    { name: 'Slate', hex: '#78909c' },
  ];

  const ICONS = {
    chevronRight: 'M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
    chevronDown: 'M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z',
    plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
    edit: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
    close: 'M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
    folder: 'M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z',
    folderOpen: 'M20 6h-8l-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm0 12H4V8h16v10z',
    note: 'M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z',
    chat: 'M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z',
    trash: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
    unfile: 'M20 6h-8l-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-2 9H6v-2h12v2z',
  };

  function canonicalKey(convIdOrRaw) {
    if (!convIdOrRaw) return '';
    const str = String(convIdOrRaw).trim();
    if (str.startsWith('dom:')) return str;
    return str.replace(/^(href:|jslog:c_|jslog:|attr:)/, '').replace(/^c_/, '');
  }

  function generateFolderId() {
    return `fld_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function emptyAccountState() {
    return {
      sectionCollapsed: false,
      folders: [],
      items: {},
    };
  }

  function sanitizeAccountState(raw) {
    const base = emptyAccountState();
    if (!raw || typeof raw !== 'object') return base;
    base.sectionCollapsed = Boolean(raw.sectionCollapsed);

    const validFolderIds = new Set();
    if (Array.isArray(raw.folders)) {
      for (const f of raw.folders) {
        if (!f || typeof f !== 'object' || !f.id || !f.name) continue;
        const id = String(f.id);
        validFolderIds.add(id);
        base.folders.push({
          id,
          name: String(f.name).trim().slice(0, 60),
          color: typeof f.color === 'string' && /^#[0-9a-f]{6}$/i.test(f.color) ? f.color : FOLDER_COLORS[0].hex,
          instructions: typeof f.instructions === 'string' ? f.instructions.slice(0, 4000) : '',
          collapsed: Boolean(f.collapsed),
          createdAt: Number(f.createdAt) || Date.now(),
        });
      }
    }

    if (raw.items && typeof raw.items === 'object') {
      for (const [k, item] of Object.entries(raw.items)) {
        if (!item || typeof item !== 'object') continue;
        if (!validFolderIds.has(item.folderId)) continue;
        const key = canonicalKey(k);
        if (!key) continue;
        base.items[key] = {
          key,
          id: String(item.id || `href:${key}`),
          rawId: String(item.rawId || key),
          folderId: String(item.folderId),
          title: String(item.title || 'Untitled conversation').trim() || 'Untitled conversation',
          url: typeof item.url === 'string' ? item.url : sel.buildConversationUrl(key),
          addedAt: Number(item.addedAt) || Date.now(),
        };
      }
    }
    return base;
  }

  class FoldersFeature {
    constructor() {
      this.settings = { ...root.settings.DEFAULTS };
      this.allAccountsData = {};
      this.mounted = false;

      this.sectionEl = null;
      this.modalEl = null;
      this.pendingPillEl = null;

      this.activeDrag = null;
      this.pendingNewChat = null;
      this.pendingWatcherTimer = null;

      this.syncTimer = null;
      this.observer = null;
      this.resizeObserver = null;
      this.observedSidebar = null;

      this._onMutations = this._onMutations.bind(this);
      this._onDragStart = this._onDragStart.bind(this);
      this._onDragEnd = this._onDragEnd.bind(this);
      this._onDragOverRecent = this._onDragOverRecent.bind(this);
      this._onDropRecent = this._onDropRecent.bind(this);
      this._onKeyDown = this._onKeyDown.bind(this);
      this._onClickExistingRecent = this._onClickExistingRecent.bind(this);
    }

    get accountKey() {
      return sel.getAccountKey();
    }

    get state() {
      const key = this.accountKey;
      if (!this.allAccountsData[key]) {
        this.allAccountsData[key] = emptyAccountState();
      }
      return this.allAccountsData[key];
    }

    isEnabled() {
      return Boolean(this.settings.enableFolders);
    }

    getFolders() {
      return this.state.folders.slice();
    }

    getStateSnapshot() {
      const st = this.state;
      return {
        foldersEnabled: this.isEnabled(),
        folderCount: st.folders.length,
        filedCount: Object.keys(st.items).length,
      };
    }

    async loadStore() {
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.local) {
        this.allAccountsData = { [this.accountKey]: emptyAccountState() };
        return;
      }
      try {
        const res = await api.storage.local.get(FOLDERS_STORAGE_KEY);
        const raw = res ? res[FOLDERS_STORAGE_KEY] : null;
        const accounts = raw && typeof raw === 'object' && raw.accounts ? raw.accounts : {};
        const next = {};
        for (const [accKey, accState] of Object.entries(accounts)) {
          next[accKey] = sanitizeAccountState(accState);
        }
        this.allAccountsData = next;
      } catch (err) {
        log('warn', 'Failed to load folders store:', err);
        this.allAccountsData = {};
      }
    }

    async saveStore() {
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.local) return;
      try {
        await api.storage.local.set({
          [FOLDERS_STORAGE_KEY]: { accounts: this.allAccountsData },
        });
      } catch (err) {
        log('warn', 'Failed to save folders store:', err);
      }
    }

    listenToStorageChanges() {
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.onChanged) return;
      api.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== 'local') return;
        if (!Object.prototype.hasOwnProperty.call(changes, FOLDERS_STORAGE_KEY)) return;
        const raw = changes[FOLDERS_STORAGE_KEY].newValue;
        const accounts = raw && typeof raw === 'object' && raw.accounts ? raw.accounts : {};
        const next = {};
        for (const [accKey, accState] of Object.entries(accounts)) {
          next[accKey] = sanitizeAccountState(accState);
        }
        this.allAccountsData = next;
        this.scheduleSync();
      });
    }

    loadPendingFromSession() {
      try {
        const raw = sessionStorage.getItem(PENDING_SESSION_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || parsed.accountKey !== this.accountKey) return null;
        if (Date.now() - (Number(parsed.startedAt) || 0) > PENDING_MAX_AGE_MS) {
          sessionStorage.removeItem(PENDING_SESSION_KEY);
          return null;
        }
        const folderExists = this.state.folders.some((f) => f.id === parsed.folderId);
        if (!folderExists) {
          sessionStorage.removeItem(PENDING_SESSION_KEY);
          return null;
        }
        return parsed;
      } catch {
        return null;
      }
    }

    savePendingToSession(pending) {
      this.pendingNewChat = pending;
      try {
        if (pending) {
          sessionStorage.setItem(PENDING_SESSION_KEY, JSON.stringify(pending));
        } else {
          sessionStorage.removeItem(PENDING_SESSION_KEY);
        }
      } catch {
        // Ignore sessionStorage restrictions
      }
    }

    async init(initialSettings) {
      if (this.mounted) return;
      this.mounted = true;
      this.settings = { ...this.settings, ...initialSettings };

      await this.loadStore();
      this.listenToStorageChanges();

      document.addEventListener('dragstart', this._onDragStart, false);
      document.addEventListener('dragend', this._onDragEnd, false);
      document.addEventListener('dragover', this._onDragOverRecent, false);
      document.addEventListener('drop', this._onDropRecent, false);
      document.addEventListener('keydown', this._onKeyDown, true);
      document.addEventListener('click', this._onClickExistingRecent, true);

      this.observer = new MutationObserver(this._onMutations);
      if (document.body) {
        this.observer.observe(document.body, {
          childList: true,
          subtree: true,
        });
      }

      if (this.isEnabled()) {
        const restored = this.loadPendingFromSession();
        if (restored) {
          this.pendingNewChat = restored;
          this.startPendingWatcher();
          this.renderPendingPill();
          const folder = this.getFolderById(restored.folderId);
          if (folder && folder.instructions && !restored.instructionsApplied) {
            this.applyFolderInstructionsWhenReady(folder);
          }
        }
      }

      this.syncTheme();
      this.syncUI();
      log('debug', 'FoldersFeature initialized');
    }

    updateSettings(nextSettings) {
      const wasEnabled = this.isEnabled();
      this.settings = { ...this.settings, ...nextSettings };
      const nowEnabled = this.isEnabled();

      if (wasEnabled && !nowEnabled) {
        this.cancelPendingNewChat();
        this.closeModal();
        this.teardownUI();
      } else {
        this.syncUI();
      }

      // Let bulk-delete refresh eligible counts whenever hide/enable settings flip
      root.features?.bulkDelete?.scheduleSync?.();
    }

    syncTheme() {
      const dark = detectDarkTheme();
      document.documentElement.classList.toggle('rgi-theme-dark', dark);
      document.documentElement.classList.toggle('rgi-theme-light', !dark);
    }

    _onMutations(mutations) {
      if (!this.isEnabled()) return;
      let relevant = false;
      for (const m of mutations) {
        if (sel.isOwnedByExtension(m.target)) continue;
        if (m.type === 'childList') {
          const touched = [...m.addedNodes, ...m.removedNodes];
          const allOwned =
            touched.length > 0 &&
            touched.every((node) => node instanceof Element && sel.isOwnedByExtension(node));
          if (allOwned) continue;
        }
        relevant = true;
        break;
      }
      if (relevant) {
        this.scheduleSync();
      }
    }

    scheduleSync() {
      if (this.syncTimer !== null) return;
      this.syncTimer = setTimeout(() => {
        this.syncTimer = null;
        this.syncTheme();
        this.syncUI();
      }, 130);
    }

    onRouteChange() {
      if (!this.isEnabled()) return;
      this.checkPendingNewChatCapture();
      this.scheduleSync();
    }

    getFolderById(folderId) {
      return this.state.folders.find((f) => f.id === folderId) || null;
    }

    getFolderForConversationKey(key) {
      const item = this.state.items[canonicalKey(key)];
      if (!item) return null;
      return this.getFolderById(item.folderId);
    }

    getItemsInFolder(folderId) {
      return Object.values(this.state.items)
        .filter((item) => item.folderId === folderId)
        .sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
    }

    teardownUI() {
      if (this.sectionEl && this.sectionEl.isConnected) {
        this.sectionEl.remove();
      }
      this.removePendingPill();
      document.querySelectorAll('.rgi-row-in-folder-hidden').forEach((node) => {
        node.classList.remove('rgi-row-in-folder-hidden');
      });
      document.querySelectorAll('.rgi-recent-folder-badge[data-rgi-owned="true"]').forEach((node) => {
        node.remove();
      });
      document.querySelectorAll('[data-rgi-drag-conv-id]').forEach((node) => {
        delete node.dataset.rgiDragConvId;
        node.removeAttribute('draggable');
      });
    }

    syncUI() {
      if (!sel.isGeminiAppPage()) return;

      if (!this.isEnabled()) {
        this.teardownUI();
        return;
      }

      const sidebar = sel.findSidebarRoot();
      if (!sidebar) return;

      if (typeof ResizeObserver !== 'undefined' && this.observedSidebar !== sidebar) {
        if (this.resizeObserver) this.resizeObserver.disconnect();
        this.observedSidebar = sidebar;
        this.resizeObserver = new ResizeObserver(() => this.scheduleSync());
        this.resizeObserver.observe(sidebar);
      }

      const sidebarWidth = sidebar.getBoundingClientRect().width;
      if (sidebarWidth > 0 && sidebarWidth < 150) {
        if (this.sectionEl && this.sectionEl.isConnected) {
          this.sectionEl.remove();
        }
        return;
      }

      this.syncRecentRows(sidebar);
      if (this.ensureSectionMounted(sidebar)) {
        this.renderSection();
      }
      this.renderPendingPill();
    }

    syncRecentRows(sidebar) {
      const all = sel.getConversations({
        excludePinned: false,
        includeHiddenByFolders: true,
        sidebarRoot: sidebar,
      });
      const inSelectionMode = Boolean(root.features?.bulkDelete?.selectionMode);
      let titlesUpdated = false;

      for (const conv of all) {
        const key = canonicalKey(conv.id);
        const item = this.state.items[key];
        const folder = item ? this.getFolderById(item.folderId) : null;

        if (item && folder) {
          // Keep stored title & URL synced when Gemini generates or renames the chat
          if (conv.title && conv.title !== 'Untitled conversation' && item.title !== conv.title) {
            item.title = conv.title;
            titlesUpdated = true;
          }
          if (conv.url && item.url !== conv.url) {
            item.url = conv.url;
            titlesUpdated = true;
          }
        }

        if (folder && this.settings.hideFolderedFromRecent) {
          conv.rowEl.classList.add('rgi-row-in-folder-hidden');
          const oldBadge = conv.rowEl.querySelector('.rgi-recent-folder-badge[data-rgi-owned="true"]');
          if (oldBadge) oldBadge.remove();
        } else {
          conv.rowEl.classList.remove('rgi-row-in-folder-hidden');
          let badge = conv.rowEl.querySelector('.rgi-recent-folder-badge[data-rgi-owned="true"]');
          if (folder && !this.settings.hideFolderedFromRecent) {
            if (!badge) {
              badge = el('span', {
                className: 'rgi-recent-folder-badge',
                dataset: { rgiOwned: 'true' },
              });
              const insertTarget = conv.linkEl || conv.rowEl;
              insertTarget.appendChild(badge);
            }
            badge.textContent = '';
            badge.setAttribute('title', `Folder: ${folder.name}`);
            badge.appendChild(
              el('span', {
                className: 'rgi-folder-dot rgi-folder-dot-xs',
                style: { backgroundColor: folder.color },
              })
            );
            badge.appendChild(el('span', { className: 'rgi-recent-folder-badge-name', text: folder.name }));
          } else if (badge) {
            badge.remove();
          }
        }

        // Enable dragging Recent rows onto folders when not in Selection Mode
        if (!inSelectionMode && !conv.rowEl.classList.contains('rgi-row-in-folder-hidden')) {
          conv.rowEl.dataset.rgiDragConvId = conv.id;
          conv.rowEl.setAttribute('draggable', 'true');
        } else {
          delete conv.rowEl.dataset.rgiDragConvId;
          conv.rowEl.removeAttribute('draggable');
        }
      }

      if (titlesUpdated) {
        this.saveStore();
      }
    }

    isVerticalFlowContainer(container) {
      if (!container || !container.isConnected) return false;
      const style = window.getComputedStyle(container);
      if (style.display === 'flex' || style.display === 'inline-flex') {
        return style.flexDirection === 'column' || style.flexDirection === 'column-reverse';
      }
      if (style.display === 'grid' || style.display === 'inline-grid') {
        return false;
      }
      return true;
    }

    resolveMountPoint(sidebar) {
      // Ordered candidates for the "Recent" block inside the scrollable sidebar column
      const candidates = [];

      const convListTag = sidebar.querySelector('conversations-list');
      if (convListTag && !sel.isOwnedByExtension(convListTag)) {
        candidates.push(convListTag);
      }

      const recentHeader = sel.findRecentHeader(sidebar);
      if (recentHeader) {
        const headerParent = recentHeader.parentElement;
        if (
          headerParent &&
          headerParent !== sidebar &&
          !headerParent.querySelector('[data-test-id="conversation"], .conversation-items-container')
        ) {
          candidates.push(headerParent);
        }
        candidates.push(recentHeader);
      }

      const listContainer = sel.findConversationsListContainer(sidebar);
      if (listContainer && !sel.isOwnedByExtension(listContainer)) {
        candidates.push(listContainer);
      }

      for (const anchor of candidates) {
        let target = anchor;
        let parent = target.parentElement;
        // Climb out of any horizontal wrapper row until we reach a vertical flow container inside sidebar
        while (parent && sidebar.contains(parent) && !this.isVerticalFlowContainer(parent)) {
          target = parent;
          parent = target.parentElement;
        }
        if (parent && sidebar.contains(parent) && this.isVerticalFlowContainer(parent)) {
          return { parent, beforeNode: target };
        }
      }

      // Safe inner fallback: prepend inside the vertical conversations list container if present
      if (listContainer && this.isVerticalFlowContainer(listContainer)) {
        return { parent: listContainer, beforeNode: listContainer.firstChild };
      }

      // Wait until the Recent section finishes rendering (never mount as horizontal sibling of sidebar!)
      return null;
    }

    ensureSectionMounted(sidebar) {
      if (!this.sectionEl) {
        this.sectionEl = el('section', {
          className: 'rgi-folders-section',
          attrs: { 'aria-label': 'Conversation folders' },
          dataset: { rgiOwned: 'true' },
        });
      }

      const mount = this.resolveMountPoint(sidebar);
      if (!mount) {
        if (this.sectionEl.isConnected) {
          this.sectionEl.remove();
        }
        return false;
      }

      const alreadyInPlace =
        this.sectionEl.isConnected &&
        this.sectionEl.parentElement === mount.parent &&
        (mount.beforeNode
          ? this.sectionEl.nextElementSibling === mount.beforeNode
          : this.sectionEl === mount.parent.firstElementChild);

      if (!alreadyInPlace) {
        mount.parent.insertBefore(this.sectionEl, mount.beforeNode);
      }
      return true;
    }

    renderSection() {
      if (!this.sectionEl) return;
      this.sectionEl.textContent = '';

      const st = this.state;
      const currentInfo = sel.getCurrentConversationInfo();
      const activeKey = currentInfo ? canonicalKey(currentInfo.id) : null;

      const titleBtn = el(
        'button',
        {
          className: 'rgi-folders-title-btn',
          attrs: {
            type: 'button',
            'aria-expanded': String(!st.sectionCollapsed),
          },
          events: {
            click: () => {
              st.sectionCollapsed = !st.sectionCollapsed;
              this.saveStore();
              this.renderSection();
            },
          },
        },
        [
          svgIcon(st.sectionCollapsed ? ICONS.chevronRight : ICONS.chevronDown, 16),
          el('span', { className: 'rgi-folders-heading', text: 'Folders' }),
          st.folders.length > 0
            ? el('span', { className: 'rgi-folders-total', text: String(st.folders.length) })
            : null,
        ]
      );

      const newFolderBtn = el(
        'button',
        {
          className: 'rgi-icon-btn rgi-folders-add-btn',
          attrs: {
            type: 'button',
            title: 'New folder',
            'aria-label': 'Create new folder',
          },
          events: {
            click: (e) => {
              e.stopPropagation();
              this.openFolderEditorModal(null);
            },
          },
        },
        [svgIcon(ICONS.plus, 16)]
      );

      this.sectionEl.appendChild(
        el('div', { className: 'rgi-folders-header' }, [titleBtn, newFolderBtn])
      );

      if (st.sectionCollapsed) return;

      const body = el('div', { className: 'rgi-folders-body' });

      if (st.folders.length === 0) {
        body.appendChild(
          el(
            'button',
            {
              className: 'rgi-folders-empty-btn',
              attrs: { type: 'button' },
              events: { click: () => this.openFolderEditorModal(null) },
            },
            [svgIcon(ICONS.plus, 14), el('span', { text: 'New folder' })]
          )
        );
        this.sectionEl.appendChild(body);
        return;
      }

      for (const folder of st.folders) {
        const items = this.getItemsInFolder(folder.id);
        const isPendingTarget = this.pendingNewChat?.folderId === folder.id;

        const group = el('div', {
          className: `rgi-folder-group${isPendingTarget ? ' rgi-folder-pending' : ''}`,
          dataset: { rgiOwned: 'true', rgiFolderId: folder.id },
        });

        // Folder drop target handlers
        group.addEventListener('dragover', (e) => {
          if (!this.activeDrag) return;
          e.preventDefault();
          e.stopPropagation();
          if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
          group.classList.add('rgi-drop-target-hover');
        });
        group.addEventListener('dragleave', (e) => {
          if (!group.contains(e.relatedTarget)) {
            group.classList.remove('rgi-drop-target-hover');
          }
        });
        group.addEventListener('drop', (e) => {
          if (!this.activeDrag) return;
          e.preventDefault();
          e.stopPropagation();
          group.classList.remove('rgi-drop-target-hover');
          const dragged = this.activeDrag;
          this.activeDrag = null;
          document.documentElement.classList.remove('rgi-dragging-chat');
          if (dragged.fromFolderId === folder.id) return;
          this.assignConversationsToFolder([dragged], folder.id);
        });

        const hasInstructions = Boolean(folder.instructions && folder.instructions.trim());

        const row = el(
          'div',
          {
            className: 'rgi-folder-row',
            attrs: {
              role: 'button',
              tabindex: '0',
              'aria-expanded': String(!folder.collapsed),
              title: hasInstructions ? `${folder.name} (has default instructions)` : folder.name,
            },
            events: {
              click: () => {
                folder.collapsed = !folder.collapsed;
                this.saveStore();
                this.renderSection();
              },
              keydown: (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  folder.collapsed = !folder.collapsed;
                  this.saveStore();
                  this.renderSection();
                }
              },
            },
          },
          [
            svgIcon(folder.collapsed ? ICONS.chevronRight : ICONS.chevronDown, 15),
            el('span', {
              className: 'rgi-folder-dot',
              style: { backgroundColor: folder.color },
            }),
            el('span', { className: 'rgi-folder-name', text: folder.name }),
            hasInstructions
              ? el(
                  'span',
                  {
                    className: 'rgi-folder-inst-icon',
                    attrs: { title: 'Has local default instructions', 'aria-hidden': 'true' },
                  },
                  [svgIcon(ICONS.note, 12)]
                )
              : null,
            el('span', { className: 'rgi-folder-count', text: String(items.length) }),
            el('div', { className: 'rgi-folder-actions' }, [
              el(
                'button',
                {
                  className: 'rgi-icon-btn rgi-folder-action-btn',
                  attrs: {
                    type: 'button',
                    title: `New chat in "${folder.name}"`,
                    'aria-label': `New chat in ${folder.name}`,
                  },
                  events: {
                    click: (e) => {
                      e.stopPropagation();
                      this.startNewChatInFolder(folder.id);
                    },
                  },
                },
                [svgIcon(ICONS.plus, 14)]
              ),
              el(
                'button',
                {
                  className: 'rgi-icon-btn rgi-folder-action-btn',
                  attrs: {
                    type: 'button',
                    title: `Edit "${folder.name}"`,
                    'aria-label': `Edit ${folder.name}`,
                  },
                  events: {
                    click: (e) => {
                      e.stopPropagation();
                      this.openFolderEditorModal(folder);
                    },
                  },
                },
                [svgIcon(ICONS.edit, 13)]
              ),
            ]),
          ]
        );

        group.appendChild(row);

        if (!folder.collapsed) {
          const itemsList = el('div', { className: 'rgi-folder-items' });
          if (items.length === 0) {
            itemsList.appendChild(
              el('div', {
                className: 'rgi-folder-empty-hint',
                text: 'Drag chats here or click +',
              })
            );
          } else {
            for (const item of items) {
              const isActive = activeKey && activeKey === item.key;
              const chatRow = el(
                'div',
                {
                  className: `rgi-folder-chat${isActive ? ' rgi-folder-chat-active' : ''}`,
                  attrs: {
                    role: 'button',
                    tabindex: '0',
                    draggable: 'true',
                    title: item.title,
                  },
                  dataset: {
                    rgiOwned: 'true',
                    rgiChatKey: item.key,
                    rgiFolderId: folder.id,
                  },
                  events: {
                    click: () => this.openFiledConversation(item),
                    keydown: (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        this.openFiledConversation(item);
                      }
                    },
                  },
                },
                [
                  svgIcon(ICONS.chat, 13),
                  el('span', { className: 'rgi-folder-chat-title', text: item.title }),
                  el(
                    'button',
                    {
                      className: 'rgi-icon-btn rgi-folder-chat-remove',
                      attrs: {
                        type: 'button',
                        title: 'Remove from folder (returns to Recent)',
                        'aria-label': `Remove ${item.title} from ${folder.name}`,
                      },
                      events: {
                        click: (e) => {
                          e.stopPropagation();
                          this.unfileConversations([item.key]);
                        },
                      },
                    },
                    [svgIcon(ICONS.close, 13)]
                  ),
                ]
              );
              itemsList.appendChild(chatRow);
            }
          }
          group.appendChild(itemsList);
        }

        body.appendChild(group);
      }

      this.sectionEl.appendChild(body);
    }

    openFiledConversation(item) {
      this.cancelPendingNewChat();
      const live = sel.findConversationById(item.id, { includeHiddenByFolders: true });
      if (live && live.linkEl && live.linkEl.isConnected) {
        live.linkEl.click();
        return;
      }
      const targetUrl = sel.buildConversationUrl(item.rawId || item.key);
      window.location.assign(targetUrl);
    }

    async assignConversationsToFolder(conversations, folderId) {
      const folder = this.getFolderById(folderId);
      if (!folder || !Array.isArray(conversations) || conversations.length === 0) return 0;

      let count = 0;
      const now = Date.now();
      for (const conv of conversations) {
        const key = canonicalKey(conv.key || conv.id || conv.rawId);
        if (!key) continue;
        const rawId = String(conv.rawId || key).replace(/^c_/, '');
        this.state.items[key] = {
          key,
          id: conv.id || `href:${rawId}`,
          rawId,
          folderId: folder.id,
          title: (conv.title && conv.title.trim()) || 'Untitled conversation',
          url: conv.url || sel.buildConversationUrl(rawId),
          addedAt: now + count,
        };
        count += 1;
      }

      if (count > 0) {
        folder.collapsed = false;
        this.state.sectionCollapsed = false;
        await this.saveStore();
        this.syncUI();
        root.features?.bulkDelete?.scheduleSync?.();
        showToast(
          count === 1
            ? `Moved to "${folder.name}".`
            : `Moved ${count} conversations to "${folder.name}".`,
          'success'
        );
      }
      return count;
    }

    async unfileConversations(keysOrIds) {
      if (!Array.isArray(keysOrIds) || keysOrIds.length === 0) return 0;
      let removed = 0;
      for (const id of keysOrIds) {
        const key = canonicalKey(id);
        if (this.state.items[key]) {
          delete this.state.items[key];
          removed += 1;
        }
      }
      if (removed > 0) {
        await this.saveStore();
        this.syncUI();
        root.features?.bulkDelete?.scheduleSync?.();
        showToast(
          removed === 1
            ? 'Returned conversation to Recent.'
            : `Returned ${removed} conversations to Recent.`,
          'info'
        );
      }
      return removed;
    }

    async onConversationsDeleted(deletedIds) {
      if (!Array.isArray(deletedIds) || deletedIds.length === 0) return;
      let changed = false;
      for (const id of deletedIds) {
        const key = canonicalKey(id);
        if (this.state.items[key]) {
          delete this.state.items[key];
          changed = true;
        }
      }
      if (changed) {
        await this.saveStore();
        this.scheduleSync();
      }
    }

    // ---- Drag & Drop handlers ----

    _onDragStart(event) {
      if (!this.isEnabled()) return;
      if (root.features?.bulkDelete?.selectionMode) return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      // Case 1: Dragging a chat from inside a folder
      const folderChat = target.closest('.rgi-folder-chat[data-rgi-chat-key]');
      if (folderChat) {
        const key = folderChat.dataset.rgiChatKey;
        const item = this.state.items[key];
        if (!item) return;
        this.activeDrag = {
          key: item.key,
          id: item.id,
          rawId: item.rawId,
          title: item.title,
          url: item.url,
          fromFolderId: item.folderId,
        };
        if (event.dataTransfer) {
          event.dataTransfer.effectAllowed = 'move';
          event.dataTransfer.setData('text/plain', item.title);
        }
        document.documentElement.classList.add('rgi-dragging-chat');
        return;
      }

      // Case 2: Dragging a conversation row from Recent
      const recentRow = target.closest('[data-rgi-drag-conv-id]');
      if (recentRow) {
        const convId = recentRow.dataset.rgiDragConvId;
        const conv = sel.findConversationById(convId, { includeHiddenByFolders: true });
        if (!conv) return;
        const key = canonicalKey(conv.id);
        const existing = this.state.items[key];
        this.activeDrag = {
          key,
          id: conv.id,
          rawId: conv.rawId,
          title: conv.title,
          url: conv.url || sel.buildConversationUrl(conv.rawId),
          fromFolderId: existing ? existing.folderId : null,
        };
        if (event.dataTransfer) {
          event.dataTransfer.effectAllowed = 'move';
          event.dataTransfer.setData('text/plain', conv.title);
        }
        document.documentElement.classList.add('rgi-dragging-chat');
      }
    }

    _onDragEnd() {
      this.activeDrag = null;
      document.documentElement.classList.remove('rgi-dragging-chat');
      document.querySelectorAll('.rgi-drop-target-hover').forEach((node) => {
        node.classList.remove('rgi-drop-target-hover');
      });
    }

    _onDragOverRecent(event) {
      if (!this.activeDrag || !this.activeDrag.fromFolderId) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('.rgi-folders-section')) return;
      const recentZone = target.closest('conversations-list, [data-test-id="all-conversations"], .conversations-container');
      if (!recentZone) return;
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
    }

    _onDropRecent(event) {
      if (!this.activeDrag || !this.activeDrag.fromFolderId) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('.rgi-folders-section')) return;
      const recentZone = target.closest('conversations-list, [data-test-id="all-conversations"], .conversations-container');
      if (!recentZone) return;
      event.preventDefault();
      const dragged = this.activeDrag;
      this.activeDrag = null;
      document.documentElement.classList.remove('rgi-dragging-chat');
      this.unfileConversations([dragged.key]);
    }

    // ---- New chat in folder (+) + Local default instructions ----

    async startNewChatInFolder(folderId) {
      const folder = this.getFolderById(folderId);
      if (!folder) return;

      // Snapshot all currently known conversation keys so we never mis-file an existing chat
      const knownKeys = new Set(Object.keys(this.state.items));
      const allLive = sel.getConversations({ excludePinned: false, includeHiddenByFolders: true });
      for (const c of allLive) {
        knownKeys.add(canonicalKey(c.id));
      }
      const curInfo = sel.getCurrentConversationInfo();
      if (curInfo) {
        knownKeys.add(canonicalKey(curInfo.id));
      }

      const pending = {
        accountKey: this.accountKey,
        folderId: folder.id,
        startedAt: Date.now(),
        knownKeys: Array.from(knownKeys),
        instructionsApplied: false,
      };
      this.savePendingToSession(pending);
      this.startPendingWatcher();
      this.renderSection();
      this.renderPendingPill();

      // Open a blank Gemini chat (prefer native New Chat button for instant SPA transition)
      const isAlreadyBlankApp = !curInfo;
      if (!isAlreadyBlankApp) {
        const newChatBtn = sel.findNewChatButton();
        if (newChatBtn) {
          newChatBtn.click();
        } else {
          window.location.assign(`${sel.getAccountPrefix()}/app`);
          return;
        }
      }

      if (folder.instructions && folder.instructions.trim()) {
        this.applyFolderInstructionsWhenReady(folder);
      } else {
        showToast(`New chat will be saved to "${folder.name}".`, 'info', 3200);
      }
    }

    async applyFolderInstructionsWhenReady(folder, force = false) {
      if (!folder || !folder.instructions || !folder.instructions.trim()) return;

      // Wait briefly for Gemini to navigate to blank /app and mount the composer
      await waitFor(() => !sel.getCurrentConversationInfo() && sel.findPromptEditor(), {
        timeoutMs: 3500,
        intervalMs: 80,
      });

      const editor = sel.findPromptEditor();
      if (!editor) return;

      await sleep(120);
      const currentText = (editor.value !== undefined ? editor.value : editor.textContent || '').trim();
      if (!force && currentText.length > 0) {
        return;
      }

      const inserted = sel.insertTextIntoPromptEditor(editor, folder.instructions.trim());
      if (inserted && this.pendingNewChat && this.pendingNewChat.folderId === folder.id) {
        this.pendingNewChat.instructionsApplied = true;
        this.savePendingToSession(this.pendingNewChat);
      }
    }

    startPendingWatcher() {
      if (this.pendingWatcherTimer !== null) return;
      this.pendingWatcherTimer = setInterval(() => {
        if (!this.pendingNewChat) {
          this.stopPendingWatcher();
          return;
        }
        if (Date.now() - this.pendingNewChat.startedAt > PENDING_MAX_AGE_MS) {
          this.cancelPendingNewChat();
          return;
        }
        this.checkPendingNewChatCapture();
      }, 450);
    }

    stopPendingWatcher() {
      if (this.pendingWatcherTimer !== null) {
        clearInterval(this.pendingWatcherTimer);
        this.pendingWatcherTimer = null;
      }
    }

    cancelPendingNewChat() {
      this.stopPendingWatcher();
      this.savePendingToSession(null);
      this.removePendingPill();
      if (this.sectionEl && this.sectionEl.isConnected) {
        this.renderSection();
      }
    }

    checkPendingNewChatCapture() {
      if (!this.pendingNewChat) return;
      const folder = this.getFolderById(this.pendingNewChat.folderId);
      if (!folder) {
        this.cancelPendingNewChat();
        return;
      }

      const currentInfo = sel.getCurrentConversationInfo();
      if (!currentInfo) return;

      const key = canonicalKey(currentInfo.id);
      const known = new Set(this.pendingNewChat.knownKeys || []);

      // If the user navigated to an already-existing conversation, cancel pending capture cleanly
      if (known.has(key)) {
        this.cancelPendingNewChat();
        return;
      }

      // Brand-new conversation created — file it into the pending folder!
      const live = sel.findConversationById(currentInfo.id, { includeHiddenByFolders: true });
      const convObj = {
        key,
        id: currentInfo.id,
        rawId: currentInfo.rawId,
        title: live?.title || 'New conversation',
        url: currentInfo.url,
      };

      this.cancelPendingNewChat();
      this.assignConversationsToFolder([convObj], folder.id);
    }

    renderPendingPill() {
      if (!this.isEnabled() || !this.pendingNewChat) {
        this.removePendingPill();
        return;
      }
      const folder = this.getFolderById(this.pendingNewChat.folderId);
      if (!folder) {
        this.cancelPendingNewChat();
        return;
      }

      this.removePendingPill();

      const hasInstructions = Boolean(folder.instructions && folder.instructions.trim());
      this.pendingPillEl = el(
        'div',
        {
          className: 'rgi-pending-pill',
          attrs: { role: 'status', 'aria-live': 'polite' },
          dataset: { rgiOwned: 'true' },
        },
        [
          el('span', {
            className: 'rgi-folder-dot',
            style: { backgroundColor: folder.color },
          }),
          el('span', {
            className: 'rgi-pending-pill-text',
            text: `New chat → ${folder.name}`,
          }),
          hasInstructions
            ? el(
                'button',
                {
                  className: 'rgi-pending-pill-btn',
                  attrs: {
                    type: 'button',
                    title: 'Insert this folder’s local instructions into the prompt',
                  },
                  events: {
                    click: () => {
                      this.applyFolderInstructionsWhenReady(folder, true);
                    },
                  },
                },
                [svgIcon(ICONS.note, 13), el('span', { text: 'Insert instructions' })]
              )
            : null,
          el(
            'button',
            {
              className: 'rgi-icon-btn rgi-pending-pill-close',
              attrs: {
                type: 'button',
                title: 'Cancel auto-filing for this chat',
                'aria-label': 'Cancel new chat in folder',
              },
              events: { click: () => this.cancelPendingNewChat() },
            },
            [svgIcon(ICONS.close, 14)]
          ),
        ]
      );

      document.body.appendChild(this.pendingPillEl);
    }

    removePendingPill() {
      if (this.pendingPillEl && this.pendingPillEl.isConnected) {
        this.pendingPillEl.remove();
      }
      this.pendingPillEl = null;
    }

    // ---- Modals (Create/Edit Folder & Bulk Move Picker) ----

    closeModal() {
      if (this.modalEl && this.modalEl.isConnected) {
        this.modalEl.remove();
      }
      this.modalEl = null;
    }

    _onKeyDown(event) {
      if (event.key === 'Escape' && this.modalEl && this.modalEl.isConnected) {
        event.preventDefault();
        this.closeModal();
      }
    }

    _onClickExistingRecent(event) {
      if (!this.pendingNewChat) return;
      if (root.features?.bulkDelete?.selectionMode) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('[data-rgi-owned="true"]')) return;
      if (target.closest('[data-test-id="conversation"], .conversation-items-container')) {
        this.cancelPendingNewChat();
      }
    }

    openFolderEditorModal(folder = null, onSaved = null) {
      this.closeModal();
      const isEdit = Boolean(folder);
      let selectedColor = folder ? folder.color : FOLDER_COLORS[0].hex;

      const nameInput = el('input', {
        className: 'rgi-field-input',
        attrs: {
          type: 'text',
          placeholder: 'e.g. Work, Coding, Travel…',
          maxlength: '60',
          value: folder ? folder.name : '',
          required: true,
        },
      });
      nameInput.value = folder ? folder.name : '';

      const swatchesWrap = el('div', { className: 'rgi-color-row', attrs: { role: 'radiogroup', 'aria-label': 'Folder color' } });
      const swatchBtns = [];
      for (const c of FOLDER_COLORS) {
        const btn = el('button', {
          className: `rgi-color-swatch${c.hex === selectedColor ? ' rgi-selected' : ''}`,
          attrs: {
            type: 'button',
            role: 'radio',
            'aria-checked': String(c.hex === selectedColor),
            'aria-label': c.name,
            title: c.name,
          },
          style: { backgroundColor: c.hex },
          events: {
            click: () => {
              selectedColor = c.hex;
              for (const entry of swatchBtns) {
                const active = entry.hex === selectedColor;
                entry.btn.classList.toggle('rgi-selected', active);
                entry.btn.setAttribute('aria-checked', String(active));
              }
            },
          },
        });
        swatchBtns.push({ hex: c.hex, btn });
        swatchesWrap.appendChild(btn);
      }

      const instructionsArea = el('textarea', {
        className: 'rgi-field-textarea',
        attrs: {
          rows: '4',
          maxlength: '4000',
          placeholder: 'Optional: context or prompt instructions to pre-fill when clicking + on this folder…',
        },
      });
      instructionsArea.value = folder ? folder.instructions || '' : '';

      const errorMsg = el('div', { className: 'rgi-field-error' });

      const submit = async () => {
        const trimmedName = nameInput.value.trim();
        if (!trimmedName) {
          errorMsg.textContent = 'Please enter a folder name.';
          nameInput.focus();
          return;
        }
        const trimmedInst = instructionsArea.value.trim();
        let savedFolder;
        if (isEdit) {
          folder.name = trimmedName;
          folder.color = selectedColor;
          folder.instructions = trimmedInst;
          savedFolder = folder;
        } else {
          savedFolder = {
            id: generateFolderId(),
            name: trimmedName,
            color: selectedColor,
            instructions: trimmedInst,
            collapsed: false,
            createdAt: Date.now(),
          };
          this.state.folders.push(savedFolder);
          this.state.sectionCollapsed = false;
        }

        await this.saveStore();
        this.closeModal();
        this.syncUI();
        showToast(isEdit ? `Updated folder "${savedFolder.name}".` : `Created folder "${savedFolder.name}".`, 'success');
        if (typeof onSaved === 'function') {
          onSaved(savedFolder);
        }
      };

      const form = el(
        'form',
        {
          className: 'rgi-modal-form',
          events: {
            submit: (e) => {
              e.preventDefault();
              submit();
            },
          },
        },
        [
          el('label', { className: 'rgi-field' }, [
            el('span', { className: 'rgi-field-label', text: 'Folder name' }),
            nameInput,
          ]),
          el('div', { className: 'rgi-field' }, [
            el('span', { className: 'rgi-field-label', text: 'Color' }),
            swatchesWrap,
          ]),
          el('label', { className: 'rgi-field' }, [
            el('span', { className: 'rgi-field-label', text: 'Local default instructions (optional)' }),
            instructionsArea,
            el('span', {
              className: 'rgi-field-hint',
              text: 'Stored locally. Pre-fills your prompt when starting a new chat (+) in this folder.',
            }),
          ]),
          errorMsg,
        ]
      );

      const leftActions = [];
      if (isEdit) {
        leftActions.push(
          el(
            'button',
            {
              className: 'rgi-btn rgi-btn-danger-ghost',
              attrs: {
                type: 'button',
                title: 'Removes the folder only — chats return safely to Recent',
              },
              events: {
                click: async () => {
                  await this.deleteFolder(folder.id);
                  this.closeModal();
                },
              },
            },
            [svgIcon(ICONS.trash, 14), el('span', { text: 'Delete folder' })]
          )
        );
      }

      const cancelBtn = el('button', {
        className: 'rgi-btn rgi-btn-secondary',
        text: 'Cancel',
        attrs: { type: 'button' },
        events: { click: () => this.closeModal() },
      });

      const saveBtn = el('button', {
        className: 'rgi-btn rgi-btn-primary',
        text: isEdit ? 'Save' : 'Create',
        attrs: { type: 'button' },
        events: { click: submit },
      });

      const actionsRow = el('div', { className: 'rgi-modal-actions rgi-modal-actions-split' }, [
        el('div', { className: 'rgi-modal-actions-left' }, leftActions),
        el('div', { className: 'rgi-modal-actions-right' }, [cancelBtn, saveBtn]),
      ]);

      const dialog = el(
        'div',
        {
          className: 'rgi-modal',
          attrs: {
            role: 'dialog',
            'aria-modal': 'true',
            'aria-labelledby': 'rgi-folder-modal-title',
          },
          dataset: { rgiOwned: 'true' },
          events: { click: (e) => e.stopPropagation() },
        },
        [
          el('h2', {
            id: 'rgi-folder-modal-title',
            className: 'rgi-modal-title',
            text: isEdit ? 'Edit folder' : 'New folder',
          }),
          form,
          actionsRow,
        ]
      );

      this.modalEl = el(
        'div',
        {
          className: 'rgi-modal-backdrop',
          dataset: { rgiOwned: 'true' },
          events: { click: () => this.closeModal() },
        },
        [dialog]
      );

      document.body.appendChild(this.modalEl);
      nameInput.focus();
      nameInput.select();
    }

    async deleteFolder(folderId) {
      const folder = this.getFolderById(folderId);
      if (!folder) return;

      if (this.pendingNewChat?.folderId === folderId) {
        this.cancelPendingNewChat();
      }

      this.state.folders = this.state.folders.filter((f) => f.id !== folderId);
      let returnedCount = 0;
      for (const [key, item] of Object.entries(this.state.items)) {
        if (item.folderId === folderId) {
          delete this.state.items[key];
          returnedCount += 1;
        }
      }

      await this.saveStore();
      this.syncUI();
      root.features?.bulkDelete?.scheduleSync?.();

      showToast(
        returnedCount > 0
          ? `Deleted folder "${folder.name}" (${returnedCount} chat${returnedCount > 1 ? 's' : ''} returned to Recent).`
          : `Deleted folder "${folder.name}".`,
        'info'
      );
    }

    openMoveModal(conversations, onDone = null) {
      if (!Array.isArray(conversations) || conversations.length === 0) return;
      this.closeModal();

      const count = conversations.length;
      const anyCurrentlyFiled = conversations.some((c) => Boolean(this.state.items[canonicalKey(c.id)]));

      const listEl = el('div', { className: 'rgi-move-list' });

      for (const folder of this.state.folders) {
        const itemCount = this.getItemsInFolder(folder.id).length;
        listEl.appendChild(
          el(
            'button',
            {
              className: 'rgi-move-option',
              attrs: { type: 'button' },
              events: {
                click: async () => {
                  this.closeModal();
                  await this.assignConversationsToFolder(conversations, folder.id);
                  if (typeof onDone === 'function') onDone();
                },
              },
            },
            [
              el('span', { className: 'rgi-folder-dot', style: { backgroundColor: folder.color } }),
              el('span', { className: 'rgi-move-option-name', text: folder.name }),
              el('span', { className: 'rgi-folder-count', text: String(itemCount) }),
            ]
          )
        );
      }

      listEl.appendChild(
        el(
          'button',
          {
            className: 'rgi-move-option rgi-move-option-new',
            attrs: { type: 'button' },
            events: {
              click: () => {
                this.openFolderEditorModal(null, async (createdFolder) => {
                  await this.assignConversationsToFolder(conversations, createdFolder.id);
                  if (typeof onDone === 'function') onDone();
                });
              },
            },
          },
          [
            svgIcon(ICONS.plus, 15),
            el('span', { className: 'rgi-move-option-name', text: 'Create new folder…' }),
          ]
        )
      );

      if (anyCurrentlyFiled) {
        listEl.appendChild(
          el(
            'button',
            {
              className: 'rgi-move-option rgi-move-option-unfile',
              attrs: { type: 'button' },
              events: {
                click: async () => {
                  this.closeModal();
                  await this.unfileConversations(conversations.map((c) => c.id));
                  if (typeof onDone === 'function') onDone();
                },
              },
            },
            [
              svgIcon(ICONS.unfile, 15),
              el('span', { className: 'rgi-move-option-name', text: 'Remove from folder (return to Recent)' }),
            ]
          )
        );
      }

      const cancelBtn = el('button', {
        className: 'rgi-btn rgi-btn-secondary',
        text: 'Cancel',
        attrs: { type: 'button' },
        events: { click: () => this.closeModal() },
      });

      const dialog = el(
        'div',
        {
          className: 'rgi-modal',
          attrs: {
            role: 'dialog',
            'aria-modal': 'true',
            'aria-labelledby': 'rgi-move-modal-title',
          },
          dataset: { rgiOwned: 'true' },
          events: { click: (e) => e.stopPropagation() },
        },
        [
          el('h2', {
            id: 'rgi-move-modal-title',
            className: 'rgi-modal-title',
            text: `Move ${count} conversation${count > 1 ? 's' : ''}`,
          }),
          el('p', {
            className: 'rgi-modal-desc',
            text: 'Choose a destination folder or create a new one.',
          }),
          listEl,
          el('div', { className: 'rgi-modal-actions' }, [cancelBtn]),
        ]
      );

      this.modalEl = el(
        'div',
        {
          className: 'rgi-modal-backdrop',
          dataset: { rgiOwned: 'true' },
          events: { click: () => this.closeModal() },
        },
        [dialog]
      );

      document.body.appendChild(this.modalEl);
      cancelBtn.focus();
    }
  }

  root.features = root.features || {};
  root.features.folders = new FoldersFeature();
})();
