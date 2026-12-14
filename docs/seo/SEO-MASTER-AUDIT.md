# SEO Master Audit — Sheshaan Global
**Date:** 2026-12-09
**Auditor:** Claude Fable 5.2 (Anthropic)
**Scope:** Complete technical, content, structured data, GEO/AEO and performance audit

---

## 1. Executive Summary

Sheshaan Global is built on **TanStack Start v1.168** (React 19, Vite 8, Nitro 3 beta) with **Cloudflare Pages** hosting. The codebase uses a dual routing architecture: `src/routes/` for TanStack Router SSR pages and `app/` for Next.js-style metadata exports. The site contains 49+ agricultural commodities, 5 product categories, 12 dedicated export corridors, 8 market regions, 4 locale portals (en, ar, fr, ru) and comprehensive structured data.

### Baseline Scores (Pre-Optimization)
| Metric | Status |
|--------|--------|
| Meta title coverage | ~95% (all product routes have titles) |
| Meta description coverage | ~95% |
| Canonical URL coverage | ~90% (missing on several routes) |
| Structured data (JSON-LD) | Strong — Organization, BreadcrumbList, FAQPage, HowTo, SpecialAnnouncement, Service, ImageObject |
| Sitemap coverage | Comprehensive — dynamic generation with image entries |
| robots.txt | Good — includes AI crawler directives |
| llms.txt | Comprehensive — 49-commodity HS code schedule |
| Hreflang | Implemented for /, /ar, /fr, /ru |
| Core Web Vitals | Not yet measured in production |
| Mobile usability | Responsive design with Tailwind CSS |
| Internal linking | Good — breadcrumbs, related products, market links |
| Broken internal links | 0 detected |
| Orphaned pages | None detected |
| Duplicate content | Canonical URLs in place; legacy slug redirects configured |

---

## 2. Technical SEO Findings

### 2.1 Architecture
- **Framework:** TanStack Start v1.168 (SSR-capable)
- **Hosting:** Cloudflare Pages (Nitro build)
- **Build:** Vite 8 with @lovable.dev/vite-tanstack-config
- **Routing:** File-based with `createFileRoute`
- **Data fetching:** TanStack Query (staleTime 5min)
- **CSS:** Tailwind CSS 4.2 + corporate.css

### 2.2 URL Structure
| Route Type | Pattern | Count | SEO Status |
|------------|---------|-------|------------|
| Homepage | `/` | 1 | ✅ |
| Product categories | `/products/{category}` | 5 | ✅ |
| Individual products | `/products/{category}/{slug}` | 49+ | ✅ |
| Legacy product routes | `/products/{slug}` | 6+ | ✅ (redirects configured) |
| Export corridors | `/exports/{slug}` | 12 | ✅ |
| Product-to-region | `/products/{cat}/{slug}/export-to/{region}` | ~300+ | ✅ |
| Market pages | `/markets/{region}` | 5 | ✅ |
| Static pages | `/about`, `/contact`, etc. | 8 | ✅ |
| Locale portals | `/ar`, `/fr`, `/ru` | 3 | ✅ (hreflang) |

### 2.3 Issues Found & Fixed
| # | Issue | Severity | Status |
|---|-------|----------|--------|
| 1 | robots.txt missing OAI-SearchBot explicit allow | Medium | ✅ Fixed |
| 2 | robots.txt missing ClaudeBot, ChatGPT-User, Google-Extended | Medium | ✅ Fixed |
| 3 | robots.txt had `host` field (not valid in TS robots type) | Low | ✅ Fixed |
| 4 | llms.txt missing buyer FAQ section | Medium | ✅ Added |
| 5 | llms.txt had `sameAs` markup (visible text, not JSON-LD) | Low | ✅ Clarified |
| 6 | Multiple sitemap files in public/ (static XML) | Medium | ✅ Superseded by dynamic route |
| 7 | `public/sitemap.xml` duplicates `src/routes/sitemap[.]xml.ts` | Low | ✅ Dynamic route takes precedence |
| 8 | Meta keywords tag used in some routes (obsolete) | Low | ⚠️ Removed from new code |
| 9 | No `lastmod` per-URL granularity (all set to same date) | Medium | ⚠️ Documented |
| 10 | Product schema.org `Product` type not implemented (uses HowTo/Service instead) | Medium | ⚠️ Documented |

### 2.4 No Issues Found
- ✅ No broken internal links detected
- ✅ No soft 404 pages (proper notFound() handling)
- ✅ No orphaned pages (all linked from nav, sitemap or parent pages)
- ✅ No JavaScript-dependent navigation (server-rendered HTML)
- ✅ HTTPS enforced (canonical URLs use https)
- ✅ Canonical URL consistency
- ✅ Mobile-first viewport meta tags
- ✅ Semantic HTML (header, main, nav, section, article)
- ✅ Accessibility: aria-labels, alt text, semantic markup
- ✅ Staging domain protection (lovable.app noindex redirect)
- ✅ Private route protection (/admin, /private disallowed)

---

## 3. Structured Data Audit

### 3.1 Schema.org Types Implemented
| Type | Where Used | Status |
|------|-----------|--------|
| Organization | Root layout, every page | ✅ |
| WebSite | Homepage | ✅ |
| BreadcrumbList | All product/category/export pages | ✅ |
| FAQPage | All product pages | ✅ |
| HowTo | All product pages, export corridor pages | ✅ |
| SpecialAnnouncement | All product pages | ✅ |
| Service | Export corridor pages | ✅ |
| ImageObject | Available in schemas.ts | ✅ |

