(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, waitFor, sleep, canonicalKey, showToast } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;
  const { buildFolderBadge } = root.folders;

  // Stored in isolated extension storage (never exposed to gemini.google.com page scripts)
  const PENDING_STORAGE_KEY = root.schema.STORAGE_KEYS.PENDING_CHAT;
  const LEGACY_SESSION_KEY = 'rgi_pending_folder_v1';
  const PENDING_MAX_AGE_MS = 30 * 60 * 1000;
  const MAX_KNOWN_KEYS = 5000;

  class FolderNewChatManager {
    constructor(controller) {
      this.ctrl = controller;
      this.pending = null;
      this.watcherTimer = null;
      this.pillEl = null;

      this._onClickExistingRecent = this._onClickExistingRecent.bind(this);
    }

    get store() {
      return this.ctrl.store;
    }

    get activeFolderId() {
      return this.pending ? this.pending.folderId : null;
    }

    async init() {
      document.addEventListener('click', this._onClickExistingRecent, true);

      // Scrub any legacy key from page-shared sessionStorage
      try {
        sessionStorage.removeItem(LEGACY_SESSION_KEY);
      } catch {
        // Ignore restricted storage contexts
      }

      if (!this.ctrl.isEnabled()) return;

      const restored = await this._loadPending();
      if (restored) {
        this.pending = restored;
        this._startWatcher();
        this.renderPill();
        const effective = this.store.getEffectiveInstructions(restored.folderId);
        if (effective.text && !restored.instructionsApplied) {
          this.applyInstructionsWhenReady(restored.folderId);
        }
      }
    }

    async _loadPending() {
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.local) return null;
      try {
        const res = await api.storage.local.get(PENDING_STORAGE_KEY);
        const parsed = res ? res[PENDING_STORAGE_KEY] : null;
        if (!parsed || typeof parsed !== 'object') return null;

        const startedAt = Number(parsed.startedAt);
        const expired = !Number.isFinite(startedAt) || Date.now() - startedAt > PENDING_MAX_AGE_MS;
        if (expired) {
          await api.storage.local.remove(PENDING_STORAGE_KEY);
          return null;
        }
        if (parsed.accountKey !== this.store.accountKey) return null;

        const folderId = typeof parsed.folderId === 'string' ? parsed.folderId : '';
        if (!folderId || !this.store.getFolderById(folderId)) {
          await api.storage.local.remove(PENDING_STORAGE_KEY);
          return null;
        }

        const rawKeys = Array.isArray(parsed.knownKeys) ? parsed.knownKeys.slice(0, MAX_KNOWN_KEYS) : [];
        const knownKeys = rawKeys.map(canonicalKey).filter(Boolean);

        return {
          accountKey: this.store.accountKey,
          folderId,
          startedAt,
          knownKeys,
          instructionsApplied: Boolean(parsed.instructionsApplied),
        };
      } catch {
        return null;
      }
    }

    async _savePending(pending) {
      this.pending = pending;
      const api = root.extApi;
      if (!api || !api.storage || !api.storage.local) return;
      try {
        if (pending) {
          await api.storage.local.set({ [PENDING_STORAGE_KEY]: pending });
        } else {
          await api.storage.local.remove(PENDING_STORAGE_KEY);
        }
      } catch {
        // Ignore storage write errors in restricted contexts
      }
    }

    async startInFolder(folderId) {
      const folder = this.store.getFolderById(folderId);
      if (!folder) return;

      const knownKeys = new Set(Object.keys(this.store.state.items));
      const allLive = sel.getConversations({ excludePinned: false, includeHiddenByFolders: true });
      for (const c of allLive) {
        const k = canonicalKey(c.id);
        if (k) knownKeys.add(k);
      }

      const curInfo = sel.getCurrentConversationInfo();
      if (curInfo) {
        const k = canonicalKey(curInfo.id);
        if (k) knownKeys.add(k);
      }

      await this._savePending({
        accountKey: this.store.accountKey,
        folderId: folder.id,
        startedAt: Date.now(),
        knownKeys: Array.from(knownKeys).slice(0, MAX_KNOWN_KEYS),
        instructionsApplied: false,
      });
      this._startWatcher();
      this.ctrl.renderSection();
      this.renderPill();

      if (curInfo) {
        const newChatBtn = sel.findNewChatButton();
        if (newChatBtn) {
          newChatBtn.click();
        } else {
          window.location.assign(`${sel.getAccountPrefix()}/app`);
          return;
        }
      }

      const effective = this.store.getEffectiveInstructions(folder.id);
      if (effective.text) {
        this.applyInstructionsWhenReady(folder.id);
      } else {
        showToast(
          `New chat will be saved to "${this.store.getFolderPathLabel(folder.id)}".`,
          'info',
          3200
        );
      }
    }

    async applyInstructionsWhenReady(folderId, force = false) {
      const effective = this.store.getEffectiveInstructions(folderId);
      if (!effective.text) return;

      await waitFor(() => !sel.getCurrentConversationInfo() && sel.findPromptEditor(), {
        timeoutMs: 3500,
        intervalMs: 80,
      });

      const editor = sel.findPromptEditor();
      if (!editor) return;

      await sleep(120);
      const currentText = (editor.value !== undefined ? editor.value : editor.textContent || '').trim();
      if (!force && currentText.length > 0) return;

      const inserted = sel.insertTextIntoPromptEditor(editor, effective.text);
      if (inserted && this.pending && this.pending.folderId === folderId) {
        this.pending.instructionsApplied = true;
        await this._savePending(this.pending);
      }
    }

    _startWatcher() {
      if (this.watcherTimer !== null) return;
      this.watcherTimer = setInterval(() => {
        if (!this.pending) {
          this._stopWatcher();
          return;
        }
        if (Date.now() - this.pending.startedAt > PENDING_MAX_AGE_MS) {
          this.cancel();
          return;
        }
        this.checkCapture();
      }, 450);
    }

    _stopWatcher() {
      if (this.watcherTimer !== null) {
        clearInterval(this.watcherTimer);
        this.watcherTimer = null;
      }
    }

    cancel() {
      const hadState = Boolean(this.pending || this.watcherTimer || this.pillEl);
      this._stopWatcher();
      this.removePill();
      if (!hadState) return;
      this._savePending(null);
      this.ctrl.renderSection();
    }

    checkCapture() {
      if (!this.pending) return;
      const folder = this.store.getFolderById(this.pending.folderId);
      if (!folder) {
        this.cancel();
        return;
      }

      const currentInfo = sel.getCurrentConversationInfo();
      if (!currentInfo) return;

      const key = canonicalKey(currentInfo.id);
      if (!key) return;
      const known = new Set(this.pending.knownKeys || []);
      if (known.has(key)) {
        this.cancel();
        return;
      }

      const live = sel.findConversationById(currentInfo.id, { includeHiddenByFolders: true });
      const convObj = {
        key,
        id: currentInfo.id,
        rawId: currentInfo.rawId,
        title: live?.title || 'New conversation',
        url: currentInfo.url,
      };

      this.cancel();
      this.ctrl.assignConversationsToFolder([convObj], folder.id);
    }

    renderPill() {
      if (!this.ctrl.isEnabled() || !this.pending) {
        this.removePill();
        return;
      }
      const folder = this.store.getFolderById(this.pending.folderId);
      if (!folder) {
        this.cancel();
        return;
      }

      this.removePill();

      const effective = this.store.getEffectiveInstructions(folder.id);
      const depth = this.store.getFolderDepth(folder.id);
      this.pillEl = el(
        'div',
        {
          className: 'rgi-pending-pill',
          attrs: { role: 'status', 'aria-live': 'polite' },
          dataset: { rgiOwned: 'true' },
        },
        [
          buildFolderBadge(folder, depth, 'sm'),
          el('span', {
            className: 'rgi-pending-pill-text',
            text: `New chat → ${this.store.getFolderPathLabel(folder.id)}`,
          }),
          effective.text
            ? el(
                'button',
                {
                  className: 'rgi-pending-pill-btn',
                  attrs: {
                    type: 'button',
                    title: 'Insert local default instructions into the prompt',
                  },
                  events: {
                    click: () => this.applyInstructionsWhenReady(folder.id, true),
                  },
                },
                [svgIcon(UI_ICONS.note, 13), el('span', { text: 'Insert instructions' })]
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
              events: { click: () => this.cancel() },
            },
            [svgIcon(UI_ICONS.close, 14)]
          ),
        ]
      );

      document.body.appendChild(this.pillEl);
    }

    removePill() {
      if (this.pillEl && this.pillEl.isConnected) {
        this.pillEl.remove();
      }
      this.pillEl = null;
    }

    _onClickExistingRecent(event) {
      if (!event.isTrusted || !this.pending) return;
      if (root.features?.bulkDelete?.selectionMode) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('[data-rgi-owned="true"]')) return;
      if (target.closest('[data-test-id="conversation"], .conversation-items-container')) {
        this.cancel();
      }
    }
  }

  root.folders = Object.assign(root.folders || {}, { FolderNewChatManager });
})();
