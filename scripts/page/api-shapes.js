/**
 * Passive API Shape Recorder (A0 Read-Only observer).
 * Records endpoint templates and JSON type schemas ONLY (never stores private values or tokens).
 * Call window.__hiccaiApi.dump() to inspect, window.__hiccaiApi.stop() to restore.
 */
(() => {
  if (window.__hiccaiApi) return { status: "already_installed" };

  const records = [];
  const origFetch = window.fetch.bind(window);

  function normalizePath(rawUrl) {
    try {
      const u = new URL(rawUrl, location.origin);
      const cleanPath = u.pathname
        .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, ":uuid")
        .replace(/\/\d+(?=\/|$)/g, "/:id");
      return `${u.origin === location.origin ? "" : u.origin}${cleanPath}`;
    } catch {
      return String(rawUrl).slice(0, 80);
    }
  }

  function shapeOf(val, depth = 0) {
    if (val === null) return "null";
    if (depth > 3) return typeof val;
    if (Array.isArray(val)) return val.length ? [shapeOf(val[0], depth + 1)] : [];
    if (typeof val === "object") {
      const out = {};
      for (const [k, v] of Object.entries(val).slice(0, 25)) {
        out[k] = shapeOf(v, depth + 1);
      }
      return out;
    }
    return typeof val;
  }

  window.fetch = async (...args) => {
    const reqUrl = typeof args[0] === "string" ? args[0] : args[0]?.url || "";
    const method = (args[1]?.method || args[0]?.method || "GET").toUpperCase();
    const res = await origFetch(...args);
    try {
      const ct = res.headers.get("content-type") || "";
      if (ct.includes("application/json")) {
        const clone = res.clone();
        const json = await clone.json();
        records.push({
          method,
          endpoint: normalizePath(reqUrl),
          status: res.status,
          responseShape: shapeOf(json),
        });
      }
    } catch {
      // ignore non-json
    }
    return res;
  };

  window.__hiccaiApi = {
    dump: () => records.slice(-100),
    stop: () => {
      window.fetch = origFetch;
      delete window.__hiccaiApi;
    },
  };

  return { status: "installed" };
})();
