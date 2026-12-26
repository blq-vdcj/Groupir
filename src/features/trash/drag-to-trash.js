(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey, showToast } = root.dom;
  const sel = root.selectors;

  class TrashDragDrop {
    constructor(controller) {
      this.ctrl = controller;
      this._onFallbackDragStart = this._onFallbackDragStart.bind(this);
      this._onFallbackDragEnd = this._onFallbackDragEnd.bind(this);
    }

    init() {
      document.addEventListener('dragstart', this._onFallbackDragStart, false);
      document.addEventListener('dragend', this._onFallbackDragEnd, false);
    }

    clearVisuals() {
      document.documentElement.classList.remove('rgi-dragging-chat');
      document.querySelectorAll('.rgi-drop-target-hover').forEach((node) => {
        node.classList.remove('rgi-drop-target-hover');
      });
    }

    _onFallbackDragStart(event) {
      if (!event.isTrusted || !this.ctrl.isEnabled() || root.features?.folders?.isEnabled()) return;
      if (root.features?.bulkDelete?.selectionMode || this.ctrl.isPurging) return;
      const target = event.target;
      if (!(target instanceof Element)) return;

      const recentRow = target.closest('[data-rgi-drag-conv-id]');
      if (!recentRow) return;
      const conv = sel.findConversationById(recentRow.dataset.rgiDragConvId, {
        includeHiddenByFolders: true,
      });
      if (!conv) return;
      const key = canonicalKey(conv.id);
      if (!key) return;

      root.activeDrag = {
        kind: 'chat',
        key,
        id: conv.id,
        rawId: conv.rawId,
        title: conv.title,
        url: conv.url || sel.buildConversationUrl(conv.rawId),
        fromFolderId: null,
      };
      if (event.dataTransfer) {
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', conv.title);
      }
      document.documentElement.classList.add('rgi-dragging-chat');
    }

    _onFallbackDragEnd() {
      if (root.features?.folders?.isEnabled()) return;
      root.activeDrag = null;
      this.clearVisuals();
    }

    attachDropTarget(btn) {
      btn.addEventListener('dragover', (e) => {
        const dragged = root.activeDrag;
        if (!dragged || this.ctrl.isPurging || root.features?.bulkDelete?.selectionMode) return;
        if (dragged.kind !== 'chat' && dragged.kind !== 'folder') return;
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
        btn.classList.add('rgi-drop-target-hover');
      });

      btn.addEventListener('dragleave', (e) => {
        if (!btn.contains(e.relatedTarget)) {
          btn.classList.remove('rgi-drop-target-hover');
        }
      });

      btn.addEventListener('drop', async (e) => {
        const dragged = root.activeDrag;
        if (!e.isTrusted || !dragged || this.ctrl.isPurging || root.features?.bulkDelete?.selectionMode) return;
        if (dragged.kind !== 'chat' && dragged.kind !== 'folder') return;
        e.preventDefault();
        e.stopPropagation();
        root.activeDrag = null;
        this.clearVisuals();

        if (dragged.kind === 'folder') {
          await root.features?.folders?.deleteFolder?.(dragged.folderId);
          return;
        }
        await this._handleDropConversation(dragged);
      });
    }

    async _handleDropConversation(dragged) {
      const foldersApi = root.features?.folders;
      const folderInfo = foldersApi?.getFolderInfoForConversation?.(dragged.id) || null;
      const originalFolderId = dragged.fromFolderId || folderInfo?.folderId || null;
      const originalFolderName =
        folderInfo?.folderName ||
        (originalFolderId ? foldersApi?.getFolderPathLabel?.(originalFolderId) : '') ||
        '';

      if (originalFolderId && foldersApi?.onConversationsDeleted) {
        await foldersApi.onConversationsDeleted([dragged.id]);
      }

      const res = await this.ctrl.moveToTrash({
        conversations: [
          {
            id: dragged.id,
            rawId: dragged.rawId,
            title: dragged.title,
            url: dragged.url || sel.buildConversationUrl(dragged.rawId),
            originalFolderId,
            originalFolderName,
          },
        ],
      });

      if (res.addedConvs > 0) {
        const policy = this.ctrl.getPolicy();
        showToast(
          `Moved "${dragged.title}" to Trash (${
            policy === 'manual' ? 'manual purge' : `auto-purge: ${this.ctrl.getPolicyLabel()}`
          }).`,
          'info'
        );
      }
    }
  }

  root.trash = Object.assign(root.trash || {}, { TrashDragDrop });
})();
