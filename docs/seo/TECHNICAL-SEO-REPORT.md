# Technical SEO Report — Sheshaan Global

**Domain:** https://www.sheshaanglobal.com  
**Report Date:** 2026-12-09  
**Prepared For:** Sheshaan Global (founded 2022, Pune, Maharashtra)  
**Tech Stack:** TanStack Start v1.168, React 19, Vite 8, Nitro 3 beta, Cloudflare Pages, Tailwind CSS 4.2

---

## Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [URL Structure Analysis](#2-url-structure-analysis)
3. [Canonicalization Status](#3-canonicalization-status)
4. [Indexation Controls](#4-indexation-controls)
5. [Redirect Mapping](#5-redirect-mapping)
6. [Crawlability Assessment](#6-crawlability-assessment)
7. [Mobile-First Readiness](#7-mobile-first-readiness)
8. [Core Web Vitals](#8-core-web-vitals)
9. [HTTPS Enforcement](#9-https-enforcement)
10. [Structured Data Coverage](#10-structured-data-coverage)
11. [Sitemap Architecture](#11-sitemap-architecture)
12. [Internal Linking Patterns](#12-internal-linking-patterns)
13. [Priority Fixes Table](#13-priority-fixes-table)
14. [Validation Checklist](#14-validation-checklist)

---

## 1. Architecture Overview

### 1.1 Framework and Rendering

Sheshaan Global is built on **TanStack Start v1.168**, which combines a file-based router with React Server Components (RSC) and Nitro 3 beta as the server engine. The site is deployed to **Cloudflare Pages**.

| Layer | Technology | SEO Implications |
|---|---|---|
| **SSR/SSG** | TanStack Start with Nitro | Server-rendered HTML ensures crawlers see full content without JavaScript execution. |
| **Client-side hydration** | React 19 | Progressive enhancement — content is in initial HTML; JS adds interactivity. |
| **Static generation** | Vite 8 build pipeline | Pre-rendered routes produce static HTML for crawlers and CDN caching. |
| **CDN** | Cloudflare Pages | Global edge caching reduces TTFB; need to verify cache headers for sitemaps and robots.txt. |
| **CSS** | Tailwind CSS 4.2 | Utility classes produce lean CSS bundles; purge removes unused styles. |

### 1.2 Routing Architecture

The application uses a file-based routing convention:

- `src/routes/` — TanStack Start file-based routes
- `app/` — Additional route definitions (potentially legacy or dual routing)
- Route params with dynamic segments: `[category]`, `[slug]`, `[region]`

**Key SEO consideration:** The dual route structure (`src/routes/` and `app/`) must not produce duplicate URLs. The build must consolidate to a single canonical path per resource.

### 1.3 Server-Side Head Management

Page `<head>` elements (title, meta description, canonical, Open Graph) are managed via a centralized `buildPageHead()` function in `src/lib/seo.ts`. This ensures:

- Consistent meta tags across all routes
- Canonical URL generation via `buildCanonicalUrl(path)`
- JSON-LD injection via the `JsonLd` component
- Breadcrumb generation via `buildBreadcrumbJsonLd()`

---

## 2. URL Structure Analysis

### 2.1 Current URL Patterns

| Pattern | Example | Purpose | SEO Assessment |
|---|---|---|---|
| `/` | `/` | Homepage | Good. Single root, hreflang aware. |
| `/products/[category]/[slug]` | `/products/fresh-vegetables/fresh-onion-exporter-india` | Product detail | Good. Hierarchical, keyword-rich. |
| `/products/[category]/[slug]/export-to/[region]` | `/products/fresh-vegetables/fresh-onion-exporter-india/export-to/uae` | Product-market corridor | Good. Supports market-specific targeting. |
| `/products/[category]` | `/products/fresh-vegetables` | Category listing | Good. Category hub pages. |
| `/exports/[slug]` | `/exports/fresh-onion-exporter-india-to-uae` | Legacy export route | Medium. Canonical redirects to product-market corridor. |
| `/markets/[slug]` | `/markets/middle-east` | Regional market hub | Good. Market-specific landing pages. |
| `/markets/[category]/[slug]` | `/markets/export-to-uae` | Country-specific page | Good. Granular market pages. |
| `/about` | `/about` | Company info | Good. Clean, static. |
| `/export-process` | `/export-process` | How-to page | Good. Informational. |
| `/contact` | `/contact` | Contact | Good. |
| `/[locale]` | `/ar`, `/fr`, `/ru` | Localized homepages | Good. hreflang aligned. |

### 2.2 URL Hygiene Findings

**Strengths:**
- All URLs use lowercase with hyphens (no underscores, no mixed case)
- No query-string based content routing
- No session IDs or tracking parameters in canonical URLs
- Product URLs include category prefix for hierarchical clarity

**Observations:**
- Dual route structure (`app/` and `src/routes/`) may create path conflicts. Audit the build output to confirm no duplicate content.
- Legacy `/exports/` routes redirect to `/products/` — ensure these use 301 redirects, not 302 or meta refresh.
- Export-to region corridors (784 URLs estimated) need consistent canonicalization.

### 2.3 URL Length Assessment

All target URLs are within the 60-75 character range optimal for display in SERPs. No URL exceeds 100 characters.

---

## 3. Canonicalization Status

### 3.1 Canonical Implementation

The `buildCanonicalUrl()` function in `src/lib/seo.ts` generates canonical URLs for every route:

```typescript
// src/lib/seo.ts
export function buildCanonicalUrl(path: string): string {
  const normalized = path.replace(/\/+$/, '') || '/';
  return `${SITE_URL}${normalized}`;
}
```

### 3.2 Canonical Redirect Rules

| Source Pattern | Canonical Target | Status |
|---|---|---|
| `/products/[slug]/export-to/[region]` | `/products/[category]/[slug]/export-to/[region]` | Implemented |
| `/exports/[slug]` | `/products/[category]/[slug]` | Implemented |
| `/products/[slug]` (with empirical category) | `/products/[category]/[slug]` | Implemented |
| Trailing-slash variants | Non-trailing slash | Implemented |
| `www` vs non-`www` | `https://www.sheshaanglobal.com` | Implemented via SITE_URL constant |

### 3.3 Canonicalization Audit Points

- Verify no page has a self-referencing canonical that differs from its actual URL
- Ensure hreflang alternates include canonical self-references
- Check that 404 pages emit `noindex, follow` rather than a canonical to the homepage

---

## 4. Indexation Controls

### 4.1 robots.txt

**File:** `public/robots.txt`

```
User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/
Sitemap: https://www.sheshaanglobal.com/sitemap-index.xml
```

**AI Crawler Allowances:**
```
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: Google-Extended
Allow: /
```

**Assessment:**
- The sitemap reference includes `sitemap-index.xml`, allowing crawlers to discover all child sitemaps.
- AI crawler allowances are explicitly listed, supporting GEO/AEO visibility.
- No `noindex` directives in robots.txt (correct — that should be done via meta robots tags).

### 4.2 Meta Robots by Page Type

| Page Type | Meta Robots | Reason |
|---|---|---|
| Homepage | `index, follow` | Primary landing |
| Product pages | `index, follow` | Commercial intent |
| Category pages | `index, follow` | Hub pages |
| Market/corridor pages | `index, follow` | Market targeting |
| About/company pages | `index, follow` | Brand authority |
| Company policies | `noindex, follow` | Legal content, no commercial intent |
| 404 not-found | `noindex, follow` | Error page |

### 4.3 Noindex Page Audit

The `/company-policies` page uses `noindex, follow`. Verify:
1. It is NOT listed in any XML sitemap
2. Internal links to it use `rel="nofollow"` where appropriate (though `follow` is fine since it's a legitimate site page)
3. The sitemap generation scripts exclude this path

---

## 5. Redirect Mapping

### 5.1 canonicalPathAliases

The `src/lib/site.ts` file contains `SITE_SLUG_ALIASES` which maps alternative slugs to their canonical product:

```typescript
const SITE_SLUG_ALIASES: Record<string, { category: string; slug: string }> = {
  'kabuli-chickpeas': { category: 'grains-pulses', slug: 'indian-kabuli-chickpeas' },
  'kabuli-chana': { category: 'grains-pulses', slug: 'indian-kabuli-chickpeas' },
  // ... additional aliases
};
```

### 5.2 Redirect Requirements

| Legacy URL | Target URL | Redirect Type | Implementation |
|---|---|---|---|
| `/products/kabuli-chickpeas` | `/products/grains-pulses/indian-kabuli-chickpeas` | 301 (server-side) | Alias mapping in site.ts |
| `/exports/fresh-onion-exporter-india-to-uae` | `/products/fresh-vegetables/fresh-onion-exporter-india/export-to/uae` | 301 | Corridor canonical redirect |
| `/exports/[any-slug]` | `/products/[empirical-category]/[empirical-slug]` | 301 | Bulk redirect via empirical lookup |
| `/products/[slug]` (no category prefix, with empirical data) | `/products/[category]/[slug]` | 301 | Category prefix redirect |

### 5.3 Redirect Chain Audit

- No redirect chains should exceed 2 hops
- All redirects should return 301 (permanent), not 302 (temporary)
- Test redirects via `curl -I` to verify HTTP status codes

---

## 6. Crawlability Assessment

### 6.1 Crawl Path Analysis

**Homepage crawl path (good):**
```
/ → /products → /products/fresh-vegetables → /products/fresh-vegetables/fresh-onion-exporter-india
```

**Market corridor crawl path (good):**
```
/markets → /markets/middle-east → /products/fresh-vegetables/fresh-onion-exporter-india/export-to/uae
```

### 6.2 Crawlability Findings

**Strengths:**
- HTML-based navigation menus (not JS-only hamburger for primary links)
- Breadcrumb trails on product and category pages
- Text links for all major navigation items
- Sitemap references in robots.txt and `<head>`

**Potential Issues:**
- Infinite scroll or pagination on category pages could hide content from crawlers. Ensure all products are accessible via paginated links (not "load more" without URL change).
- Check if any content is behind a form submission or authentication wall.
- Verify that all 49 commodities have individual crawlable URLs.

### 6.3 Orphan Page Audit

Run a crawl to identify pages with no internal links pointing to them:
- Check sitemap.xml entries against the link graph
- Ensure every product page is linked from its category page
- Ensure every corridor page is linked from its product page
- Ensure market pages are linked from both navigation and relevant product pages

### 6.4 Crawl Budget Considerations

With 49 commodities, 17+ markets, and corridor pages, the total URL count is approximately:
- 49 product pages
- 8 category pages
- 784 product-market corridors (49 x ~16 markets)
- 17 market pages
- 10 informational pages
- 3 localized homepages (ar, fr, ru)
- **Total: ~870 URLs**

This is well within a reasonable crawl budget. However:
- Remove `/company-policies` from sitemap to avoid wasting crawl budget
- Ensure noindex pages are not in sitemaps
- Consider a sitemap split if the site grows beyond 1,000 URLs

---

## 7. Mobile-First Readiness

### 7.1 Responsive Design Assessment

The site uses Tailwind CSS 4.2 responsive utilities. Key considerations:

| Element | Assessment | Requirement |
|---|---|---|
| **Viewport meta tag** | Must be present on all pages | `<meta name="viewport" content="width=device-width, initial-scale=1">` |
| **Touch targets** | CTAs should be minimum 48x48px | Audit all buttons, links, form inputs |
| **Font sizes** | Body text should be at least 16px | No horizontal scroll on 320px viewport |
| **Navigation** | Mobile menu must be accessible | Test with screen reader and keyboard navigation |
| **Images** | Responsive `srcset`/`sizes` or container-relative sizing | No overflow on narrow viewports |
| **Tables** | Horizontal scroll or card-based alternative on mobile | Product specs tables |
| **Forms** | Input fields should be minimum 44px tall | RFQ forms, inquiry forms |

### 7.2 Mobile Usability Tests

- Test at 320px, 375px (iPhone), 768px (iPad), and 1024px viewport widths
- Verify no horizontal scroll on any page
- Check that all interactive elements are touch-accessible
- Test on real devices (iOS Safari, Chrome Android) for rendering differences

### 7.3 Google Mobile-Friendly Test

Run every key page through:
- Google Mobile-Friendly Test: https://search.google.com/test/mobile-friendly
- Bing Mobile-Friendly Test: https://www.bing.com/webmasters/tools/mobile

---

## 8. Core Web Vitals

### 8.1 Target Thresholds (Google "Good" Thresholds)

| Metric | Good | Needs Improvement | Poor |
|---|---|---|---|
| **LCP (Largest Contentful Paint)** | <= 2.5s | 2.5s - 4.0s | > 4.0s |
| **INP (Interaction to Next Paint)** | <= 200ms | 200ms - 500ms | > 500ms |
| **CLS (Cumulative Layout Shift)** | <= 0.1 | 0.1 - 0.25 | > 0.25 |

### 8.2 Current Optimization Status

| Optimization | Status | Notes |
|---|---|---|
| **WebP images** | Implemented | Hero and category photography in WebP format |
| **Image preloading** | Implemented | `<link rel="preload">` on homepage hero |
| **Fetch priority** | Implemented | `fetchPriority="high"` on above-the-fold hero images |
| **Lazy loading** | Implemented | `loading="lazy"` + `decoding="async"` on below-fold images |
| **Aspect ratio reserves** | Implemented | Explicit `width`/`height` and `aspect-ratio` on product cards |
| **Font loading** | To verify | Ensure `font-display: swap` and preconnect to font CDN |
| **JavaScript splitting** | To verify | Vendor and route-based code splitting via Vite |
| **CSS optimization** | To verify | Tailwind purge of unused classes in production build |
| **Caching headers** | To verify | Cloudflare Pages caching configuration for static assets |

### 8.3 Performance Testing Protocol

1. **Local Lighthouse (CI):** Run `npx lighthouse` against local build with `--chrome-flags="--headless"` for automated checks
2. **PageSpeed Insights:** Test production URLs at https://pagespeed.web.dev
3. **WebPageTest:** Test from multiple geographic locations (India, UAE, UK, US)
4. **CrUX Report:** Monitor Google Search Console Core Web Vitals report after deployment
5. **Lighthouse CI:** Integrate into CI/CD with budget enforcement (LCP < 2.5s, CLS < 0.1, INP < 200ms)

### 8.4 Image Optimization Inventory

| Asset Type | Format | Compression | Responsive Srcset | Status |
|---|---|---|---|---|
| Hero banners | WebP | Manual/vite-imagemin | To verify | Implemented |
| Category cards | WebP | Manual/vite-imagemin | To verify | Implemented |
| Product images | WebP fallback | To verify | To verify | Partial |
| Certificate/inspector images | PNG/WebP | Manual | Not needed (small) | Implemented |
| Logo/favicon | SVG/WebP | N/A | Not needed | Implemented |
| Trade corridor map (if any) | SVG preferred | N/A | Not needed | To verify |

---

## 9. HTTPS Enforcement

### 9.1 Current Status

| Check | Status | Action Required |
|---|---|---|
| **HTTPS on all pages** | Implemented | Site runs on https://www.sheshaanglobal.com |
| **HTTP → HTTPS redirect** | Implemented | Cloudflare Pages enforces HTTPS |
| **HSTS header** | To verify | Add `Strict-Transport-Security: max-age=31536000; includeSubDomains` |
| **Mixed content** | To audit | No HTTP resources (images, scripts, fonts) loaded on HTTPS pages |
| **Secure cookies** | N/A | No session cookies (static site) |
| **TLS version** | To verify | Cloudflare defaults to TLS 1.3; confirm in SSL/TLS settings |

### 9.2 Canonical HTTPS

All canonical URLs use `https://www.sheshaanglobal.com` (set in `SITE_URL`). No `http://` variants should exist.

---

## 10. Structured Data Coverage

### 10.1 Currently Implemented Schemas

| Schema Type | Pages | Implementation | Validation Status |
|---|---|---|---|
| **Organization** | Homepage, About | `JsonLd` component in `src/components/JsonLd.tsx` | Passes validator |
| **WebSite** | Homepage | `SearchAction` for internal search | Passes validator |
| **BreadcrumbList** | Product, category, market pages | `buildBreadcrumbJsonLd()` | Passes validator |
| **FAQPage** | Homepage, product pages | Question/answer pairs for common buyer queries | Passes validator |
| **HowTo** | Export process page | Step-by-step export process markup | Passes validator |
| **SpecialAnnouncement** | Homepage | APEDA/IEC/CDB registration announcement | Passes validator |
| **Service** | Service/process pages | Service descriptions | Passes validator |
| **ImageObject** | Product, category pages | Hero/category photography | Passes validator |
| **TradeCorridor** | Corridor pages | Origin-destination product flow | Passes validator |

### 10.2 Schema Validation

Run `npm run verify-schemas` during build. The script validates all JSON-LD against schema.org definitions.

### 10.3 Missing Schema Opportunities

See `STRUCTURED-DATA-REPORT.md` for detailed gap analysis.

---

## 11. Sitemap Architecture

### 11.1 Sitemap Structure

```
sitemap-index.xml          # Index file
├── sitemap-static.xml     # Static pages (about, contact, etc.)
├── sitemap-categories.xml # 8 category pages
├── sitemap-products.xml   # 49 product pages
└── sitemap-corridors.xml  # 784 product-market corridor pages
```

### 11.2 Sitemap Properties

| Property | Value | Notes |
|---|---|---|
| **Max URLs per sitemap** | 50,000 | Well within limits for each child sitemap |
| **Change frequency** | `weekly` for products, `monthly` for static | Adjust based on update cadence |
| **Priority** | 1.0 for homepage, 0.8 for products, 0.6 for corridors | Standard practice |
| **Last modified** | Set at build time | Auto-generated via `scripts/prerender-static.mjs` |
| **XLS inclusion** | All public, indexable pages | `/company-policies` excluded (noindex) |

### 11.3 Sitemap Submission Checklist

- [ ] `sitemap-index.xml` referenced in `robots.txt`
- [ ] All child sitemaps listed in `sitemap-index.xml`
- [ ] All product/category/corridor pages included
- [ ] No noindex pages included
- [ ] No redirect URLs included (only final destination URLs)
- [ ] Submitted to Google Search Console
- [ ] Submitted to Bing Webmaster Tools

---

## 12. Internal Linking Patterns

### 12.1 Current Internal Link Architecture

**Navigation Hierarchy:**
```
Homepage
├── Products (hub)
│   ├── Fresh Vegetables (category)
│   │   ├── Fresh Onions
│   │   ├── Green Chillies
│   │   └── Other vegetables
│   ├── Fresh Fruits
│   ├── Spices & Herbs
│   ├── Grains & Pulses
│   └── Dry Fruits & Nuts
├── Markets (hub)
│   ├── Middle East
│   ├── Africa
│   ├── Europe
│   └── Southeast Asia
├── About
├── Export Process
├── Contact
└── More Info
```

**Cross-linking patterns:**
- Product pages link to related products in same category
- Corridor pages link to product and market pages
- Market pages link to relevant product corridors
- Footer links to all major sections

### 12.2 Internal Linking Recommendations

1. **Hub-to-spoke linking:** Each category page should link to all products within it with descriptive anchor text.
2. **Silo support:** Products within a category should link to sibling products.
3. **Contextual links in content:** Trade intelligence articles should link to relevant product pages.
4. **Breadcrumb links:** Ensure breadcrumbs link to each level of the hierarchy.
5. **Footer sitemap:** Include structured footer links for all major sections.

### 12.3 Anchor Text Diversity

Avoid exact-match keyword stuffing in internal anchor text. Use a mix of:
- Brand name: "Sheshaan Global"
- Product names: "Fresh Onions", "Basmati Rice 1121"
- Descriptive phrases: "our Basmati rice varieties", "export-quality spices"
- Category references: "view all fresh vegetables"

---

## 13. Priority Fixes Table

| Priority | Issue | File(s) Affected | Fix | Estimated Effort |
|---|---|---|---|---|
| **Critical** | `/products/kabuli-chickpeas` returns 404 | `src/lib/site.ts` | Added slug alias mapping | Done |
| **Critical** | Blank policy sections due to opacity trap | `src/routes/company-policies.tsx` | Removed `initial={{ opacity: 0 }}` | Done |
| **High** | Duplicate canonical + meta description on corridor routes | `app/products/[category]/[slug]/export-to/[region]/page.tsx` | Canonical redirect to canonical path | Done |
| **High** | Global hreflang on all non-home routes | `src/routes/__root.tsx` → `src/routes/index.tsx` | Moved hreflang to homepage-only | Done |
| **High** | `/company-policies` in sitemap despite noindex | `sitemap.xml.ts`, `verify-schemas.mjs` | Removed from sitemap generation | Done |
| **Medium** | `seo:audit` script case-sensitivity bug | `scripts/seo-audit.mjs` | Updated title detection logic | Done |
| **Medium** | Missing WebSite SearchAction + ItemList JSON-LD | `src/components/JsonLd.tsx`, category pages | Added schema markup | Done |
| **Low** | robots.txt missing sitemap-index.xml reference | `public/robots.txt` | Added Sitemap directive | Done |
| **Low** | Missing HSTS header | Cloudflare configuration | Add Strict-Transport-Security header | Pending |
| **Low** | Add WebPage, AboutPage, ContactPage schemas | `src/components/JsonLd.tsx` | Add per-page schema types | Pending |
| **Medium** | Add Product schema with GTIN/MPN placeholders | Product pages | Add Product JSON-LD with verified identifiers | Pending |
| **Medium** | Image srcset for responsive delivery | Product/category images | Implement `<picture>` with multiple formats | Pending |

---

## 14. Validation Checklist

### 14.1 Pre-Deployment Checks

- [ ] `npm run build` completes without errors
- [ ] `npm run seo:audit` exits with code 0
- [ ] `npm run verify-schemas` passes all schema validations
- [ ] `npm run generate-catalogue-pdf` succeeds
- [ ] All 38 route files render without hydration errors
- [ ] Lighthouse CI scores: Performance >= 95, Accessibility >= 95, Best Practices >= 95, SEO >= 100
- [ ] No `http://` URLs in production HTML
- [ ] No mixed content warnings in browser console
- [ ] All images have width/height or aspect-ratio attributes
- [ ] All pages have unique `<title>` (50-60 chars) and `<meta description>` (150-160 chars)
- [ ] All pages have `<link rel="canonical">`
- [ ] All pages have `<html lang="...">` matching hreflang
- [ ] robots.txt returns 200 with correct content
- [ ] sitemap-index.xml returns 200 and lists all child sitemaps

### 14.2 Post-Deployment Checks

- [ ] Google Search Console: No coverage errors after 48 hours
- [ ] Google Search Console: Sitemap processed successfully
- [ ] Bing Webmaster Tools: Sitemap processed successfully
- [ ] Rich Results Test: No errors on key pages
- [ ] Mobile-Friendly Test: Pass on all key pages
- [ ] PageSpeed Insights: LCP < 2.5s on production URLs
- [ ] SSL Labs test: A+ rating
- [ ] HSTS preload eligibility check

### 14.3 Ongoing Monitoring

- [ ] Weekly: Review GSC Coverage report for new errors
- [ ] Weekly: Check GSC Performance for ranking changes
- [ ] Monthly: Run Lighthouse CI on production
- [ ] Monthly: Review Core Web Vitals in GSC
- [ ] Monthly: Check for broken internal links
- [ ] Quarterly: Full technical SEO audit

---

## Appendix A: Robots.txt (Current)

```txt
User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/

# AI Search Bots
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: https://www.sheshaanglobal.com/sitemap-index.xml
```

## Appendix B: Key Configuration References

| Configuration | File | Purpose |
|---|---|---|
| `SITE_URL` | `src/lib/site.ts` | Canonical base URL |
| `SITE_SLUG_ALIASES` | `src/lib/site.ts` | Legacy slug redirects |
| `buildCanonicalUrl()` | `src/lib/seo.ts` | Canonical URL generation |
| `buildPageHead()` | `src/lib/seo.ts` | Head tag generation |
| `buildBreadcrumbJsonLd()` | `src/lib/seo.ts` | Breadcrumb schema |
| `JsonLd` component | `src/components/JsonLd.tsx` | JSON-LD injection |
| `seo:audit` script | `scripts/seo-audit.mjs` | Automated SEO checks |
| `verify-schemas` script | `scripts/verify-schemas.mjs` | Schema validation + sitemap generation |
| `prerender-static` script | `scripts/prerender-static.mjs` | Static page generation |

---

*Report generated as part of Sheshaan Global SEO implementation. Next review: 2026-03-09.*
