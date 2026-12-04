(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { canonicalKey } = root.dom;
  const sel = root.selectors;

  // Manages Drag & Drop for conversations (Recent <-> Folders) and nesting/promoting folders
  class FoldersDragDrop {
    constructor(controller) {
      this.ctrl = controller;

      this._onDragStart = this._onDragStart.bind(this);
      this._onDragEnd = this._onDragEnd.bind(this);
      this._onDragOverRecent = this._onDragOverRecent.bind(this);
      this._onDropRecent = this._onDropRecent.bind(this);
    }

    get activeDrag() {
      return root.activeDrag || null;
    }

    set activeDrag(val) {
      root.activeDrag = val;
    }

    get store() {
      return this.ctrl.store;
    }

    init() {
      document.addEventListener('dragstart', this._onDragStart, false);
      document.addEventListener('dragend', this._onDragEnd, false);
      document.addEventListener('dragover', this._onDragOverRecent, false);
      document.addEventListener('drop', this._onDropRecent, false);
    }

    clearVisuals() {
      document.documentElement.classList.remove('rgi-dragging-chat');
      document
        .querySelectorAll('.rgi-drop-target-hover, .rgi-drop-before, .rgi-drop-after')
        .forEach((node) => {
          node.classList.remove('rgi-drop-target-hover', 'rgi-drop-before', 'rgi-drop-after');
        });
    }

    // Allows dropping a subfolder onto the "Folders" header to promote it to top-level
    attachHeaderDropTarget(headerEl) {
      headerEl.addEventListener('dragover', (e) => {
        if (!this.activeDrag || this.activeDrag.kind !== 'folder') return;
        if (!this.store.canMoveFolderUnder(this.activeDrag.folderId, null)) return;
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
        headerEl.classList.add('rgi-drop-target-hover');
      });
      headerEl.addEventListener('dragleave', (e) => {
        if (!headerEl.contains(e.relatedTarget)) {
          headerEl.classList.remove('rgi-drop-target-hover');
        }
      });
      headerEl.addEventListener('drop', (e) => {
        if (!e.isTrusted || !this.activeDrag || this.activeDrag.kind !== 'folder') return;
        e.preventDefault();
        e.stopPropagation();
        headerEl.classList.remove('rgi-drop-target-hover');
        const dragged = this.activeDrag;
        this.activeDrag = null;
        this.clearVisuals();
        if (this.store.canMoveFolderUnder(dragged.folderId, null)) {
          this.ctrl.moveFolderToParent(dragged.folderId, null);
        }
      });
    }

    // Allows dropping conversations onto a folder, or folders before/after (reorder) or inside (nest)
    attachFolderRowDropTarget(rowEl, folder, inSelectionMode) {
      const resolveFolderDropZone = (event) => {
        const rect = rowEl.getBoundingClientRect();
        if (!rect.height) return 'inside';
        const relY = (event.clientY - rect.top) / rect.height;
        const canReorder = this.store.canReorderFolderRelativeTo(this.activeDrag.folderId, folder.id);
        const canNest = this.store.canMoveFolderUnder(this.activeDrag.folderId, folder.id);
        if (canReorder && relY < 0.28) return 'before';
        if (canReorder && relY > 0.72) return 'after';
        if (canNest) return 'inside';
        if (canReorder) return relY < 0.5 ? 'before' : 'after';
        return null;
      };

      const clearRowClasses = () => {
        rowEl.classList.remove('rgi-drop-target-hover', 'rgi-drop-before', 'rgi-drop-after');
      };

      rowEl.addEventListener('dragover', (e) => {
        if (!this.activeDrag || inSelectionMode) return;
        if (this.activeDrag.kind === 'folder') {
          const zone = resolveFolderDropZone(e);
          if (!zone) return;
          e.preventDefault();
          e.stopPropagation();
          if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
          clearRowClasses();
          rowEl.classList.add(
            zone === 'before'
              ? 'rgi-drop-before'
              : zone === 'after'
                ? 'rgi-drop-after'
                : 'rgi-drop-target-hover'
          );
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
        rowEl.classList.add('rgi-drop-target-hover');
      });
      rowEl.addEventListener('dragleave', (e) => {
        if (!rowEl.contains(e.relatedTarget)) {
          clearRowClasses();
        }
      });
      rowEl.addEventListener('drop', (e) => {
        if (!e.isTrusted || !this.activeDrag || inSelectionMode) return;
        e.preventDefault();
        e.stopPropagation();
        const dragged = this.activeDrag;
        const zone = dragged.kind === 'folder' ? resolveFolderDropZone(e) : 'inside';
        clearRowClasses();
        this.activeDrag = null;
        this.clearVisuals();

        if (dragged.kind === 'folder') {
          if (zone === 'before' || zone === 'after') {
            this.ctrl.reorderFolder(dragged.folderId, folder.id, zone);
          } else if (zone === 'inside' && this.store.canMoveFolderUnder(dragged.folderId, folder.id)) {
            this.ctrl.moveFolderToParent(dragged.folderId, folder.id);
          }
          return;
        }
        if (dragged.kind === 'chat' && dragged.fromFolderId !== folder.id) {
          this.ctrl.assignConversationsToFolder([dragged], folder.id);
        }
      });
    }

    _onDragStart(event) {
      if (!event.isTrusted || !this.ctrl.isEnabled() || root.features?.bulkDelete?.selectionMode) return;
      const target = event.target;
      if (!(target instanceof Element)) return;

      const folderChat = target.closest('.rgi-folder-chat[data-rgi-chat-key]');
      if (folderChat) {
        const item = this.store.state.items[folderChat.dataset.rgiChatKey];
        if (!item) return;
        this.activeDrag = {
          kind: 'chat',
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

      const folderRow = target.closest('.rgi-folder-row[data-rgi-drag-folder-id]');
      if (folderRow) {
        const folder = this.store.getFolderById(folderRow.dataset.rgiDragFolderId);
        if (!folder) return;
        this.activeDrag = { kind: 'folder', folderId: folder.id };
        if (event.dataTransfer) {
          event.dataTransfer.effectAllowed = 'move';
          event.dataTransfer.setData('text/plain', folder.name);
        }
        document.documentElement.classList.add('rgi-dragging-chat');
        return;
      }

      const recentRow = target.closest('[data-rgi-drag-conv-id]');
      if (recentRow) {
        const conv = sel.findConversationById(recentRow.dataset.rgiDragConvId, {
          includeHiddenByFolders: true,
        });
        if (!conv) return;
        const key = canonicalKey(conv.id);
        if (!key) return;
        const existing = this.store.state.items[key];
        this.activeDrag = {
          kind: 'chat',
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
      this.clearVisuals();
    }

    _onDragOverRecent(event) {
      if (!this.activeDrag || this.activeDrag.kind !== 'chat' || !this.activeDrag.fromFolderId) return;
      const target = event.target;
      if (!(target instanceof Element) || target.closest('.rgi-folders-section')) return;
      if (!target.closest('conversations-list, [data-test-id="all-conversations"], .conversations-container')) {
        return;
      }
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
    }

    _onDropRecent(event) {
      if (!event.isTrusted || !this.activeDrag || this.activeDrag.kind !== 'chat' || !this.activeDrag.fromFolderId) {
        return;
      }
      const target = event.target;
      if (!(target instanceof Element) || target.closest('.rgi-folders-section')) return;
      if (!target.closest('conversations-list, [data-test-id="all-conversations"], .conversations-container')) {
        return;
      }
      event.preventDefault();
      const dragged = this.activeDrag;
      this.activeDrag = null;
      this.clearVisuals();
      this.ctrl.unfileConversations([dragged.key]);
    }
  }

  root.folders = Object.assign(root.folders || {}, { FoldersDragDrop });
})();
