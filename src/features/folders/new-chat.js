(() => {
  'use strict';

  const root = (globalThis.ReGroupIni = globalThis.ReGroupIni || {});
  const { el, svgIcon, waitFor, sleep, canonicalKey, showToast } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;
  const { buildFolderBadge } = root.folders;

  const PENDING_SESSION_KEY = 'rgi_pending_folder_v1';
  const PENDING_MAX_AGE_MS = 30 * 60 * 1000;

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

    init() {
      document.addEventListener('click', this._onClickExistingRecent, true);
      if (!this.ctrl.isEnabled()) return;

      const restored = this._loadFromSession();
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

    _loadFromSession() {
      try {
        const raw = sessionStorage.getItem(PENDING_SESSION_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || parsed.accountKey !== this.store.accountKey) return null;
        if (Date.now() - (Number(parsed.startedAt) || 0) > PENDING_MAX_AGE_MS) {
          sessionStorage.removeItem(PENDING_SESSION_KEY);
          return null;
        }
        if (!this.store.getFolderById(parsed.folderId)) {
          sessionStorage.removeItem(PENDING_SESSION_KEY);
          return null;
        }
        return parsed;
      } catch {
        return null;
      }
    }

    _saveToSession(pending) {
      this.pending = pending;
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

    async startInFolder(folderId) {
      const folder = this.store.getFolderById(folderId);
      if (!folder) return;

      const knownKeys = new Set(Object.keys(this.store.state.items));
      const allLive = sel.getConversations({ excludePinned: false, includeHiddenByFolders: true });
      for (const c of allLive) knownKeys.add(canonicalKey(c.id));

      const curInfo = sel.getCurrentConversationInfo();
      if (curInfo) knownKeys.add(canonicalKey(curInfo.id));

      this._saveToSession({
        accountKey: this.store.accountKey,
        folderId: folder.id,
        startedAt: Date.now(),
        knownKeys: Array.from(knownKeys),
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
        this._saveToSession(this.pending);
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
      this._stopWatcher();
      this._saveToSession(null);
      this.removePill();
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
      if (!this.pending) return;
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
