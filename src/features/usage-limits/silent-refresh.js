(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el } = root.dom;
  const sel = root.selectors;
  const { scrapeUsageFromDoc } = root.usageLimits;

  function runSilentUsageRefresh({ onSnapshot, onBlocked, onDone }) {
    if (!document.body) {
      if (onDone) onDone(false);
      return;
    }

    const frame = el('iframe', {
      attrs: {
        src: `https://gemini.google.com${sel.getAccountPrefix()}/usage`,
        'aria-hidden': 'true',
        tabindex: '-1',
      },
      dataset: { rgiOwned: 'true' },
      style: {
        position: 'fixed',
        left: '-9999px',
        top: '-9999px',
        width: '800px',
        height: '600px',
        opacity: '0',
        pointerEvents: 'none',
        border: '0',
      },
    });

    let finished = false;
    let tries = 0;
    let pollId = null;

    const finish = (ok, blocked = false) => {
      if (finished) return;
      finished = true;
      if (pollId) clearInterval(pollId);
      if (frame.isConnected) frame.remove();
      if (blocked && onBlocked) onBlocked();
      if (onDone) onDone(ok);
    };

    pollId = setInterval(async () => {
      tries += 1;
      try {
        const doc = frame.contentDocument;
        if (!doc) {
          if (tries >= 6) finish(false, true);
          return;
        }
        const snap = scrapeUsageFromDoc(doc);
        if (snap) {
          if (onSnapshot) await onSnapshot(snap);
          finish(true, false);
          return;
        }
      } catch {
        finish(false, true);
        return;
      }
      if (tries >= 16) finish(false, false);
    }, 500);

    document.body.appendChild(frame);
  }

  root.usageLimits = Object.assign(root.usageLimits || {}, { runSilentUsageRefresh });
})();
