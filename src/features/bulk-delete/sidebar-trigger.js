(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;
  const sel = root.selectors;

  class BulkDeleteSidebarTrigger {
    constructor(controller) {
      this.ctrl = controller;
      this.triggerWrap = null;
      this.triggerBtn = null;
    }

    ensure(sidebar) {
      const ctrl = this.ctrl;
      if (!ctrl.settings.showSidebarTrigger || ctrl.selectionMode) {
        this.remove();
        return;
      }

      const recentHeader = sel.findRecentHeader(sidebar);
      const listContainer = sel.findConversationsListContainer(sidebar);
      if (!recentHeader && !listContainer) return;

      if (!this.triggerBtn) {
        this.triggerBtn = el(
          'button',
          {
            className: 'rgi-trigger-btn',
            attrs: {
              type: 'button',
              title: 'Groupir — Multi-select Recent conversations (Alt+Shift+S)',
              'aria-pressed': 'false',
            },
            dataset: { rgiOwned: 'true' },
            events: {
              click: (e) => {
                e.preventDefault();
                e.stopPropagation();
                ctrl.toggleSelectionMode();
              },
            },
          },
          [
            svgIcon(UI_ICONS.checklist, 15),
            el('span', { className: 'rgi-trigger-label', text: 'Select' }),
          ]
        );
      }

      this.triggerBtn.setAttribute('aria-pressed', String(ctrl.selectionMode));
      this.triggerBtn.classList.toggle('rgi-active', ctrl.selectionMode);
      this.triggerBtn.disabled = ctrl.isDeleting;

      if (this.triggerBtn.isConnected && sidebar.contains(this.triggerBtn)) return;

      if (recentHeader && recentHeader.parentElement) {
        const headerParent = recentHeader.parentElement;
        const parentHasConvs = Boolean(
          headerParent.querySelector('[data-test-id="conversation"], .conversation-items-container')
        );
        const nonOwnedChildren = Array.from(headerParent.children).filter(
          (child) => !sel.isOwnedByExtension(child)
        );

        if (!parentHasConvs && nonOwnedChildren.length <= 2) {
          headerParent.classList.add('rgi-recent-header-row');
          headerParent.appendChild(this.triggerBtn);
          return;
        }

        this.triggerWrap = el('div', { className: 'rgi-trigger-bar', dataset: { rgiOwned: 'true' } }, [
          this.triggerBtn,
        ]);
        recentHeader.insertAdjacentElement('afterend', this.triggerWrap);
        return;
      }

      if (listContainer) {
        this.triggerWrap = el('div', { className: 'rgi-trigger-bar', dataset: { rgiOwned: 'true' } }, [
          this.triggerBtn,
        ]);
        listContainer.insertBefore(this.triggerWrap, listContainer.firstChild);
      }
    }

    remove() {
      if (this.triggerWrap && this.triggerWrap.isConnected) {
        this.triggerWrap.remove();
      }
      if (this.triggerBtn && this.triggerBtn.isConnected) {
        const parent = this.triggerBtn.parentElement;
        this.triggerBtn.remove();
        if (parent) parent.classList.remove('rgi-recent-header-row');
      }
    }
  }

  root.bulkDelete = Object.assign(root.bulkDelete || {}, { BulkDeleteSidebarTrigger });
})();
