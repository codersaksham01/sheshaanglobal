import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const routesDir = join(root, "src", "routes");
const routeFiles = [];

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) walk(path);
    else if (entry.endsWith(".tsx") || entry.endsWith(".ts")) routeFiles.push(path);
  }
}

walk(routesDir);

const issues = [];
const titles = new Map();
const descriptions = new Map();

for (const file of routeFiles) {
  const source = readFileSync(file, "utf8");
  const rel = relative(root, file);
  if (!source.includes("createFileRoute")) continue;
  if (rel.includes("README") || rel.includes("sitemap")) continue;

  const usesBuildPageHead = source.includes("buildPageHead(");
  const hasCanonical =
    source.includes('rel: "canonical"') ||
    source.includes("rel: 'canonical'") ||
    (usesBuildPageHead && /\bpath\s*[:,]/.test(source));
  if (!hasCanonical) {
    issues.push(`${rel}: missing canonical link`);
  }

  const hasDescription =
    source.includes('name: "description"') ||
    source.includes("name: 'description'") ||
    (usesBuildPageHead && /\bdescription\s*[:,]/.test(source));
  if (!hasDescription) {
    issues.push(`${rel}: missing meta description`);
  }

  const hasTitle =
    /\{\s*title\b/.test(source) ||
    /const\s+(?:TITLE|title)\s*=/.test(source) ||
    source.includes("seoTitle");
  if (!hasTitle) {
    issues.push(`${rel}: missing title metadata`);
  }

  const titleMatch = source.match(/const\s+(?:TITLE|title)\s*=\s*["`]([^"`]+)["`]/);
  if (titleMatch && !titleMatch[1].includes("${")) {
    const key = titleMatch[1].trim().toLowerCase();
    const previous = titles.get(key);
    if (previous) issues.push(`${rel}: duplicate title also in ${previous}`);
    titles.set(key, rel);
  }

  const descMatch = source.match(/const\s+(?:DESC|DESCRIPTION|description|desc)\s*=\s*["`]([^"`]+)["`]/);
  if (descMatch && !descMatch[1].includes("${")) {
    const key = descMatch[1].trim().toLowerCase();
    const previous = descriptions.get(key);
    if (previous) issues.push(`${rel}: duplicate description also in ${previous}`);
    descriptions.set(key, rel);
  }

  for (const jsonld of source.matchAll(/JSON\.stringify\((\{[\s\S]*?\})\)/g)) {
    if (
      !jsonld[1].includes('"@context"') &&
      !jsonld[1].includes("'@context'")
    ) {
      issues.push(`${rel}: JSON-LD block may be missing @context`);
    }
  }
}

const robots = readFileSync(join(root, "public", "robots.txt"), "utf8");
if (!robots.includes("Sitemap:")) issues.push("public/robots.txt: missing Sitemap directive");
// Only flag when the wildcard (User-agent: *) section disallows the whole site.
// Targeted blocks (e.g. AI-training bots like GPTBot/Google-Extended/Applebot-Extended)
// are intentional and must not trip this check.
{
  let inWildcard = false;
  let wildcardDisallowsAll = false;
  for (const rawLine of robots.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    if (/^user-agent:\s*\*\s*$/i.test(line)) {
      inWildcard = true;
    } else if (/^user-agent:/i.test(line)) {
      inWildcard = false;
    } else if (inWildcard && /^disallow:\s*\/\s*$/i.test(line)) {
      wildcardDisallowsAll = true;
    }
  }
  if (wildcardDisallowsAll) issues.push("public/robots.txt: blocks the full site");
}

const sitemapTs = readFileSync(join(root, "src", "routes", "sitemap[.]xml.ts"), "utf8");
if (sitemapTs.includes('"/company-policies"')) {
  issues.push("src/routes/sitemap[.]xml.ts: includes noindex route /company-policies");
}

if (issues.length) {
  console.error("SEO audit found issues:");
  for (const issue of issues) console.error(`- ${issue}`);
  process.exit(1);
}

console.log(`SEO audit passed: ${routeFiles.length} route files checked.`);
