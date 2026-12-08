(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const api = root.extApi || (typeof browser !== 'undefined' ? browser : chrome);

  class PopupTabBridge {
    constructor() {
      this.statusDot = document.getElementById('status-dot');
      this.statusText = document.getElementById('status-text');
      this.statusMeta = document.getElementById('status-meta');
      this.btnToggleSelect = document.getElementById('btn-toggle-select');
      this.btnHandoff = document.getElementById('btn-handoff');
      this.secondaryActionsRow = document.getElementById('secondary-actions-row');
      this.btnNewFolder = document.getElementById('btn-new-folder');
      this.btnOpenTrash = document.getElementById('btn-open-trash');
      this.btnSecondary = document.getElementById('btn-secondary-action');

      this.activeTab = null;
      this.currentStatus = null;
      this.secondaryMode = null;
    }

    init() {
      this.btnToggleSelect.addEventListener('click', () => this._onToggleSelect());
      this.btnHandoff.addEventListener('click', () => this._dispatchAndClose('RGI_OPEN_HANDOFF'));
      this.btnNewFolder.addEventListener('click', () => this._dispatchAndClose('RGI_NEW_FOLDER'));
      this.btnOpenTrash.addEventListener('click', () => this._dispatchAndClose('RGI_OPEN_TRASH'));
      this.btnSecondary.addEventListener('click', () => this._onLoadMore());
    }

    _setStatus(state, text, meta = '') {
      this.statusDot.className = `status-dot${state ? ` ${state}` : ''}`;
      this.statusText.textContent = text;
      this.statusMeta.textContent = meta;
    }

    renderConnectedState(status) {
      this.currentStatus = status;
      const diag = status.diagnostics || {};
      const recent = diag.recentConversations ?? 0;
      const pinned = diag.pinnedConversations ?? 0;
      const foldersOn = Boolean(status.foldersEnabled);
      const folderCount = status.folderCount ?? 0;
      const trashOn = Boolean(status.trashEnabled);
      const trashCount = status.trashCount ?? 0;

      const metaParts = [`${recent} recent`];
      if (pinned > 0) metaParts.push(`${pinned} pinned`);
      if (foldersOn) metaParts.push(`${folderCount} folder${folderCount === 1 ? '' : 's'}`);
      if (trashOn && trashCount > 0) metaParts.push(`${trashCount} in Trash`);

      const busy = Boolean(status.isDeleting || status.isPurgingTrash);

      this._setStatus(
        'ok',
        status.selectionMode ? 'Selection mode active' : 'Connected to Gemini',
        metaParts.join(' · ')
      );

      this.btnToggleSelect.disabled = busy;
      this.btnToggleSelect.textContent = busy
        ? 'Deleting…'
        : status.selectionMode
          ? 'Exit selection mode'
          : 'Enable multi-select';

      this.secondaryMode = 'load-more';
      this.btnHandoff.hidden = false;
      this.btnHandoff.disabled = busy;
      this.secondaryActionsRow.hidden = false;
      this.btnNewFolder.hidden = !foldersOn;
      this.btnNewFolder.disabled = busy;

      this.btnOpenTrash.hidden = !trashOn;
      this.btnOpenTrash.disabled = busy;
      this.btnOpenTrash.textContent = trashCount > 0 ? `Trash (${trashCount})` : 'Trash';

      this.btnSecondary.hidden = false;
      this.btnSecondary.disabled = busy;
      this.btnSecondary.textContent = 'Load more';
    }

    async refreshTabStatus() {
      const tabs = await api.tabs.query({ active: true, currentWindow: true });
      this.activeTab = tabs && tabs.length > 0 ? tabs[0] : null;
      const url = this.activeTab?.url || '';
      const isGemini =
        /^https:\/\/gemini\.google\.com\//i.test(url) &&
        !/^https:\/\/gemini\.google\.com\/(faq|updates|policy|privacy|terms|about)(\/|$)/i.test(url);

      if (!isGemini) {
        this._setStatus(
          'warn',
          'Gemini tab not detected',
          'Open gemini.google.com/app to organize folders, use Trash, or bulk delete conversations.'
        );
        this.btnToggleSelect.disabled = false;
        this.btnToggleSelect.textContent = 'Open gemini.google.com/app';
        this.secondaryMode = null;
        this.btnHandoff.hidden = true;
        this.secondaryActionsRow.hidden = true;
        this.btnNewFolder.hidden = true;
        this.btnOpenTrash.hidden = true;
        this.btnSecondary.hidden = true;
        this.currentStatus = null;
        return;
      }

      try {
        const response = await api.tabs.sendMessage(this.activeTab.id, { type: 'RGI_GET_STATUS' });
        if (response && response.ok) {
          this.renderConnectedState(response);
          return;
        }
      } catch {
        // Content script not yet injected
      }

      this._setStatus(
        'warn',
        'Reload required on this tab',
        'This Gemini tab was open before the extension loaded.'
      );
      this.btnToggleSelect.disabled = false;
      this.btnToggleSelect.textContent = 'Reload Gemini tab';
      this.secondaryMode = null;
      this.btnHandoff.hidden = true;
      this.secondaryActionsRow.hidden = true;
      this.btnNewFolder.hidden = true;
      this.btnOpenTrash.hidden = true;
      this.btnSecondary.hidden = true;
      this.currentStatus = { needsReload: true };
    }

    async sendToActiveTab(payload) {
      if (!this.activeTab || !this.currentStatus || this.currentStatus.needsReload) return null;
      try {
        const resp = await api.tabs.sendMessage(this.activeTab.id, payload);
        if (resp && resp.ok) {
          this.renderConnectedState(resp);
        }
        return resp || null;
      } catch {
        return null;
      }
    }

    async syncSettingsToTab(nextSettings) {
      if (!this.activeTab || !this.currentStatus || this.currentStatus.needsReload) return;
      try {
        const resp = await api.tabs.sendMessage(this.activeTab.id, {
          type: 'RGI_UPDATE_SETTINGS',
          settings: nextSettings,
        });
        if (resp && resp.ok) {
          this.renderConnectedState(resp);
        }
      } catch {
        // Ignore if tab navigated away
      }
    }

    async _onToggleSelect() {
      if (!this.currentStatus) {
        await api.tabs.create({ url: 'https://gemini.google.com/app' });
        window.close();
        return;
      }
      if (this.currentStatus.needsReload && this.activeTab) {
        await api.tabs.reload(this.activeTab.id);
        window.close();
        return;
      }
      if (!this.activeTab) return;
      try {
        const resp = await api.tabs.sendMessage(this.activeTab.id, { type: 'RGI_TOGGLE_SELECTION' });
        if (resp && resp.ok) {
          this.renderConnectedState(resp);
          if (resp.selectionMode) window.close();
        }
      } catch {
        await this.refreshTabStatus();
      }
    }

    async _dispatchAndClose(type) {
      if (!this.activeTab) return;
      try {
        await api.tabs.sendMessage(this.activeTab.id, { type });
        window.close();
      } catch {
        await this.refreshTabStatus();
      }
    }

    async _onLoadMore() {
      if (this.secondaryMode !== 'load-more' || !this.activeTab) return;
      this.btnSecondary.disabled = true;
      this.btnSecondary.textContent = 'Loading…';
      try {
        const resp = await api.tabs.sendMessage(this.activeTab.id, { type: 'RGI_LOAD_MORE' });
        if (resp && resp.ok) this.renderConnectedState(resp);
      } catch {
        await this.refreshTabStatus();
      }
    }
  }

  root.popup = Object.assign(root.popup || {}, { PopupTabBridge });
})();
