#!/usr/bin/env node
/**
 * SEO Quality Gate — automated validation for Sheshaan Global
 *
 * Exit codes: 0 = pass, 1 = fail
 */

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const routesDir = join(root, "src", "routes");

function walk(dir) {
  const entries = readdirSync(dir);
  const files = [];
  for (const entry of entries) {
    const p = join(dir, entry);
    const stat = statSync(p);
    if (stat.isDirectory()) {
      if (entry === "components" || entry === "lib" || entry === "assets") continue;
      files.push(...walk(p));
    } else if (entry.endsWith(".tsx") || entry.endsWith(".ts")) {
      files.push(p);
    }
  }
  return files;
}

const routeFiles = walk(routesDir);
const issues = [];
const warnings = [];

const titles = new Map();
const descriptions = new Map();

for (const file of routeFiles) {
  const source = readFileSync(file, "utf8");
  const rel = relative(root, file);
  if (!source.includes("createFileRoute")) continue;
  if (rel.includes("README") || rel.includes("desktop.ini")) continue;
  if (!rel.includes("/routes/")) continue;

  const hasNoindex = source.includes('"noindex"') || source.includes("'noindex'");

  // Title
  const hasTitle =
    /\{\s*title\b/.test(source) ||
    /const\s+(?:TITLE|title)\s*=/.test(source) ||
    source.includes("seoTitle");

  if (!hasTitle) issues.push(`${rel}: missing page title`);

  // Description
  const hasDescription =
    /name:\s*"description"/.test(source) ||
    /name:\s*'description'/.test(source) ||
    /\bdescription\s*:/.test(source);

  if (!hasDescription) issues.push(`${rel}: missing meta description`);

  // Canonical
  if (!hasNoindex) {
    const hasCanonical =
      /rel:\s*"canonical"/.test(source) ||
      /rel:\s*'canonical'/.test(source) ||
      /canonical\s*[:]/.test(source);
    if (!hasCanonical) issues.push(`${rel}: missing canonical link`);
  }

  // Duplicate titles
  const titleMatch = source.match(/const\s+(?:TITLE|title)\s*=\s*["`]([^"`]+)["`]/);
  if (titleMatch) {
    const key = titleMatch[1].trim().toLowerCase();
    if (titles.has(key)) {
      issues.push(`${rel}: duplicate title "${titleMatch[1].trim()}" also in ${titles.get(key)}`);
    } else {
      titles.set(key, rel);
    }
  }

  // Duplicate descriptions
  const descMatch = source.match(/const\s+(?:DESC|DESCRIPTION|description|desc)\s*=\s*["`]([^"`]+)["`]/);
  if (descMatch) {
    const key = descMatch[1].trim().toLowerCase();
    if (descriptions.has(key)) {
      issues.push(`${rel}: duplicate description also in ${descriptions.get(key)}`);
    } else {
      descriptions.set(key, rel);
    }
  }

  // JSON-LD @context check
  for (const m of source.matchAll(/type:\s*"application\/ld\+json"[\s\S]*?children:\s*JSON\.stringify\((\{[\s\S]*?\})\)/g)) {
    if (!m[1].includes('"@context"') && !m[1].includes("'@context'")) {
      issues.push(`${rel}: JSON-LD block missing @context`);
    }
  }
}

// robots.txt
try {
  const robots = readFileSync(join(root, "public", "robots.txt"), "utf8");
  if (!robots.includes("Sitemap:")) issues.push("public/robots.txt: missing Sitemap directive");
  const lines = robots.split("\n");
  const hasFullBlock = lines.some((l) => /^Disallow:\s*\/\s*$/.test(l.trim()));
  const hasAllowAll = lines.some((l) => /^Allow:\s*\/\s*$/.test(l.trim()));
  if (hasFullBlock && !hasAllowAll) issues.push("public/robots.txt: blocks full site");
} catch {
  issues.push("public/robots.txt: file not found");
}

// llms.txt
try {
  readFileSync(join(root, "public", "llms.txt"), "utf8");
} catch {
  warnings.push("public/llms.txt: file not found — GEO/AEO impact");
}

// Obsolete meta keywords
for (const file of routeFiles) {
  const source = readFileSync(file, "utf8");
  const rel = relative(root, file);
  if (!source.includes("createFileRoute")) continue;
  if (/name:\s*"keywords"/.test(source) || /name:\s*'keywords'/.test(source)) {
    warnings.push(`${rel}: uses obsolete meta keywords tag`);
  }
}

// Report
const failed = issues.length > 0;
console.log("\n" + "=".repeat(60));
console.log(`  SEO Quality Gate — ${routeFiles.length} route files checked`);
console.log("=".repeat(60));

if (issues.length > 0) {
  console.log(`\n❌ FAILED (${issues.length} issues):`);
  for (const issue of issues) console.log(`  • ${issue}`);
}
if (warnings.length > 0) {
  console.log(`\n⚠️  WARNINGS (${warnings.length}):`);
  for (const w of warnings) console.log(`  • ${w}`);
}
if (!failed) {
  console.log("\n✅ All SEO quality gates passed.");
}
console.log("=".repeat(60) + "\n");

process.exit(failed ? 1 : 0);