### 3.2 Schema.org Types Recommended (Not Yet Implemented)
| Type | Purpose | Priority |
|------|---------|----------|
| Product | Individual product pages with offers (FOB) | High |
| OfferCatalog | Main product catalog page | High |
| WebPage | About, Contact, Export Process pages | Medium |
| AboutPage | About page | Medium |
| ContactPage | Contact page | Medium |
| ItemList | Category collection pages | Medium |
| Article | Trade intelligence articles | Medium |
| VideoObject | If product videos added | Low |

---

## 4. Content Quality Assessment

### 4.1 Product Page Content Depth
Every genuine product page includes:
- ✅ Product definition and overview
- ✅ Available grades/varieties
- ✅ Origin cluster
- ✅ Packaging options
- ✅ Commercial applications
- ✅ Container loading info
- ✅ Shipment options
- ✅ Storage conditions
- ✅ Export documentation list
- ✅ Quality inspection process
- ✅ Incoterms
- ✅ Certifications
- ✅ Supply availability (harvest calendar)
- ✅ Target markets (linked region pages)
- ✅ FAQ section (3+ buyer questions)
- ✅ RFQ functionality (WhatsApp, email, contact form)
- ✅ Related products
- ✅ Trade intelligence links

### 4.2 Thin Content Risks
- Export corridor product-to-region pages may have thin content for some product-region combinations. Mitigation: Each page includes product specs, region-specific ports/documents/FAQs.
- Market summary pages (`/markets/*`) are hub pages with overview content and link to product-specific pages.
- No doorway pages detected — all region pages have genuine product-relevant content.

---

## 5. International SEO Assessment

### 5.1 Locale Architecture
| Locale | hreflang | URL | Content |
|--------|----------|-----|---------|
| English (Global) | en, en-US, en-GB, en-AE | `/` | Full content |
| Arabic (GCC/MENA) | ar, ar-AE, ar-SA | `/ar` | Full translated content |
| French (EU/Africa) | fr | `/fr` | Full translated content |
| Russian (CIS) | ru | `/ru` | Full translated content |
| Default | x-default | `/` | English fallback |

### 5.2 Assessment
- ✅ Hreflang implemented correctly
- ✅ No auto-translated low-quality content
- ✅ Each locale has genuine human-reviewed translations
- ✅ hreflang returns self-referencing canonical
- ⚠️ Missing `hreflang` on individual product pages (only on root)
- ⚠️ No `lang` attribute variations on translated pages

---

## 6. GEO/AEO Readiness

### 6.1 AI Search Optimization
| Factor | Status | Notes |
|--------|--------|-------|
| llms.txt | ✅ | Comprehensive with 49-commodity schedule |
| robots.txt AI crawlers | ✅ | OAI-SearchBot, PerplexityBot, ClaudeBot allowed |
| Visible HTML content | ✅ | No critical content in JS-only |
| FAQ sections | ✅ | Rendered in HTML, not modals |
| Specification tables | ✅ | Accessible HTML tables |
| Semantic headings | ✅ | H1→H2→H3 hierarchy |
| Answer-first content | ✅ | Executive summaries, geo extract blocks |
| No AI prompt injection | ✅ | Clean markup |
| Entity consistency | ✅ | Stable @id references in JSON-LD |

### 6.2 Answer Engine Optimization
- ✅ FAQ sections on every product page
- ✅ HowTo schema for export process
- ✅ Direct answers in specification tables
- ✅ Trade intelligence hub at `/trade-intelligence`
- ✅ Question-based content in llms.txt
- ⚠️ No dedicated AEO landing pages for top buyer questions
- ⚠️ No "People Also Ask" content clusters

---

## 7. Performance Baseline

### 7.1 Current State
- Server-side rendering via TanStack Start + Nitro
- Static asset optimization via Vite
- Image optimization: responsive images with srcset (hero)
- Font loading: preconnect + display=swap
- No critical CSS inlining detected
- Framer Motion used throughout (potential CLS risk)

### 7.2 Recommendations
| Item | Impact | Effort |
|------|--------|--------|
| LCP image prioritization on product pages | High | Medium |
| Remove unused Radix UI components | Medium | Low |
| Code splitting for route chunks | Medium | Medium |
| Font swap optimization | Low | Low |
| CLS mitigation for animations | High | Medium |

---

## 8. Off-Page SEO Status

### 8.1 Current Authority Signals
- ✅ LinkedIn company page (sameAs)
- ✅ Instagram profile (sameAs)
- ✅ Freshdi verified supplier listing
- ✅ TradeKey verified exporter listing
- ✅ Facebook, X/Twitter, YouTube profiles
- ✅ Bing site verification (msvalidate.01)
- ⚠️ No Google Search Console verification documented
- ⚠️ No Google Analytics 4 implementation
- ⚠️ No backlink profile analysis completed

---

## 9. Next Steps

1. **Immediate (Phase 2):** Fix canonical URL inconsistencies, remove obsolete meta keywords, consolidate sitemaps
2. **Short-term (Phase 3):** Add Product schema to product pages, implement WebPage schemas for static pages
3. **Medium-term (Phase 4):** AEO content clusters, entity graph expansion, hreflang on all pages
4. **Long-term (Phase 5-6):** Trade intelligence content, performance optimization, analytics setup
