(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { waitFor, sleep, canonicalKey, showToast } = root.dom;
  const sel = root.selectors;
  const {
    PENDING_MAX_AGE_MS,
    MAX_KNOWN_KEYS,
    scrubLegacyPendingKey,
    loadPendingChat,
    savePendingChat,
    buildPendingChatPill,
  } = root.folders;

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
      scrubLegacyPendingKey();

      if (!this.ctrl.isEnabled()) return;

      const restored = await loadPendingChat(this.store);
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

    async _setPending(pending) {
      this.pending = pending;
      await savePendingChat(pending);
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

      await this._setPending({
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
        await this._setPending(this.pending);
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
      this._setPending(null);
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

      if (this.pillEl && this.pillEl.isConnected && this.pillEl.dataset.rgiFolderId === folder.id) {
        return;
      }

      this.removePill();
      this.pillEl = buildPendingChatPill(this.store, folder, {
        onInsertInstructions: () => this.applyInstructionsWhenReady(folder.id, true),
        onCancel: () => this.cancel(),
      });
      this.pillEl.dataset.rgiFolderId = folder.id;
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
