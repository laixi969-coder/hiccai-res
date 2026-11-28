#!/usr/bin/env node
/**
 * Initialize a clean-room reverse engineering & rebuild knowledge base (KB).
 * Usage:
 *   node scripts/init-re-kb.mjs --product "TargetApp" [--dir ./re-targetapp]
 */
import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const TEMPLATES_DIR = resolve(__dirname, "..", "templates");

function parseArgs(argv) {
  const args = { product: "", dir: "" };
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === "--product" && argv[i + 1]) args.product = argv[++i];
    else if (argv[i] === "--dir" && argv[i + 1]) args.dir = argv[++i];
  }
  return args;
}

const { product, dir } = parseArgs(process.argv);
if (!product.trim()) {
  console.error("Usage: node scripts/init-re-kb.mjs --product \"<Name>\" [--dir <path>]");
  process.exit(1);
}

const slug = product
  .toLowerCase()
  .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, "-")
  .replace(/^-+|-+$/g, "") || "product";

const kbDir = resolve(dir || join(process.cwd(), `re-${slug}`));
const today = new Date().toISOString().slice(0, 10);

const dirs = [
  "sandbox",
  "inventory",
  "screens",
  "flows",
  "rules",
  "data-model",
  "design",
  "api",
  "clone",
  "evidence",
  "log",
];

for (const d of dirs) {
  mkdirSync(join(kbDir, d), { recursive: true });
}

function renderTemplate(fileName) {
  const raw = readFileSync(join(TEMPLATES_DIR, fileName), "utf8");
  return raw.replaceAll("{{PRODUCT}}", product).replaceAll("{{DATE}}", today);
}

function writeIfMissing(relPath, content) {
  const full = join(kbDir, relPath);
  if (!existsSync(full)) writeFileSync(full, content, "utf8");
}

writeIfMissing("00-charter.md", renderTemplate("00-charter.md"));
writeIfMissing("STATUS.md", renderTemplate("STATUS.md"));
writeIfMissing("BUILD-BRIEF.md", renderTemplate("BUILD-BRIEF.md"));
writeIfMissing(
  "sandbox/environment.md",
  `# Environment & Safety Preflight — ${product}\n\n- **Date**: ${today}\n- **Safety Level**: L4 (Observe only)\n- **Browser Mode**: Chrome DevTools MCP (--autoConnect)\n- **Account / Workspace Identifiers**: [masked]\n- **Baseline Counts**: (record before any L2/L3 write)\n`
);
writeIfMissing(
  "sandbox/ledger.csv",
  "id,date,class,action,location,before_value,status,notes\n"
);
writeIfMissing(
  "evidence/index.csv",
  "id,date,route,type,masked,summary\n"
);
writeIfMissing(
  "inventory/screens.md",
  `# Screen & Route Map — ${product}\n\n| ID | Route | Pillar | Status | Evidence |\n|---|---|---|---|---|\n`
);
writeIfMissing(
  "clone/barriers.md",
  `# Production Launch Barriers — ${product}\n\n| ID | Category | Blocked Feature | Severity | Mitigation | Evidence |\n|---|---|---|---|---|---|\n`
);
writeIfMissing("sources.md", `# Public Sources — ${product}\n\n| ID | URL | Summary |\n|---|---|---|\n`);
writeIfMissing("glossary.md", `# Domain Glossary — ${product}\n\n`);
writeIfMissing("questions.md", `# Open Questions — ${product}\n\n`);

console.log(`[ok] Initialized clean-room KB at: ${kbDir}`);
