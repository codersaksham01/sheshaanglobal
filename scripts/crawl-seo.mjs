import fs from "node:fs";
import path from "node:path";

const BASE = process.env.CRAWL_BASE || "http://localhost:4173";
const PUBLIC_DIR = path.resolve(process.cwd(), "public");
const OUT_PATH = process.env.CRAWL_OUT || "crawl-report.json";

function extractLocs(xmlFile) {
  const full = path.join(PUBLIC_DIR, xmlFile);
  if (!fs.existsSync(full)) return [];
  const xml = fs.readFileSync(full, "utf8");
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
    m[1].replace("https://www.sheshaanglobal.com", ""),
  );
}

function hasIncompleteProduct(value) {
  if (!value || typeof value !== "object") return false;
  const types = [value["@type"]].flat();
  const isProduct = types.some((type) => /^(?:https?:\/\/schema\.org\/)?Product$/.test(type));
  if (isProduct && !value.offers && !value.review && !value.aggregateRating) return true;
  return Object.values(value).some(hasIncompleteProduct);
}

const staticUrls = extractLocs("sitemap-static.xml");
const categoryUrls = extractLocs("sitemap-categories.xml");
const productUrls = extractLocs("sitemap-products.xml");
const corridorUrls = extractLocs("sitemap-corridors.xml");

// Also fetch /sitemap.xml from the running server to discover /products/$slug entries
let dynamicSitemapUrls = [];
try {
  const res = await fetch(`${BASE}/sitemap.xml`);
  if (res.ok) {
    const xml = await res.text();
    dynamicSitemapUrls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
      m[1].replace("https://www.sheshaanglobal.com", ""),
    );
  }
} catch {
  // ignore
}

// Deduplicate all discoverable URLs; crawl all static, category, product, and dynamic non-corridor URLs + representative corridors
const allNonCorridor = Array.from(
  new Set([
    ...staticUrls,
    ...categoryUrls,
    ...productUrls,
    ...dynamicSitemapUrls.filter((u) => !u.includes("/export-to/")),
  ]),
);
// Sample 40 corridor URLs across different products and regions + all /exports/* lanes
const sampledCorridors = corridorUrls.filter((_, idx) => idx % 20 === 0);
const targetUrls = Array.from(new Set([...allNonCorridor, ...sampledCorridors]));

console.log(
  `Discovered ${staticUrls.length} static, ${categoryUrls.length} category, ${productUrls.length} product, ${corridorUrls.length} corridor URLs (${dynamicSitemapUrls.length} in /sitemap.xml). Crawling ${targetUrls.length} URLs...`,
);

const results = [];
const titleMap = new Map();
const descMap = new Map();
const h1Map = new Map();

const CONCURRENCY = 8;
let index = 0;

async function crawlOne(urlPath) {
  const url = `${BASE}${urlPath || "/"}`;
  try {
    const res = await fetch(url, { redirect: "manual" });
    const html = await res.text();
    const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() || "";
    const desc =
      html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i)?.[1]?.trim() ||
      html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i)?.[1]?.trim() ||
      "";
    const canonical =
      html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i)?.[1]?.trim() || "";
    const robots =
      html.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']*)["']/i)?.[1]?.trim() || "";
    const h1 =
      html
        .match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]
        ?.replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim() || "";
    const hasMain = /<main[\s>]/i.test(html);
    const hasRfqCta = /Request a Quot|Request Quote|Send Inquiry|WhatsApp/i.test(html);

    const jsonLdBlocks = [
      ...html.matchAll(
        /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
      ),
    ];
    let invalidJsonLd = 0;
    let incompleteProductJsonLd = 0;
    for (const block of jsonLdBlocks) {
      try {
        if (hasIncompleteProduct(JSON.parse(block[1]))) incompleteProductJsonLd++;
      } catch {
        invalidJsonLd++;
      }
    }

    const imgs = [...html.matchAll(/<img\b[^>]*>/gi)];
    const imgsMissingAlt = imgs.filter((m) => !/\balt=/i.test(m[0])).length;

    const record = {
      path: urlPath || "/",
      status: res.status,
      title,
      descLength: desc.length,
      desc,
      h1,
      canonical,
      robots,
      hasMain,
      hasRfqCta,
      jsonLdCount: jsonLdBlocks.length,
      invalidJsonLd,
      incompleteProductJsonLd,
      imgCount: imgs.length,
      imgsMissingAlt,
    };
    results.push(record);
  } catch (err) {
    results.push({ path: urlPath, status: 0, error: String(err) });
  }
}

