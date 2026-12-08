(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const syncEngine = root.syncEngine;
  const { formatTimestamp } = root.options;

  function wireTwoStepDangerButton(btn, defaultLabel, onConfirm) {
    let armed = false;
    let timer = null;

    const reset = () => {
      armed = false;
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      btn.classList.remove('is-confirming');
      btn.textContent = defaultLabel;
    };

    btn.addEventListener('click', async () => {
      if (!armed) {
        armed = true;
        btn.classList.add('is-confirming');
        btn.textContent = 'Confirm?';
        timer = setTimeout(reset, 4500);
        return;
      }
      reset();
      btn.disabled = true;
      try {
        await onConfirm();
      } finally {
        btn.disabled = false;
      }
    });
  }

  class OptionsBackupCard {
    constructor({ showBanner, refreshAll }) {
      this.showBanner = showBanner;
      this.refreshAll = refreshAll;
      this.parsedImport = null;

      this.statFolders = document.getElementById('stat-folders');
      this.statChats = document.getElementById('stat-chats');
      this.statTrash = document.getElementById('stat-trash');
      this.statAccounts = document.getElementById('stat-accounts');
      this.optExportTrash = document.getElementById('opt-export-trash');
      this.btnExportJson = document.getElementById('btn-export-json');
      this.importFileInput = document.getElementById('import-file-input');
      this.importPreview = document.getElementById('import-preview');
      this.btnImportJson = document.getElementById('btn-import-json');
      this.btnClearLocal = document.getElementById('btn-clear-local');
      this.btnClearSync = document.getElementById('btn-clear-sync');
    }

    init() {
      this.btnExportJson.addEventListener('click', () => this._onExport());
      this.importFileInput.addEventListener('change', () => this._onFileSelected());
      this.btnImportJson.addEventListener('click', () => this._onImport());

      wireTwoStepDangerButton(this.btnClearLocal, 'Clear local', async () => {
        await syncEngine.clearLocalData();
        this.showBanner('Cleared local folders and Trash on this device.', 'info');
        await this.refreshAll();
      });

      wireTwoStepDangerButton(this.btnClearSync, 'Clear cloud sync', async () => {
        const syncName = root.i18n?.getBrowserBrand?.().syncName || 'Browser Sync';
        await syncEngine.clearSyncCloudData();
        this.showBanner(`Cleared Groupir data from ${syncName} cloud storage.`, 'info');
        await this.refreshAll();
      });
    }

    renderSummary(summary) {
      this.statFolders.textContent = String(summary.folders);
      this.statChats.textContent = String(summary.filedChats);
      this.statTrash.textContent = String(summary.trashFolders + summary.trashChats);
      this.statAccounts.textContent = String(summary.accounts);
    }

    async _onExport() {
      try {
        const payload = await syncEngine.exportBackup({ includeTrash: this.optExportTrash.checked });
        const json = JSON.stringify(payload, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const dateTag = new Date().toISOString().slice(0, 10);

        const link = document.createElement('a');
        link.href = url;
        link.download = `groupir-backup-${dateTag}.json`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);

        this.showBanner(`Downloaded groupir-backup-${dateTag}.json.`, 'ok');
      } catch (err) {
        this.showBanner(`Export failed: ${err?.message || 'unexpected error'}.`, 'error');
      }
    }

    async _onFileSelected() {
      this.parsedImport = null;
      this.btnImportJson.disabled = true;
      this.importPreview.hidden = true;

      const file = this.importFileInput.files && this.importFileInput.files[0];
      if (!file) return;

      if (file.size > 5 * 1024 * 1024) {
        this.importPreview.hidden = false;
        this.importPreview.className = 'import-preview is-error';
        this.importPreview.textContent = 'File is larger than the 5 MB safety limit.';
        return;
      }

      try {
        const text = await file.text();
        const result = syncEngine.parseBackupFile(text);
        this.importPreview.hidden = false;

        if (!result.ok) {
          this.importPreview.className = 'import-preview is-error';
          this.importPreview.textContent = result.error;
          return;
        }

        this.parsedImport = result;
        this.btnImportJson.disabled = false;
        const c = result.counts;
        const trashTotal = c.trashFolders + c.trashChats;
        const dateStr = result.exportedAt ? ` · exported ${formatTimestamp(result.exportedAt)}` : '';
        this.importPreview.className = 'import-preview is-valid';
        this.importPreview.textContent = `Valid backup: ${c.folders} folder${c.folders === 1 ? '' : 's'}, ${c.filedChats} filed chat${c.filedChats === 1 ? '' : 's'}, ${trashTotal} in Trash (${c.accounts} account${c.accounts === 1 ? '' : 's'}${dateStr}).`;
      } catch {
        this.importPreview.hidden = false;
        this.importPreview.className = 'import-preview is-error';
        this.importPreview.textContent = 'Could not read the selected file.';
      }
    }

    async _onImport() {
      if (!this.parsedImport || !this.parsedImport.ok) return;
      const modeRadio = document.querySelector('input[name="import-mode"]:checked');
      const mode = modeRadio && modeRadio.value === 'replace' ? 'replace' : 'merge';

      this.btnImportJson.disabled = true;
      this.btnImportJson.textContent = 'Importing…';

      const res = await syncEngine.importBackup(this.parsedImport, { mode });
      this.btnImportJson.textContent = 'Import backup';

      if (res.ok) {
        this.parsedImport = null;
        this.importFileInput.value = '';
        this.importPreview.hidden = true;
        const syncName = root.i18n?.getBrowserBrand?.().syncName || 'Browser Sync';
        const syncNote =
          res.sync && !res.sync.ok && res.sync.error === 'quota_exceeded'
            ? ` (Saved locally; ${syncName} 100 KB quota exceeded.)`
            : res.sync && res.sync.ok
              ? ` and synced to ${syncName}.`
              : '.';
        this.showBanner(
          mode === 'replace'
            ? `Backup imported (replaced existing data)${syncNote}`
            : `Backup merged cleanly${syncNote}`,
          'ok'
        );
      } else {
        this.btnImportJson.disabled = false;
        this.showBanner(`Import failed: ${res.error || 'invalid backup'}.`, 'error');
      }

      await this.refreshAll();
    }
  }

  root.options = Object.assign(root.options || {}, { OptionsBackupCard });
})();
