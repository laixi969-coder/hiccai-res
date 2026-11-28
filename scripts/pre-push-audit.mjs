#!/usr/bin/env node
/**
 * Pre-push Clean-Room & Security Audit Gate for rebuilt web applications.
 * Usage:
 *   node scripts/pre-push-audit.mjs <project-dir> [--forbidden "domain.com,PrivateBrand"]
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve, relative } from "node:path";

const projectDir = resolve(process.argv[2] || ".");
let forbiddenRaw = "";
const idx = process.argv.indexOf("--forbidden");
if (idx !== -1 && process.argv[idx + 1]) {
  forbiddenRaw = process.argv[idx + 1];
}
const forbiddenTerms = forbiddenRaw
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const errors = [];
const warnings = [];

// 1. Check .gitignore exists and excludes sensitive/build paths
const gitignorePath = join(projectDir, ".gitignore");
if (!existsSync(gitignorePath)) {
  errors.push("Missing .gitignore file.");
} else {
  const gi = readFileSync(gitignorePath, "utf8");
  for (const must of ["node_modules", ".next", ".env"]) {
    if (!gi.includes(must)) {
      errors.push(`.gitignore does not appear to exclude '${must}'.`);
    }
  }
}

// 2. Warn on next.config.ts (known Next 15 + TS 7 / Node 25 hazard)
if (existsSync(join(projectDir, "next.config.ts"))) {
  warnings.push("Found next.config.ts — prefer next.config.mjs + typescript@5.8.3 under Next 15 / Node 25.");
}

// 3. Ensure no .env.local or .env is tracked or sitting exposed without ignore
if (existsSync(join(projectDir, ".env.local"))) {
  warnings.push("Local .env.local exists (verify it is gitignored before committing).");
}

// 4. Scan source files for secrets, forbidden target terms, and unguarded fetch redirects
const SECRET_PATTERNS = [
  { name: "OpenAI/DeepSeek style key", re: /\bsk-[a-zA-Z0-9]{20,}\b/ },
  { name: "Google API key", re: /\bAIza[a-zA-Z0-9_-]{24,}\b/ },
  { name: "GitHub token", re: /\bgh[pousr]_[a-zA-Z0-9]{30,}\b/ },
  { name: "Private key block", re: /-----BEGIN (?:RSA |EC )?PRIVATE KEY-----/ },
];

const IGNORE_DIRS = new Set(["node_modules", ".next", ".git", "out", "dist", "build"]);

function scanDir(dir) {
  for (const entry of readdirSync(dir)) {
    if (IGNORE_DIRS.has(entry)) continue;
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      scanDir(full);
    } else if (/\.(ts|tsx|js|jsx|mjs|cjs|json|md|css|html|example)$/i.test(entry)) {
      if (entry === "package-lock.json") continue;
      const content = readFileSync(full, "utf8");
      const rel = relative(projectDir, full);

      for (const pat of SECRET_PATTERNS) {
        if (pat.re.test(content)) {
          errors.push(`Hardcoded secret (${pat.name}) detected in ${rel}`);
        }
      }

      for (const term of forbiddenTerms) {
        if (content.toLowerCase().includes(term.toLowerCase())) {
          errors.push(`Forbidden clean-room term '${term}' leaked in ${rel}`);
        }
      }

      // Check API audit/fetch routes for SSRF redirect hygiene
      if (/src\/app\/api\/.*audit.*\.ts$/i.test(rel)) {
        if (content.includes("fetch(") && !content.includes('redirect: "manual"') && !content.includes("redirect: 'manual'")) {
          warnings.push(`${rel} performs outbound fetch without redirect: "manual" (check redirect SSRF protection).`);
        }
      }
    }
  }
}

scanDir(projectDir);

if (warnings.length > 0) {
  console.log("Warnings:");
  for (const w of warnings) console.log(`  ! ${w}`);
}

if (errors.length > 0) {
  console.error("PRE-PUSH AUDIT FAILED:");
  for (const e of errors) console.error(`  x ${e}`);
  process.exit(1);
}

console.log(`[ok] Pre-push clean-room & security audit PASSED for ${projectDir}`);
