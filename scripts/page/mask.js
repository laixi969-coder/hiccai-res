/**
 * Live PII & Brand Name Blur Mask for L3/L4 screenshots.
 * Usage:
 *   window.__hiccaiMask.apply({ selectors: ['.account-name'], terms: ['PrivateBrand'] })
 *   window.__hiccaiMask.clear()
 */
(() => {
  const STYLE_ID = "__hiccai_mask_style";
  const PII_RE = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}|(?:\+?86[-\s]?)?1[3-9]\d{9}|¥\s?\d[\d,.]*)/gi;
  const maskedNodes = [];

  function apply({ selectors = [], terms = [] } = {}) {
    clear();
    const style = document.createElement("style");
    style.id = STYLE_ID;
    const selectorCss = selectors.length
      ? `${selectors.join(", ")} { filter: blur(6px) !important; }`
      : "";
    style.textContent = `${selectorCss}\n[data-hiccai-masked="1"] { filter: blur(6px) !important; }`;
    document.head.appendChild(style);

    const termPatterns = terms
      .filter(Boolean)
      .map((t) => new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"));

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const txt = node.nodeValue || "";
      if (!txt.trim()) continue;
      const hitPii = PII_RE.test(txt);
      PII_RE.lastIndex = 0;
      const hitTerm = termPatterns.some((re) => {
        re.lastIndex = 0;
        return re.test(txt);
      });
      if ((hitPii || hitTerm) && node.parentElement) {
        node.parentElement.setAttribute("data-hiccai-masked", "1");
        maskedNodes.push(node.parentElement);
      }
    }
    return { maskedElements: maskedNodes.length };
  }

  function clear() {
    document.getElementById(STYLE_ID)?.remove();
    while (maskedNodes.length) {
      maskedNodes.pop()?.removeAttribute("data-hiccai-masked");
    }
  }

  window.__hiccaiMask = { apply, clear };
  return { status: "ready" };
})();
