#!/usr/bin/env node
/**
 * Validate a hiccai-res reverse-engineering knowledge base.
 * Usage:
 *   node scripts/check-re-kb.mjs <kb-dir> [--closing]
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const kbDir = resolve(process.argv[2] || ".");
const closing = process.argv.includes("--closing");

const errors = [];
const warnings = [];

const requiredFiles = [
  "00-charter.md",
  "STATUS.md",
  "BUILD-BRIEF.md",
  "sandbox/environment.md",
  "sandbox/ledger.csv",
  "inventory/screens.md",
  "clone/barriers.md",
  "evidence/index.csv",
];

for (const rel of requiredFiles) {
  if (!existsSync(join(kbDir, rel))) {
    errors.push(`Missing required KB file: ${rel}`);
  }
}

// Check ledger rows
const ledgerPath = join(kbDir, "sandbox/ledger.csv");
if (existsSync(ledgerPath)) {
  const lines = readFileSync(ledgerPath, "utf8")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(1);
  for (const line of lines) {
    const cols = line.split(",");
    const id = cols[0] || "unknown";
    const status = (cols[6] || "").trim().toLowerCase();
    if (status === "open") {
      errors.push(`Ledger row ${id} is still 'open' — close or reconcile before continuing.`);
    }
    if (closing && (status === "fixture" || status === "human")) {
      errors.push(`Ledger row ${id} has status '${status}' (not allowed in --closing mode).`);
    }
  }
}

// Scan markdown files for accidental secret tokens
const SECRET_RE = /(?:sk-[a-zA-Z0-9]{20,}|AIza[a-zA-Z0-9_-]{24,}|ghp_[a-zA-Z0-9]{30,}|Bearer\s+[A-Za-z0-9._-]{28,})/;
function walk(dir) {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir)) {
    if (entry.startsWith(".")) continue;
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) walk(full);
    else if (/\.(md|csv|json|txt)$/i.test(entry)) {
      const content = readFileSync(full, "utf8");
      if (SECRET_RE.test(content)) {
        errors.push(`Potential secret token detected in ${full}`);
      }
      if (/\[inf\]/.test(content) && !/\[inf\s+Q-\d+\]/.test(content)) {
        warnings.push(`Inference tag without Q-### reference in ${full}`);
      }
    }
  }
}
walk(kbDir);

if (warnings.length > 0) {
  console.log("Warnings:");
  for (const w of warnings) console.log(`  - ${w}`);
}

if (errors.length > 0) {
  console.error("KB Validation FAILED:");
  for (const e of errors) console.error(`  x ${e}`);
  process.exit(1);
}

console.log(`[ok] KB validation passed (${closing ? "closing" : "standard"} mode): ${kbDir}`);
