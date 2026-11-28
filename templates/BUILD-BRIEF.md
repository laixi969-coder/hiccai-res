# Clean-Room Rebuild Brief — {{PRODUCT}}

## 1. Product Essence & Pillars
- Core value proposition (clean-room brand name & positioning):
- Navigation pillars & closed-loop workflow steps:

## 2. Tech Stack & Local-First Contract
- Framework: Next.js 15 (App Router, `next.config.mjs`, `typescript@5.8.3`) + React 19 + Tailwind CSS v4 + Zustand (`persist` with versioned `merge`)
- Zero-key Demo mode: 100% synthetic domain fixtures (zero private data from observed site)
- Live BYO API mode: Browser modal + `.env.local` fallback + read-only `/api/.../env-status`

## 3. Model / Adapter Layer (Domain-Strict)
- Required providers & latest models:
- Special protocol constraints (e.g. reasoning `temperature`, custom `ep-xxxx` Endpoint IDs, native Anthropic `/v1/messages`, citations):

## 4. Security & Verification Gate
- [ ] SSRF guard (`redirect: "manual"`, private/metadata/CGNAT IPv4 & IPv6 block, response size cap)
- [ ] API failures isolated from KPI/analytics calculations (`errors[]` vs `results[]`)
- [ ] Clean-room scan (`pre-push-audit.mjs` exits 0)
- [ ] `npm run build` exits 0 with 0 warnings/errors
- [ ] Chrome live visual + 0 console error check across all primary pages
