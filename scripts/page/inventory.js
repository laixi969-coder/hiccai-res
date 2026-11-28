/**
 * Passive DOM Inventory Extractor (A0 Read-Only — zero writes, zero mutations).
 * Paste or evaluate inside chrome-devtools evaluate_script.
 */
(() => {
  const uniq = (arr) => [...new Set(arr.filter(Boolean))];
  const links = [...document.querySelectorAll("a[href]")]
    .map((a) => ({
      text: (a.innerText || "").trim().replace(/\s+/g, " ").slice(0, 80),
      href: a.getAttribute("href"),
    }))
    .filter((l) => l.href && !l.href.startsWith("javascript:"));

  const navTexts = [...document.querySelectorAll("nav, aside")].map((el) =>
    (el.innerText || "").trim().slice(0, 1000)
  );

  const headings = [...document.querySelectorAll("h1, h2, h3")]
    .map((h) => ({ tag: h.tagName.toLowerCase(), text: (h.innerText || "").trim().slice(0, 120) }))
    .slice(0, 40);

  const buttons = uniq(
    [...document.querySelectorAll("button, [role='tab']")].map((b) =>
      (b.innerText || b.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 60)
    )
  ).slice(0, 60);

  const framework = {
    nextJs: Boolean(window.__NEXT_DATA__ || document.querySelector("script[src*='/_next/']")),
    nuxt: Boolean(window.__NUXT__),
    vite: Boolean(document.querySelector("script[type='module'][src*='/assets/']")),
  };

  return {
    url: location.href,
    pathname: location.pathname,
    title: document.title,
    framework,
    navTexts,
    headings,
    buttons,
    uniqueLinks: [...new Map(links.map((l) => [l.href, l])).values()].slice(0, 100),
  };
})();
