(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el } = root.dom;
  const sel = root.selectors;
  const { BulkDeleteSidebarTrigger, BulkDeleteProgressView, renderSelectionToolbarControls } =
    root.bulkDelete;

  class BulkDeleteToolbar {
    constructor(controller) {
      this.ctrl = controller;
      this.sidebarTrigger = new BulkDeleteSidebarTrigger(controller);
      this.progressView = new BulkDeleteProgressView(controller);
      this.toolbarEl = null;
    }

    ensureSidebarTrigger(sidebar) {
      this.sidebarTrigger.ensure(sidebar);
    }

    removeSidebarTrigger() {
      this.sidebarTrigger.remove();
    }

    ensureToolbar(sidebar) {
      if (!this.toolbarEl) {
        this.toolbarEl = el('div', {
          className: 'rgi-toolbar',
          attrs: { role: 'region', 'aria-label': 'Bulk select folders and conversations' },
          dataset: { rgiOwned: 'true' },
        });
      }

      const topAnchor =
        sidebar.querySelector('.rgi-folders-section[data-rgi-owned="true"]') ||
        sidebar.querySelector('.rgi-trash-section[data-rgi-owned="true"]');
      if (topAnchor && topAnchor.parentElement) {
        const alreadyAbove =
          this.toolbarEl.isConnected &&
          this.toolbarEl.parentElement === topAnchor.parentElement &&
          this.toolbarEl.nextElementSibling === topAnchor;
        if (!alreadyAbove) {
          topAnchor.parentElement.insertBefore(this.toolbarEl, topAnchor);
        }
        return;
      }

      if (this.toolbarEl.isConnected && sidebar.contains(this.toolbarEl)) return;

      const listContainer = sel.findConversationsListContainer(sidebar);
      if (listContainer) {
        const triggerWrap = this.sidebarTrigger.triggerWrap;
        if (triggerWrap && triggerWrap.parentElement === listContainer) {
          triggerWrap.insertAdjacentElement('afterend', this.toolbarEl);
        } else {
          listContainer.insertBefore(this.toolbarEl, listContainer.firstChild);
        }
        return;
      }

      const recentHeader = sel.findRecentHeader(sidebar);
      if (recentHeader) {
        const anchor =
          recentHeader.parentElement && recentHeader.parentElement.classList.contains('rgi-recent-header-row')
            ? recentHeader.parentElement
            : recentHeader;
        anchor.insertAdjacentElement('afterend', this.toolbarEl);
        return;
      }

      sidebar.insertBefore(this.toolbarEl, sidebar.firstChild);
    }

    removeToolbar() {
      if (this.toolbarEl) {
        delete this.toolbarEl.dataset.rgiRenderSig;
        if (this.toolbarEl.isConnected) {
          this.toolbarEl.remove();
        }
      }
    }

    render() {
      if (!this.toolbarEl) return;
      if (this.ctrl.isDeleting) {
        delete this.toolbarEl.dataset.rgiRenderSig;
        if (this.progressView.isMounted()) {
          this.progressView.update();
          return;
        }
        this.toolbarEl.textContent = '';
        this.progressView.mountInto(this.toolbarEl);
        return;
      }
      this.progressView.reset();
      renderSelectionToolbarControls(this.toolbarEl, this.ctrl);
    }

    updateProgressUI() {
      if (!this.toolbarEl || !this.ctrl.isDeleting) return;
      delete this.toolbarEl.dataset.rgiRenderSig;
      if (!this.progressView.isMounted()) {
        this.toolbarEl.textContent = '';
        this.progressView.mountInto(this.toolbarEl);
        return;
      }
      this.progressView.update();
    }
  }

  root.bulkDelete = Object.assign(root.bulkDelete || {}, { BulkDeleteToolbar });
})();
