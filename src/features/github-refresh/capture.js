(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const sel = root.selectors;
  const { GITHUB_URL_RE, findGithubDialogElements } = root.githubImport;

  class GithubDialogCapture {
    constructor(controller) {
      this.ctrl = controller;
      this._onClick = this._onClick.bind(this);
      this._onKeyDown = this._onKeyDown.bind(this);
    }

    init() {
      document.addEventListener('click', this._onClick, true);
      document.addEventListener('keydown', this._onKeyDown, true);
    }

    _onKeyDown(event) {
      if (!event.isTrusted) return;
      if (event.key === 'Escape' && this.ctrl.isModalOpen()) {
        event.preventDefault();
        this.ctrl.closeModal();
        return;
      }
      if (event.key === 'Enter' && !this.ctrl.isRefreshing) {
        this._tryCapture(event.target);
      }
    }

    _onClick(event) {
      if (!event.isTrusted || this.ctrl.isRefreshing) return;
      this._tryCapture(event.target);
    }

    _tryCapture(target) {
      if (!(target instanceof Element) || sel.isOwnedByExtension(target)) return;
      const dlgParts = findGithubDialogElements();
      if (!dlgParts || !dlgParts.dialog.contains(target)) return;

      const clickedSubmit =
        target === dlgParts.submitBtn ||
        dlgParts.submitBtn.contains(target) ||
        target === dlgParts.urlInput ||
        target === dlgParts.branchInput;
      if (!clickedSubmit) return;

      const repoUrl = String(dlgParts.urlInput.value || '').trim();
      if (!GITHUB_URL_RE.test(repoUrl)) return;
      const branch = dlgParts.branchInput ? String(dlgParts.branchInput.value || '').trim() : '';

      this.ctrl.setLinkForCurrentChat({ repoUrl, branch });
    }
  }

  root.githubRefresh = Object.assign(root.githubRefresh || {}, { GithubDialogCapture });
})();
