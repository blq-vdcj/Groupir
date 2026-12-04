(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el, svgIcon } = root.dom;
  const UI_ICONS = root.icons.UI;

  function formatEta(etaMs) {
    if (etaMs === null || etaMs === undefined || etaMs <= 0) return '';
    const secs = Math.max(1, Math.ceil(etaMs / 1000));
    if (secs < 60) return ` · ~${secs}s`;
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return ` · ~${mins}m${rem > 0 ? `${rem}s` : ''}`;
  }

  class BulkDeleteProgressView {
    constructor(controller) {
      this.ctrl = controller;
      this.refs = null;
    }

    reset() {
      this.refs = null;
    }

    isMounted() {
      return Boolean(this.refs && this.refs.wrap.isConnected);
    }

    mountInto(containerEl) {
      const ctrl = this.ctrl;
      const labelEl = el('span', { className: 'rgi-tb-progress-label' });
      const statsEl = el('span', { className: 'rgi-tb-progress-stats' });
      const fillEl = el('div', { className: 'rgi-progress-fill' });
      const pauseIconWrap = el('span', { className: 'rgi-svg-icon' });
      const pauseLabel = el('span');
      const stopLabel = el('span');

      const pauseBtn = el(
        'button',
        {
          className: 'rgi-btn rgi-btn-secondary',
          attrs: { type: 'button' },
          events: {
            click: () => {
              ctrl.isPaused = !ctrl.isPaused;
              this.update();
            },
          },
        },
        [pauseIconWrap, pauseLabel]
      );

      const stopBtn = el(
        'button',
        {
          className: 'rgi-btn rgi-btn-stop',
          attrs: { type: 'button' },
          events: {
            click: () => {
              ctrl.abortRequested = true;
              ctrl.isPaused = false;
              this.update();
            },
          },
        },
        [svgIcon(UI_ICONS.stop, 14), stopLabel]
      );

      const wrap = el('div', { className: 'rgi-tb-progress-wrap' }, [
        el('div', { className: 'rgi-tb-progress-head' }, [labelEl, statsEl]),
        el('div', { className: 'rgi-progress-track' }, [fillEl]),
        el('div', { className: 'rgi-tb-actions-row' }, [pauseBtn, stopBtn]),
      ]);

      this.refs = {
        wrap,
        labelEl,
        statsEl,
        fillEl,
        pauseBtn,
        pauseIconWrap,
        pauseLabel,
        stopBtn,
        stopLabel,
      };
      containerEl.appendChild(wrap);
      this.update();
    }

    update() {
      const ctrl = this.ctrl;
      if (!this.refs || !ctrl.isDeleting) return;

      const { completed, total, failed, etaMs } = ctrl.progressState;
      const pct = total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;
      const r = this.refs;

      r.labelEl.textContent = ctrl.abortRequested
        ? 'Stopping…'
        : ctrl.isPaused
          ? 'Paused'
          : 'Deleting conversations…';
      const eta = ctrl.isPaused || ctrl.abortRequested ? '' : formatEta(etaMs);
      r.statsEl.textContent =
        failed > 0 ? `${completed}/${total} (${failed} err)${eta}` : `${completed}/${total}${eta}`;
      r.fillEl.style.width = `${pct}%`;

      r.pauseBtn.disabled = ctrl.abortRequested;
      r.pauseLabel.textContent = ctrl.isPaused ? 'Resume' : 'Pause';
      r.pauseIconWrap.textContent = '';
      r.pauseIconWrap.appendChild(svgIcon(ctrl.isPaused ? UI_ICONS.play : UI_ICONS.pause, 14));

      r.stopBtn.disabled = ctrl.abortRequested;
      r.stopLabel.textContent = ctrl.abortRequested ? 'Stopping…' : 'Stop';
    }
  }

  root.bulkDelete = Object.assign(root.bulkDelete || {}, { BulkDeleteProgressView });
})();