async function worker() {
  while (index < targetUrls.length) {
    const next = targetUrls[index++];
    await crawlOne(next);
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

const issues = [];
for (const r of results) {
  if (r.status !== 200) issues.push({ path: r.path, issue: `HTTP ${r.status}` });
  if (!r.title) issues.push({ path: r.path, issue: "Missing <title>" });
  if (!r.desc) issues.push({ path: r.path, issue: "Missing meta description" });
  if (!r.h1) issues.push({ path: r.path, issue: "Missing <h1>" });
  if (!r.canonical) issues.push({ path: r.path, issue: "Missing canonical" });
  if (r.canonical) {
    const expected = `https://www.sheshaanglobal.com${r.path === "/" ? "/" : r.path}`;
    if (r.canonical !== expected) {
      issues.push({
        path: r.path,
        issue: `Sitemap URL has non-self canonical (${r.canonical})`,
      });
    }
  }
  if (r.invalidJsonLd > 0)
    issues.push({ path: r.path, issue: `${r.invalidJsonLd} invalid JSON-LD` });
  if (r.incompleteProductJsonLd > 0)
    issues.push({ path: r.path, issue: "Product JSON-LD missing offers, reviews or ratings" });
  if (r.robots?.includes("noindex"))
    issues.push({ path: r.path, issue: "Sitemap URL has noindex" });
  if (r.imgsMissingAlt > 0)
    issues.push({ path: r.path, issue: `${r.imgsMissingAlt} imgs missing alt` });

  if (r.title) {
    const arr = titleMap.get(r.title) || [];
    arr.push(r.path);
    titleMap.set(r.title, arr);
  }
  if (r.desc) {
    const arr = descMap.get(r.desc) || [];
    arr.push(r.path);
    descMap.set(r.desc, arr);
  }
  if (r.h1) {
    const arr = h1Map.get(r.h1) || [];
    arr.push(r.path);
    h1Map.set(r.h1, arr);
  }
}

const dupTitles = [...titleMap.entries()].filter(([, paths]) => paths.length > 1);
const dupDescs = [...descMap.entries()].filter(([, paths]) => paths.length > 1);
const dupH1s = [...h1Map.entries()].filter(([, paths]) => paths.length > 1);

const report = {
  crawledAt: new Date().toISOString(),
  totalDiscoveredInSitemaps: {
    static: staticUrls.length,
    categories: categoryUrls.length,
    products: productUrls.length,
    corridors: corridorUrls.length,
    dynamicSitemap: dynamicSitemapUrls.length,
  },
  totalCrawled: results.length,
  status200: results.filter((r) => r.status === 200).length,
  non200: results.filter((r) => r.status !== 200),
  duplicateTitles: dupTitles.map(([title, paths]) => ({ title, paths })),
  duplicateDescriptions: dupDescs.map(([desc, paths]) => ({ desc, paths })),
  duplicateH1s: dupH1s.map(([h1, paths]) => ({ h1, paths })),
  issues,
};

fs.writeFileSync(OUT_PATH, JSON.stringify(report, null, 2));
console.log(
  `Crawled ${report.totalCrawled} URLs -> ${report.status200} HTTP 200, ${report.non200.length} non-200, ${dupTitles.length} dup titles, ${dupDescs.length} dup descs, ${dupH1s.length} dup H1s, ${issues.length} total issues.`,
);
if (process.env.CRAWL_STRICT === "1" && (issues.length > 0 || dupTitles.length > 0)) {
  process.exitCode = 1;
}
