(() => {
  const alwaysVisible = { get: () => 'visible', configurable: true };
  const neverHidden = { get: () => false, configurable: true };
  const noopProp = { get: () => null, set: () => {}, configurable: true };

  Object.defineProperty(Document.prototype, 'visibilityState', alwaysVisible);
  Object.defineProperty(Document.prototype, 'webkitVisibilityState', alwaysVisible);
  Object.defineProperty(Document.prototype, 'hidden', neverHidden);
  Object.defineProperty(Document.prototype, 'webkitHidden', neverHidden);
  Document.prototype.hasFocus = () => true;

  Object.defineProperty(window, 'onblur', noopProp);
  Object.defineProperty(document, 'onblur', noopProp);
  Object.defineProperty(document, 'onvisibilitychange', noopProp);
  Object.defineProperty(document, 'onwebkitvisibilitychange', noopProp);

  const isPageTarget = (t) => t === window || t === document || t === document.documentElement;

  const block = (e) => {
    // Only block page-level blur/mouseleave/focusout so inputs and hover menus still work.
    if (e.type === 'blur' && !isPageTarget(e.target)) return;
    if (e.type === 'mouseleave' && !isPageTarget(e.target)) return;
    if (e.type === 'focusout' && e.relatedTarget !== null) return;
    e.stopImmediatePropagation();
  };

  for (const type of ['visibilitychange', 'webkitvisibilitychange', 'blur', 'focusout', 'mouseleave', 'freeze']) {
    window.addEventListener(type, block, true);
  }
})();
