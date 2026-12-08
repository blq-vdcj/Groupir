(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { el } = root.dom;
  const sel = root.selectors;

  const USAGE_PATH_RE = /^(?:\/u\/\d+)?\/usage(?:\/|$)/i;

  function isUsagePage(urlString = window.location.href) {
    try {
      const url = new URL(urlString);
      return url.hostname === 'gemini.google.com' && USAGE_PATH_RE.test(url.pathname || '');
    } catch {
      return false;
    }
  }

  function normalizedAccountKey() {
    const k = sel.getAccountKey();
    return k === 'u/0' ? 'default' : k || 'default';
  }

  function collectVisibleText(node, chunks = []) {
    if (!node) return chunks;
    if (node.nodeType === Node.TEXT_NODE) {
      const val = node.nodeValue ? node.nodeValue.trim() : '';
      if (val) chunks.push(val);
      return chunks;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return chunks;
    const tag = node.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return chunks;
    if (node.shadowRoot) {
      for (const child of node.shadowRoot.childNodes) collectVisibleText(child, chunks);
    }
    for (const child of node.childNodes) collectVisibleText(child, chunks);
    return chunks;
  }

  function extractSectionMetric(fullText, headingRe, stopRe) {
    const match = headingRe.exec(fullText);
    if (!match) return null;
    let slice = fullText.slice(match.index, match.index + 600);
    if (stopRe) {
      const rest = slice.slice(match[0].length);
      const stop = stopRe.exec(rest);
      if (stop) slice = slice.slice(0, match[0].length + stop.index);
    }
    const pctMatch = slice.match(/(\d{1,3})\s*%/);
    if (!pctMatch) return null;
    const pct = Math.max(0, Math.min(100, Number(pctMatch[1])));
    const resetMatch = slice.match(
      /(?:r[eé]initialisation|resets?|resetting|zur[uü]ckgesetzt|restablece)[^\n]{0,70}/i
    );
    const resetText = resetMatch ? resetMatch[0].replace(/\s+/g, ' ').trim() : '';
    return { pct, resetText };
  }

  function parseUsageText(text) {
    if (!text) return null;
    let current = extractSectionMetric(
      text,
      /(?:utilisation\s+actuelle|current\s+usage)/i,
      /(?:limite\s+hebdomadaire|weekly\s+limit)/i
    );
    let weekly = extractSectionMetric(
      text,
      /(?:limite\s+hebdomadaire|weekly\s+limit)/i,
      /(?:param[eè]tres|usage\s+settings|profitez|get\s+up\s+to)/i
    );

    if (!current && !weekly) {
      const pctMatches = Array.from(text.matchAll(/(\d{1,3})\s*%\s*(?:utilis[eé](?:\(s\))?|used)/gi));
      const resetMatches = Array.from(
        text.matchAll(/(?:r[eé]initialisation|resets?|resetting)[^\n]{0,70}/gi)
      );
      if (pctMatches.length > 0) {
        current = {
          pct: Math.max(0, Math.min(100, Number(pctMatches[0][1]))),
          resetText: resetMatches[0] ? resetMatches[0][0].replace(/\s+/g, ' ').trim() : '',
        };
      }
      if (pctMatches.length > 1) {
        weekly = {
          pct: Math.max(0, Math.min(100, Number(pctMatches[1][1]))),
          resetText: resetMatches[1] ? resetMatches[1][0].replace(/\s+/g, ' ').trim() : '',
        };
      }
    }

    if (!current && !weekly) return null;
    return {
      currentPct: current ? current.pct : null,
      currentReset: current ? current.resetText : '',
      weeklyPct: weekly ? weekly.pct : null,
      weeklyReset: weekly ? weekly.resetText : '',
      updatedAt: Date.now(),
    };
  }

  function scrapeUsageFromDoc(doc = document) {
    if (!doc?.body) return null;
    const inner = doc.body.innerText || '';
    const fromInner = parseUsageText(inner);
    if (fromInner) return fromInner;
    return parseUsageText(collectVisibleText(doc.body).join('\n'));
  }

  function formatAge(ts) {
    if (!ts) return '';
    const mins = Math.max(0, Math.round((Date.now() - ts) / 60000));
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.round(mins / 60);
    return hrs < 24 ? `${hrs}h ago` : `${Math.round(hrs / 24)}d ago`;
  }

  function isBgUsageTab() {
    return isUsagePage() && window.location.hash === '#rgi-bg-usage';
  }

  function renderUsageGaugesInto(pillEl, snap) {
    pillEl.classList.remove('rgi-usage-empty');
    if (!snap || (snap.currentPct === null && snap.weeklyPct === null)) {
      pillEl.classList.add('rgi-usage-empty');
      pillEl.textContent = 'Usage ↻';
      pillEl.title = 'Click to sync your 5h & weekly limits (Shift+Click: open /usage)';
      return;
    }
    const frag = document.createDocumentFragment();
    const tipLines = [];
    const addGauge = (shortLbl, longLbl, pct, resetText) => {
      if (pct === null) return;
      const levelClass = pct >= 90 ? ' rgi-usage-danger' : pct >= 70 ? ' rgi-usage-warn' : '';
      frag.appendChild(
        el('span', { className: 'rgi-usage-row' }, [
          el('span', { className: 'rgi-usage-lbl', text: shortLbl }),
          el('span', { className: 'rgi-usage-track' }, [
            el('span', {
              className: `rgi-usage-fill${levelClass}`,
              style: { width: `${Math.max(0, Math.min(100, pct))}%` },
            }),
          ]),
          el('span', { className: 'rgi-usage-pct', text: `${pct}%` }),
        ])
      );
      tipLines.push(`${longLbl}: ${pct}% used (${100 - pct}% left)${resetText ? ` · ${resetText}` : ''}`);
    };
    addGauge('5h', 'Current (5h)', snap.currentPct, snap.currentReset);
    addGauge('7d', 'Weekly', snap.weeklyPct, snap.weeklyReset);
    tipLines.push(`Updated ${formatAge(snap.updatedAt)} · Click to refresh (Shift+Click: open /usage)`);
    pillEl.replaceChildren(frag);
    pillEl.title = tipLines.join('\n');
  }

  root.usageLimits = Object.assign(root.usageLimits || {}, {
    isUsagePage,
    isBgUsageTab,
    normalizedAccountKey,
    scrapeUsageFromDoc,
    formatAge,
    renderUsageGaugesInto,
  });
})();
