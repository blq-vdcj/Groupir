(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;

  function buildFiledChatRow(ctrl, item, folder, activeKey, inSelectionMode) {
    const isActive = Boolean(activeKey && activeKey === item.key);
    return el(
      'div',
      {
        className: `rgi-folder-chat${isActive ? ' rgi-folder-chat-active' : ''}`,
        attrs: {
          role: 'button',
          tabindex: '0',
          draggable: inSelectionMode ? 'false' : 'true',
          title: item.title,
        },
        dataset: { rgiOwned: 'true', rgiChatKey: item.key, rgiFolderId: folder.id },
        events: {
          click: (e) => {
            e.stopPropagation();
            ctrl.openFiledConversation(item, e);
          },
          auxclick: (e) => {
            if (e.button === 1) {
              e.preventDefault();
              e.stopPropagation();
              ctrl.openFiledConversation(item, e);
            }
          },
          keydown: (e) => {
            if (e.target !== e.currentTarget) return;
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              e.stopPropagation();
              ctrl.openFiledConversation(item, e);
            }
          },
        },
      },
      [
        svgIcon(UI_ICONS.chat, 13),
        el('span', { className: 'rgi-folder-chat-title', text: item.title }),
        !inSelectionMode
          ? el(
              'button',
              {
                className: 'rgi-icon-btn rgi-icon-btn-sm rgi-folder-action-btn rgi-folder-chat-remove',
                attrs: {
                  type: 'button',
                  title: 'Remove from folder (returns to Recent)',
                  'aria-label': `Remove ${item.title} from ${folder.name}`,
                },
                events: {
                  click: (e) => {
                    e.stopPropagation();
                    ctrl.unfileConversations([item.key]);
                  },
                },
              },
              [svgIcon(UI_ICONS.close, 13)]
            )
          : null,
      ]
    );
  }

  root.folders = Object.assign(root.folders || {}, { buildFiledChatRow });
})();
