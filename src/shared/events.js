(() => {
  'use strict';

  const root = (globalThis.Groupir = globalThis.Groupir || {});
  const { log } = root.dom;

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  const CHAT_STREAM_CONTAINER_SELECTOR =
    'main, chat-window, model-response, user-query, [data-test-id="chat-history-container"], message-content';

  function isInsideChatStream(node) {
    if (!(node instanceof Element)) return false;
    if (node === document.body || node === document.documentElement) return false;
    return Boolean(node.closest(CHAT_STREAM_CONTAINER_SELECTOR));
  }

  function hasExternalMutations(mutations, isOwnedFn, options = {}) {
    const { ignoreMainChat = false } = options;
    for (const m of mutations) {
      if (isOwnedFn(m.target)) continue;
      if (ignoreMainChat && isInsideChatStream(m.target)) continue;
      if (m.type === 'childList') {
        const touched = [...m.addedNodes, ...m.removedNodes];
        const allOwned =
          touched.length > 0 &&
          touched.every((node) => node instanceof Element && isOwnedFn(node));
        if (allOwned) continue;
      }
      return true;
    }
    return false;
  }

  function waitFor(predicate, options = {}) {
    const {
      timeoutMs = 3000,
      intervalMs = 60,
      observeTarget = document.body,
      shouldAbort = null,
    } = options;

    return new Promise((resolve) => {
      let settled = false;
      let timerId = null;
      let intervalId = null;
      let observer = null;

      const finish = (value) => {
        if (settled) return;
        settled = true;
        if (timerId !== null) clearTimeout(timerId);
        if (intervalId !== null) clearInterval(intervalId);
        if (observer) observer.disconnect();
        resolve(value);
      };

      const check = () => {
        if (shouldAbort && shouldAbort()) {
          finish(null);
          return;
        }
        try {
          const result = predicate();
          if (result) finish(result);
        } catch (err) {
          log('debug', 'waitFor predicate error:', err);
        }
      };

      check();
      if (settled) return;

      if (observeTarget && typeof MutationObserver !== 'undefined') {
        observer = new MutationObserver(check);
        observer.observe(observeTarget, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['class', 'style', 'aria-hidden', 'aria-expanded', 'disabled'],
        });
      }

      intervalId = setInterval(check, intervalMs);
      timerId = setTimeout(() => finish(null), timeoutMs);
    });
  }

  function simulateHover(targets) {
    const list = Array.isArray(targets) ? targets : [targets];
    for (const target of list) {
      if (!target || !target.isConnected) continue;
      const rect = target.getBoundingClientRect();
      const clientX = Math.round(rect.left + Math.max(4, rect.width / 2));
      const clientY = Math.round(rect.top + Math.max(4, rect.height / 2));

      const mouseInit = { bubbles: true, cancelable: true, view: window, clientX, clientY };
      const nonBubblingInit = { bubbles: false, cancelable: false, view: window, clientX, clientY };

      if (typeof PointerEvent !== 'undefined') {
        target.dispatchEvent(new PointerEvent('pointerover', { ...mouseInit, pointerType: 'mouse' }));
        target.dispatchEvent(new PointerEvent('pointerenter', { ...nonBubblingInit, pointerType: 'mouse' }));
        target.dispatchEvent(new PointerEvent('pointermove', { ...mouseInit, pointerType: 'mouse' }));
      }
      target.dispatchEvent(new MouseEvent('mouseover', mouseInit));
      target.dispatchEvent(new MouseEvent('mouseenter', nonBubblingInit));
      target.dispatchEvent(new MouseEvent('mousemove', mouseInit));
    }
  }

  function robustClick(element) {
    if (!element || !element.isConnected) return false;
    const rect = element.getBoundingClientRect();
    const clientX = Math.round(rect.left + Math.max(2, rect.width / 2));
    const clientY = Math.round(rect.top + Math.max(2, rect.height / 2));

    const common = {
      bubbles: true,
      cancelable: true,
      view: window,
      button: 0,
      buttons: 1,
      clientX,
      clientY,
    };

    try {
      if (typeof PointerEvent !== 'undefined') {
        element.dispatchEvent(new PointerEvent('pointerdown', { ...common, pointerType: 'mouse' }));
      }
      element.dispatchEvent(new MouseEvent('mousedown', common));
      if (typeof PointerEvent !== 'undefined') {
        element.dispatchEvent(new PointerEvent('pointerup', { ...common, buttons: 0, pointerType: 'mouse' }));
      }
      element.dispatchEvent(new MouseEvent('mouseup', { ...common, buttons: 0 }));
      element.click();
      return true;
    } catch (err) {
      log('warn', 'robustClick failed:', err);
      try {
        element.click();
        return true;
      } catch {
        return false;
      }
    }
  }

  root.dom = Object.assign(root.dom || {}, {
    sleep,
    hasExternalMutations,
    waitFor,
    simulateHover,
    robustClick,
  });
})();
