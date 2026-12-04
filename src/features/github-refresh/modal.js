(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon, createModalDialog, buildModalHeader } = root.dom;
  const UI_ICONS = root.icons.UI;
  const { GITHUB_URL_RE } = root.githubImport;

  function buildGithubLinkModal(ctrl, { title, subtitle, existing = null, onSave, onUnlink }) {
    const urlInput = el('input', {
      className: 'rgi-field-input',
      attrs: {
        type: 'url',
        placeholder: 'https://github.com/owner/repository',
        maxlength: '300',
        required: true,
      },
    });
    urlInput.value = existing ? existing.repoUrl : '';

    const branchInput = el('input', {
      className: 'rgi-field-input',
      attrs: {
        type: 'text',
        placeholder: 'Optional (e.g. main)',
        maxlength: '128',
      },
    });
    branchInput.value = existing ? existing.branch || '' : '';

    const errorMsg = el('div', { className: 'rgi-field-error' });

    const submit = () => {
      const repoUrl = urlInput.value.trim();
      if (!GITHUB_URL_RE.test(repoUrl)) {
        errorMsg.textContent = 'Enter a valid GitHub URL (https://github.com/owner/repo).';
        urlInput.focus();
        return;
      }
      onSave({ repoUrl, branch: branchInput.value.trim() });
    };

    const form = el(
      'form',
      {
        className: 'rgi-modal-form',
        events: {
          submit: (e) => {
            e.preventDefault();
            submit();
          },
        },
      },
      [
        el('label', { className: 'rgi-field' }, [
          el('span', { className: 'rgi-field-label', text: 'GitHub repository URL' }),
          urlInput,
          el('span', {
            className: 'rgi-field-hint',
            text: 'Stored locally. Clicking Refresh re-runs Gemini\'s native Import code flow with this repo.',
          }),
        ]),
        el('label', { className: 'rgi-field' }, [
          el('span', { className: 'rgi-field-label', text: 'Branch (optional)' }),
          branchInput,
        ]),
        errorMsg,
      ]
    );

    const leftActions = [];
    if (existing && typeof onUnlink === 'function') {
      leftActions.push(
        el(
          'button',
          {
            className: 'rgi-btn rgi-btn-danger-ghost',
            attrs: { type: 'button', title: 'Remove saved GitHub link' },
            events: { click: onUnlink },
          },
          [svgIcon(UI_ICONS.trash, 14), el('span', { text: 'Unlink' })]
        )
      );
    }

    const { backdrop } = createModalDialog({
      titleId: 'rgi-github-modal-title',
      dialogClass: 'rgi-modal-github',
      onClose: () => ctrl.closeModal(),
      children: [
        buildModalHeader({
          titleId: 'rgi-github-modal-title',
          title: title || 'Link GitHub repository',
          subtitle: subtitle || '1-click refresh for Gemini\'s native GitHub code import.',
          icon: UI_ICONS.refresh,
          badgeVariant: 'accent',
          onClose: () => ctrl.closeModal(),
        }),
        form,
        el('div', { className: 'rgi-modal-actions rgi-modal-actions-split' }, [
          el('div', { className: 'rgi-modal-actions-left' }, leftActions),
          el('div', { className: 'rgi-modal-actions-right' }, [
            el('button', {
              className: 'rgi-btn rgi-btn-secondary',
              text: 'Cancel',
              attrs: { type: 'button' },
              events: { click: () => ctrl.closeModal() },
            }),
            el(
              'button',
              {
                className: 'rgi-btn rgi-btn-primary',
                attrs: { type: 'button' },
                events: { click: submit },
              },
              [svgIcon(UI_ICONS.refresh, 14), el('span', { text: 'Save & Refresh' })]
            ),
          ]),
        ]),
      ],
    });

    return {
      backdrop,
      focusInitial: () => {
        urlInput.focus();
        urlInput.select();
      },
    };
  }

  root.githubRefresh = Object.assign(root.githubRefresh || {}, { buildGithubLinkModal });
})();
