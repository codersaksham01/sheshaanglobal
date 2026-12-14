# Performance Benchmark — Sheshaan Global

**Benchmark Date:** 2026-12-09  
**Site:** https://www.sheshaanglobal.com  
**Tech Stack:** TanStack Start v1.168, React 19, Vite 8, Nitro 3 beta, Cloudflare Pages, Tailwind CSS 4.2

---

## Table of Contents

1. [Core Web Vitals Targets](#1-core-web-vitals-targets)
2. [Lighthouse Score Targets](#2-lighthouse-score-targets)
3. [Current Optimization Status](#3-current-optimization-status)
4. [Image Optimization Inventory](#4-image-optimization-inventory)
5. [Font Loading Strategy](#5-font-loading-strategy)
6. [JavaScript Bundle Analysis](#6-javascript-bundle-analysis)
7. [CSS Optimization](#7-css-optimization)
8. [Caching Strategy](#8-caching-strategy)
9. [CDN Configuration](#9-cdn-configuration)
10. [Third-Party Script Impact](#10-third-party-script-impact)
11. [Performance Testing Protocol](#11-performance-testing-protocol)
12. [Optimization Roadmap](#12-optimization-roadmap)

---

## 1. Core Web Vitals Targets

### 1.1 Google "Good" Thresholds (75th percentile field data)

| Metric | Good | Needs Improvement | Poor | Sheshaan Target |
|---|---|---|---|---|
| **LCP (Largest Contentful Paint)** | <= 2.5s | 2.5s - 4.0s | > 4.0s | <= 2.5s |
| **INP (Interaction to Next Paint)** | <= 200ms | 200ms - 500ms | > 500ms | <= 200ms |
| **CLS (Cumulative Layout Shift)** | <= 0.1 | 0.1 - 0.25 | > 0.25 | <= 0.1 |

### 1.2 Target Performance Budget

| Asset Type | Budget | Rationale |
|---|---|---|
| **Total JavaScript** | < 300KB (gzipped) | TanStack Start + React + components |
| **Total CSS** | < 50KB (gzipped) | Tailwind CSS with purge |
| **Total images (initial viewport)** | < 200KB | WebP compressed, responsive |
| **Fonts** | < 100KB | Subsetted, preloaded |
| **Third-party scripts** | < 100KB | WhatsApp widget, analytics |

### 1.3 Field Data vs. Lab Data

| Data Type | Source | Use |
|---|---|---|
| **Lab data** | Lighthouse (CI, local) | Development feedback, regression detection |
| **Field data** | Chrome UX Report (CrUX) via PageSpeed Insights | Real user experience monitoring |
| **Synthetic monitoring** | WebPageTest from multiple locations | Global performance verification |

---

## 2. Lighthouse Score Targets

### 2.1 Target Scores

| Category | Target | Minimum Acceptable |
|---|---|---|
| **Performance** | 95+ | 90 |
| **Accessibility** | 95+ | 90 |
| **Best Practices** | 95+ | 90 |
| **SEO** | 100 | 100 |

### 2.2 Performance Sub-Metrics Targets

| Metric | Target |
|---|---|
| First Contentful Paint (FCP) | <= 1.5s |
| Speed Index | <= 2.5s |
| Time to Interactive (TTI) | <= 3.5s |
| Total Blocking Time (TBT) | <= 200ms |
| LCP | <= 2.5s |
| CLS | <= 0.1 |
| INP | <= 200ms |

---

## 3. Current Optimization Status

### 3.1 Implemented Optimizations

| Optimization | Status | Details |
|---|---|---|
| **WebP images** | Implemented | Hero and category photography in WebP format |
| **Image preloading** | Implemented | `<link rel="preload">` on homepage hero image |
| **Fetch priority** | Implemented | `fetchPriority="high"` on above-the-fold hero images |
| **Lazy loading** | Implemented | `loading="lazy"` + `decoding="async"` on below-fold images |
| **Aspect ratio reserves** | Implemented | Explicit `width`/`height` / `aspect-ratio` on product cards |
| **Server-side rendering** | Implemented | TanStack Start with Nitro SSR |
| **Tailwind CSS purging** | Implemented | Vite-based purge of unused classes |

### 3.2 Pending Optimizations

| Optimization | Status | Details |
|---|---|---|
| **Font loading strategy** | To verify | Need `font-display: swap`, preconnect to font CDN |
| **JavaScript code splitting** | To verify | Vite should handle this — need to verify in build output |
| **Tree shaking** | To verify | Ensure unused dependencies are excluded |
| **HTTP/2 push** | Not applicable | Cloudflare Pages doesn't support HTTP/2 push |
| **Service worker** | Not implemented | Not needed for a static site with CDN |
| **Resource hints** | To verify | `preconnect`, `dns-prefetch` for external resources |
| **Critical CSS** | To evaluate | Inline critical CSS or use loadCSS pattern |
| **Progressive image loading** | To evaluate | Blur-up or LQIP for product images |

### 3.3 Known Performance Risks

1. **Animation-related CLS:** Framer Motion animations on product cards and hero elements could contribute to layout shift if not handled carefully.
2. **WhatsApp widget:** The floating WhatsApp button and any related scripts add to third-party payload.
3. **PDF generation scripts:** `generate-catalogue-pdf.mjs` is not a runtime concern but should not be bundled.
4. **Route-based code splitting:** With 870+ URLs, code splitting per route is essential to avoid loading all components upfront.

---

## 4. Image Optimization Inventory

### 4.1 Image Asset Inventory

| Asset Type | Format | Current Size | Target Size | Status |
|---|---|---|---|---|
| Hero banners (desktop) | WebP | To measure | < 150KB each | Implemented |
| Hero banners (mobile) | WebP | To measure | < 80KB each | To verify responsive variants |
| Category hero images | WebP | To measure | < 100KB each | Implemented |
| Product card images | WebP | To measure | < 50KB each | Implemented |
| Certificate images | PNG/WebP | To measure | < 30KB each | Implemented |
| Logo (header) | SVG | < 5KB | < 5KB | Implemented |
| Favicon | SVG/ICO | < 5KB | < 5KB | Implemented |
| Trade corridor maps (if any) | SVG preferred | N/A | < 20KB | To verify |

### 4.2 Image Optimization Checklist

- [ ] All images use WebP with JPEG/PNG fallbacks
- [ ] All images have `width` and `height` attributes (or `aspect-ratio` CSS)
- [ ] Above-fold images use `fetchPriority="high"`
- [ ] Below-fold images use `loading="lazy"` and `decoding="async"`
- [ ] Hero images have `<link rel="preload">` in document `<head>`
- [ ] Product card images are compressed to target sizes
- [ ] No images are loaded from external domains (all self-hosted)
- [ ] SVG images are optimized (no unnecessary metadata)
- [ ] `srcset` and `sizes` attributes used for responsive images
- [ ] No `img` tags without `alt` attributes

### 4.3 Image CDN Considerations

Cloudflare Pages serves images from the same CDN as the site. For additional optimization:

- Consider Cloudflare Image Resizing for on-the-fly format conversion and resizing
- Enable Polish (Cloudflare's image optimization) in Cloudflare dashboard
- Set appropriate cache headers for images (`Cache-Control: public, max-age=31536000, immutable`)

---

## 5. Font Loading Strategy

### 5.1 Current Font Setup

**To verify:**
- What fonts are loaded? (Google Fonts? Self-hosted? System fonts?)
- Are they loaded with `font-display: swap`?
- Is there a `preconnect` for the font CDN?
- Are fonts subsetted (only used characters)?

### 5.2 Font Loading Best Practices

**Recommended approach:**
```html
<!-- Preconnect to font CDN -->
<link rel="preconnect" href="https://fonts.googleapis.com" crossorigin>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<!-- Self-hosted fonts with font-display: swap -->
<style>
  @font-face {
    font-family: 'CustomFont';
    src: url('/fonts/custom-font.woff2') format('woff2');
    font-display: swap;
    font-weight: 400;
  }
</style>
```

### 5.3 Font Performance Targets

| Metric | Target |
|---|---|
| FOIT (Flash of Invisible Text) | None — use `font-display: swap` |
| FOUT (Flash of Unstyled Text) | Acceptable with `font-display: swap` |
| Font file size | < 100KB total (all weights) |
| Font loading time | < 500ms on 3G |

---

## 6. JavaScript Bundle Analysis

### 6.1 Expected Bundle Composition

| Bundle | Contents | Estimated Size |
|---|---|---|
| **Vendor chunk** | React, TanStack Start, Nitro runtime | ~100KB gzipped |
| **UI components** | Tailwind, Framer Motion, UI library | ~80KB gzipped |
| **Product data** | `master-catalog-data.ts` (49 commodities) | ~30KB gzipped |
| **Category content** | `category-content.ts` | ~20KB gzipped |
| **SEO utilities** | `seo.ts`, JsonLd component | ~10KB gzipped |
| **Site config** | `site.ts`, `company.ts` | ~5KB gzipped |
| **Route-specific** | Per-route component chunks | ~30-50KB per route |
| **Total (initial load)** | | ~250-300KB gzipped |

### 6.2 Bundle Analysis Steps

1. Run `npm run build` and check the `dist/` output
2. Use `rollup-plugin-visualizer` or `vite-plugin-visualizer` to generate bundle treemap
3. Identify any unexpectedly large dependencies
4. Verify code splitting is working (each route should have its own chunk)

### 6.3 Optimization Tactics

| Tactic | Implementation | Impact |
|---|---|---|
| **Dynamic imports** | Use `React.lazy()` for below-fold components | Reduces initial bundle |
| **Tree shaking** | Vite handles this — verify no dead code | Reduces bundle size |
| **Dependency audit** | Check for large unused dependencies | Reduces bundle size |
| **JSON data as separate chunks** | Product data loaded dynamically | Reduces initial bundle |
| **React strict mode** | Development only — ensure disabled in production | N/A |

---

## 7. CSS Optimization

### 7.1 Current Strategy

Tailwind CSS 4.2 with Vite-based purging should produce lean CSS output.

### 7.2 CSS Performance Checklist

- [ ] Unused Tailwind classes are purged in production build
- [ ] CSS file size is under 50KB (gzipped)
- [ ] No `@import` chains (inline or single file)
- [ ] Critical CSS is inlined or loaded early
- [ ] Non-critical CSS is loaded asynchronously (if applicable)
- [ ] CSS is minified in production
- [ ] No duplicate CSS rules
- [ ] Vendor prefixes handled by PostCSS/Autoprefixer

### 7.3 CSS-Specific Optimizations

| Optimization | Status | Notes |
|---|---|---|
| Tailwind purge | Implemented | Vite-based in Tailwind CSS 4.x |
| Minification | Implemented | Vite handles CSS minification |
| Unused removal | Implemented | PurgeCSS via Vite plugin |
| Critical CSS inlining | To evaluate | May help LCP on slow connections |
| CSS containment | To evaluate | `contain: layout` on product cards |

---

## 8. Caching Strategy

### 8.1 Cloudflare Pages Caching

**Static assets (images, CSS, JS, fonts):**
```
Cache-Control: public, max-age=31536000, immutable
```

**HTML pages:**
```
Cache-Control: public, max-age=3600, must-revalidate
```

**Sitemaps and robots.txt:**
```
Cache-Control: public, max-age=86400
```

### 8.2 Cache Invalidation

| Event | Action |
|---|---|
| New deployment | Cloudflare Pages automatically purges cache |
| Content update | Cloudflare Pages purges affected paths |
| Schema update | Purge affected product/category pages |

### 8.3 Browser Cache Headers

Verify these headers are set for static assets:
- `Cache-Control: public, max-age=31536000, immutable`
- `ETag` or `Last-Modified` for conditional requests
- `Content-Encoding: br` (Brotli) or `gzip`

---

## 9. CDN Configuration

### 9.1 Cloudflare Pages Configuration

| Setting | Recommended Value | Current Status |
|---|---|---|
| **SSL/TLS** | Full (Strict) | To verify |
| **Minimum TLS Version** | TLS 1.3 | To verify |
| **HSTS** | Enabled (max-age=31536000) | To enable |
| **Auto Minify** | JS, CSS, HTML | To enable |
| **Brotli** | Enabled | To enable |
| **Argo Smart Routing** | To evaluate | Optional, costs extra |
| **Image Optimization (Polish)** | Lossless or Lossy | To enable |
| **Mirage** | Not needed (WebP already used) | N/A |
| **Rocket Loader** | Do NOT enable (breaks SSR) | Avoid |

### 9.2 Geographic Performance

Test from these locations using WebPageTest:
- India (Mumbai, Chennai)
- UAE (Dubai)
- UK (London)
- Netherlands (Amsterdam)
- USA (New York, Los Angeles)

---

## 10. Third-Party Script Impact

### 10.1 Current Third-Party Dependencies

| Script | Purpose | Estimated Size | Render Blocking? |
|---|---|---|---|
| **WhatsApp widget** | Floating WhatsApp button | ~20KB JS | No (deferred) |
| **Google Analytics (GA4)** | Analytics tracking | ~50KB JS | No (deferred) |
| **Google Tag Manager** | Tag management | ~40KB JS | No (deferred) |
| **Font Awesome / icons** | Icon fonts | ~50KB | Yes (if in <head>) |
| **Any chat widgets** | Customer chat | Varies | No (deferred) |

### 10.2 Third-Party Script Optimization

| Recommendation | Impact | Effort |
|---|---|---|
| Defer all non-critical scripts | Reduces TTI | Low |
- Use `async` or `defer` attributes for analytics
- Load chat widget on user interaction |
| Self-host Google Fonts | Reduces third-party requests | Medium |
- Use `font-face` with self-hosted WOFF2 |
| Remove unused third-party scripts | Reduces payload | Low |
- Audit what scripts actually load and fire |
| Lazy-load non-critical widgets | Reduces initial bundle | Low |
- Load WhatsApp button after page load |

---

## 11. Performance Testing Protocol

### 11.1 Automated CI Testing

```bash
# Lighthouse CI (add to package.json scripts)
lighthouse https://www.sheshaanglobal.com \
  --chrome-flags="--headless" \
  --output=json \
  --output-path=./lighthouse-report.json \
  --thresholds=performance=95,accessibility=95,best-practices=95,seo=100
```

### 11.2 Testing Schedule

| Test | Tool | Frequency | Environment |
|---|---|---|---|
| Lighthouse CI | `lighthouse-ci` | Every commit (CI) | Local build |
| PageSpeed Insights | https://pagespeed.web.dev | Weekly | Production |
| WebPageTest | https://www.webpagetest.org | Monthly | Production |
| CrUX Report | Google Search Console | Monthly | Production |
| Bundle analysis | `rollup-plugin-visualizer` | Every build | CI |

### 11.3 Performance Regression Detection

- Set Lighthouse budget thresholds in CI
- Fail CI if any metric drops below target
- Track bundle size changes in PR comments
- Alert on performance regressions

### 11.4 Manual Testing Checklist

- [ ] Test on 3G connection (Chrome DevTools throttling)
- [ ] Test on low-end mobile device (if available)
- [ ] Test on slow CPU (Chrome DevTools throttling)
- [ ] Verify LCP element loads within 2.5s
- [ ] Verify no layout shift on scroll
- [ ] Verify all interactive elements respond within 200ms
- [ ] Test image loading states (blur-up, skeleton)

---

## 12. Optimization Roadmap

### 12.1 Immediate (Week 1-2)

| Action | Expected Impact |
|---|---|
| Audit and verify current image optimization (WebP, sizes, alt text) | LCP, CLS |
| Enable Cloudflare Polish and Brotli compression | Overall load time |
| Add `font-display: swap` to font loading | FOIT elimination |
| Add preconnect hints for external resources | FCP improvement |
| Verify code splitting in production build | TTI improvement |
| Run Lighthouse CI and establish baseline | Measurement |

### 12.2 Short-term (Month 1)

| Action | Expected Impact |
|---|---|
| Implement responsive image srcset for all product images | LCP, data savings |
| Defer all non-critical third-party scripts | TTI, TBT |
- Load WhatsApp widget on hover/intent rather than immediately |
| Optimize Tailwind CSS output (verify purge, minimize) | CSS payload reduction |
| Add resource hints (preconnect, dns-prefetch) | FCP improvement |
| Inline critical CSS for above-fold content | FCP improvement |

### 12.3 Medium-term (Month 2-3)

| Action | Expected Impact |
|---|---|
| Implement blur-up / LQIP for product card images | Perceived performance |
| Optimize JSON data chunks (dynamic import product catalog) | Initial bundle reduction |
- Load product data on demand when user navigates to products |
| Lazy load below-fold sections with Intersection Observer | Initial payload reduction |
| Optimize Framer Motion animation performance | INP, CLS |
- Use `will-change` sparingly, avoid animating layout properties |
| Implement skeleton loading states | Perceived performance |

### 12.4 Ongoing

| Action | Frequency |
|---|---|
| Lighthouse CI on every commit | Continuous |
| PageSpeed Insights monitoring | Weekly |
- Set up automated PageSpeed Insights monitoring |
| Bundle size tracking in PR comments | Per PR |
| Quarterly full performance audit | Quarterly |
- Run WebPageTest from multiple locations |
- Review CrUX data in GSC |
- Audit third-party script additions |
- Review new image assets for optimization |

---

## Appendix A: Performance Budget Enforcement

```javascript
// lighthouse-ci.config.js
module.exports = {
  ci: {
    collect: {
      url: ['https://www.sheshaanglobal.com'],
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        'first-contentful-paint': ['error', { maxNumericValue: 1500 }],
        'largest-contentful-paint': ['error', { maxNumericValue: 2500 }],
        'total-blocking-time': ['error', { maxNumericValue: 200 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
        'interactive': ['error', { maxNumericValue: 3500 }],
        'performance': ['error', { minScore: 0.95 }],
        'accessibility': ['error', { minScore: 0.95 }],
        'best-practices': ['error', { minScore: 0.95 }],
        'seo': ['error', { minScore: 1.0 }],
      },
    },
  },
};
```

---

## Appendix B: WebPageTest Configuration

```
Test URL: https://www.sheshaanglobal.com
Test Locations:
  - Mumbai, India (Chrome, Cable 5/1 Mbps)
  - Dubai, UAE (Chrome, Cable 5/1 Mbps)
  - London, UK (Chrome, Cable 10/5 Mbps)
  - New York, USA (Chrome, Cable 10/5 Mbps)
  - Singapore (Chrome, Cable 10/5 Mbps)

Connection Profile: Cable (5/1 Mbps)
Number of Tests: 5 (median result)
First and Repeat View: Both
```

---

*Performance benchmark for Sheshaan Global. Update after production deployment with real field data.*
