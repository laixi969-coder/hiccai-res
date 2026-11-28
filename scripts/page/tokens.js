/**
 * Passive Design Token Extractor (A0 Read-Only).
 * Samples computed colors, fonts, border radii, shadows, and CSS custom properties.
 */
(() => {
  const freq = (arr) => {
    const map = new Map();
    for (const v of arr) {
      if (!v || v === "rgba(0, 0, 0, 0)" || v === "transparent" || v === "none") continue;
      map.set(v, (map.get(v) || 0) + 1);
    }
    return [...map.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 15)
      .map(([value, count]) => ({ value, count }));
  };

  const els = [...document.querySelectorAll("body, header, aside, main, section, button, a, h1, h2, p, input")].slice(0, 250);
  const bgs = [];
  const colors = [];
  const fonts = [];
  const fontSizes = [];
  const radii = [];
  const shadows = [];

  for (const el of els) {
    const cs = getComputedStyle(el);
    bgs.push(cs.backgroundColor);
    colors.push(cs.color);
    fonts.push(cs.fontFamily);
    fontSizes.push(cs.fontSize);
    if (cs.borderRadius && cs.borderRadius !== "0px") radii.push(cs.borderRadius);
    if (cs.boxShadow && cs.boxShadow !== "none") shadows.push(cs.boxShadow);
  }

  const rootVars = {};
  const rootStyle = getComputedStyle(document.documentElement);
  for (let i = 0; i < rootStyle.length; i++) {
    const prop = rootStyle[i];
    if (prop.startsWith("--")) {
      rootVars[prop] = rootStyle.getPropertyValue(prop).trim();
    }
  }

  return {
    url: location.pathname,
    canvasBg: getComputedStyle(document.body).backgroundColor,
    backgrounds: freq(bgs),
    textColors: freq(colors),
    fontFamilies: freq(fonts).slice(0, 6),
    fontSizes: freq(fontSizes),
    radii: freq(radii).slice(0, 8),
    shadows: freq(shadows).slice(0, 6),
    cssVariablesCount: Object.keys(rootVars).length,
    cssVariablesSample: Object.fromEntries(Object.entries(rootVars).slice(0, 30)),
  };
})();
