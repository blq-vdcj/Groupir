(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;

  function buildTrashProgressBox(ctrl, onRender) {
    const { completed, total, failed } = ctrl.purgeProgress;
    const pct = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;

    return el('div', { className: 'rgi-panel rgi-trash-progress-box' }, [
      el('div', { className: 'rgi-tb-progress-head' }, [
        el('span', {
          className: 'rgi-tb-progress-label',
          text: ctrl.abortPurge ? 'Stopping purge…' : 'Permanently deleting conversations…',
        }),
        el('span', {
          className: 'rgi-tb-progress-stats',
          text: failed > 0 ? `${completed}/${total} (${failed} err)` : `${completed}/${total}`,
        }),
      ]),
      el('div', { className: 'rgi-progress-track' }, [
        el('div', { className: 'rgi-progress-fill', style: { width: `${pct}%` } }),
      ]),
      el(
        'button',
        {
          className: 'rgi-btn rgi-btn-stop',
          attrs: { type: 'button', disabled: ctrl.abortPurge },
          events: {
            click: () => {
              ctrl.abortPurge = true;
              onRender();
            },
          },
        },
        [svgIcon(UI_ICONS.stop, 14), el('span', { text: ctrl.abortPurge ? 'Stopping…' : 'Stop' })]
      ),
    ]);
  }

  function updateTrashProgressUI(modalEl, ctrl) {
    const box = modalEl.querySelector('.rgi-trash-progress-box');
    if (!box) return false;

    const { completed, total, failed, etaMs } = ctrl.purgeProgress;
    const pct = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;
    const label = box.querySelector('.rgi-tb-progress-label');
    const stats = box.querySelector('.rgi-tb-progress-stats');
    const fill = box.querySelector('.rgi-progress-fill');
    const stopBtn = box.querySelector('.rgi-btn-stop');

    const etaStr =
      etaMs && etaMs > 0 && !ctrl.abortPurge
        ? ` · ~${Math.max(1, Math.ceil(etaMs / 1000))}s`
        : '';
    if (label) {
      label.textContent = ctrl.abortPurge ? 'Stopping purge…' : 'Permanently deleting conversations…';
    }
    if (stats) {
      stats.textContent =
        failed > 0 ? `${completed}/${total} (${failed} err)${etaStr}` : `${completed}/${total}${etaStr}`;
    }
    if (fill) fill.style.width = `${pct}%`;
    if (stopBtn) stopBtn.disabled = ctrl.abortPurge;
    return true;
  }

  root.trash = Object.assign(root.trash || {}, {
    buildTrashProgressBox,
    updateTrashProgressUI,
  });
})();
