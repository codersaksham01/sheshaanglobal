# Technical SEO Audit & Implementation Report — Sheshaan Global

**Domain:** `https://www.sheshaanglobal.com`  
**Audit Date:** 2026-12-09  
**Scope:** Automated repository audit (`scripts/seo-audit.mjs`), schema/sitemap verification (`scripts/verify-schemas.mjs`), and live browser rendering audit across 38 route files.

---

## 1. Before-and-After Technical SEO Audit

| Issue | Affected URL(s) | Severity | Business Impact | Correction Implemented | Status | Verification Result |
|---|---|---|---|---|---|---|
| Global `hreflang` pointing all subpages to localized homepages | All non-home routes via `__root.tsx` | High | Search engines received conflicting `hreflang="ar/fr/ru"` signals on `/about`, `/products/*`, `/contact`, etc. | Moved `en`, `ar`, `fr`, `ru`, `x-default` `hreflang` links out of `src/routes/__root.tsx` into `src/routes/index.tsx` (reciprocal with `src/routes/$locale.tsx`). | Completed | Verified in `index.tsx` & `$locale.tsx`; `0` global `hreflang` leaks. |
| `noindex` route listed in XML sitemaps | `/company-policies` in `sitemap[.]xml.ts` and `verify-schemas.mjs` | High | Contradictory indexation signal (`noindex, follow` in `<meta>` while listed in `sitemap.xml`). | Removed `/company-policies` from `sitemap[.]xml.ts` and `scripts/verify-schemas.mjs`; added check in `scripts/seo-audit.mjs`. | Completed | `npm run seo:audit` & `npm run build` passed. |
| Duplicate canonical / description across dual corridor routes | `/products/$slug/export-to/$region` vs `/products/$category/$slug/export-to/$region` | High | 784 product-market corridor URLs had duplicate descriptions and competing self-canonicals. | Canonicalized `/products/$slug/export-to/$region` to `${SITE_URL}/products/${empirical.categorySlug}/${empirical.slug}/export-to/${params.region}` when `empirical` exists. | Completed | `npm run seo:audit` passed (`38` route files checked). |
| Broken product URL `/products/kabuli-chickpeas` returning `404` | `/products/kabuli-chickpeas` | Critical | Direct organic/buyer navigation to `kabuli-chickpeas` hit a `404` with `0` `<h1>` tags. | Added `"kabuli-chickpeas"` and `"kabuli-chana"` aliases to `SITE_SLUG_ALIASES` in `src/lib/site.ts`, plus semantic `<main>` + `<h1>` on `notFoundComponent`. | Completed | Browser verified HTTP `200` with `<h1>Chickpeas</h1>`. |
| Blank policy sections due to `whileInView` opacity trap | `/company-policies` | Critical | Crawlers and users saw 5 empty-appearing policy cards (`opacity: 0`). | Removed Framer Motion `initial={{ opacity: 0 }}` from policy cards in `src/routes/company-policies.tsx`. | Completed | Browser verified all 5 sections render visibly (`opacity: 1`). |
| Faded hero / spec cards & raw SEO `<h1>` on product pages | `/products/$slug` | High | Hero text faded (`opacity < 1`) and `<h1>` showed pipe-delimited `<title>` string. | Removed `initial={{ opacity: 0 }}` traps, wrapped in `<main>`, updated `<h1>` to clean `{product.name}`. | Completed | Browser verified `<main>` & clean `<h1>` on `/products/kabuli-chickpeas`. |
| `seo:audit` script failing on lowercase `const title` | `about.tsx`, `export-process.tsx`, `global-export-markets.tsx`, `index.tsx` | Medium | Automated CI SEO check exited with code `1`. | Updated `scripts/seo-audit.mjs` to detect both `const TITLE` and `const title` + `{ title }` shorthand and check `noindex` sitemap exclusions. | Completed | `npm run seo:audit` exits with code `0`. |
| Missing `WebSite` `SearchAction` & category `ItemList` JSON-LD | `/`, `/products/$slug` (categories) | Medium | Missed structured-data coverage for site search and category item lists. | Added `WebSite` JSON-LD (`/?q=` handled in `products.index.tsx`) on `/` and `BreadcrumbList` + `ItemList` (without fake Offer prices/reviews) on all 8 category pages. | Completed | `npm run build` (`verify-schemas.mjs`) passed. |
| `robots.txt` missing `sitemap-index.xml` reference | `/robots.txt` | Low | Child sitemaps (`sitemap-static.xml`, `sitemap-categories.xml`, `sitemap-products.xml`, `sitemap-corridors.xml`) were only discovered if `/sitemap-index.xml` was known. | Added `Sitemap: https://www.sheshaanglobal.com/sitemap-index.xml` to `public/robots.txt`. | Completed | Verified in `public/robots.txt`. |

---

## 2. Reusable SEO Infrastructure (`src/lib/seo.ts`)
- `buildCanonicalUrl(path)`: Normalizes trailing slashes against `https://www.sheshaanglobal.com`.
- `buildPageHead(...)`: Generates unique title, meta description, `robots` directive (`index, follow` or `noindex, follow`), Open Graph tags, Twitter card tags, and canonical `<link>`.
- `buildBreadcrumbJsonLd(items)`: Generates valid `BreadcrumbList` JSON-LD.
- `scripts/seo-audit.mjs`: Automated route-level check for missing/duplicate titles, missing/duplicate meta descriptions, missing canonicals, malformed JSON-LD, `robots.txt` directives, and `noindex` sitemap contradictions.
- `scripts/verify-schemas.mjs`: Generates `public/sitemap-index.xml` and child XML sitemaps and validates `Corporation`, `Product`, `ImageObject`, `HowTo`, `SpecialAnnouncement`, `BreadcrumbList`, `FAQPage`, and `TradeCorridor` schemas on every production build.

---

## 3. Structured Data Policy (No Fabricated Rich-Result Fields)
Sheshaan Global operates on a **B2B quotation model**. Consistent with Google Search Essentials:
- No fabricated `Offer` prices, currency values, `InStock` availability, `aggregateRating`, or `Review` markup is emitted.
- `Organization` and `AboutPage` schemas use only verified company details from `src/lib/company.ts`.
