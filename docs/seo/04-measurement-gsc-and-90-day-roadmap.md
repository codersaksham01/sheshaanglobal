# Organic Conversion Tracking, Search Console & 90-Day Roadmap

---

## 1. GA4 Conversion Event Taxonomy (`src/lib/analytics.ts`)

All events are dispatched via `trackTradeEvent` (`window.gtag` when configured) **without transmitting PII** (no buyer names, emails, or phone numbers are sent to analytics):

| Event Name | Trigger | Conversion Tier |
|---|---|---|
| `submit_rfq_success` | Form validated and WhatsApp RFQ prepared/opened | **Primary Conversion** |
| `begin_rfq` | Buyer clicks `Request Quote` or focuses an inquiry form | Micro-conversion |
| `add_to_inquiry` | Buyer adds a commodity to the Multi-Product Procurement List | Micro-conversion |
| `click_whatsapp` | Buyer clicks the floating WhatsApp button or any WhatsApp CTA | Secondary Conversion |
| `click_business_email` | Buyer clicks `mailto:info@sheshaanglobal.com` | Secondary Conversion |
| `download_catalogue` | Buyer downloads `/catalogue.pdf` | Secondary Conversion |
| `download_company_profile` | Buyer downloads `/company-profile.pdf` | Secondary Conversion |
| `download_specification` | Buyer downloads a product brochure/spec sheet | Secondary Conversion |
| `view_certificate` | Buyer inspects GST/IEC/CDB in Certificate Inspector | Trust Engagement |
| `view_product` / `view_product_category` | Buyer navigates to product/category views | Discovery |
| `search_products` | Buyer filters/searches the catalogue | Discovery |

---

## 2. Google Search Console & Bing Webmaster Setup Checklist

> **Current Status:** Search Console API / property access is not connected in this development environment. Perform the following steps once in production:

1. Verify `https://www.sheshaanglobal.com` in **Google Search Console** via DNS TXT record (recommended) or HTML tag.
2. Submit both sitemaps:
   - `https://www.sheshaanglobal.com/sitemap.xml`
   - `https://www.sheshaanglobal.com/sitemap-index.xml`
3. Verify **Bing Webmaster Tools** (note: `public/BingSiteAuth.xml` is already present in the repository).
4. Monitor **Index Coverage** monthly for excluded/404/canonicalized URLs and **Queries (Positions 4–20)** for CTR optimization.

---

## 3. Core Web Vitals & Performance Status
- **Targets (75th percentile field data):** `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`.
- **Implemented Optimizations:**
  - WebP hero and category photography (`public/images/sheshaan/`), hero `<link rel="preload">` on `/`, `fetchPriority="high"` on above-the-fold hero images, and `loading="lazy"` + `decoding="async"` on below-the-fold images.
  - Explicit `width` and `height` / `aspect-ratio` attributes on product cards and category heroes to prevent layout shift.
- **Measurement Limitation:** Live Lighthouse / CrUX field metrics were not collected in this local sandbox; run PageSpeed Insights against the production deployment to benchmark real-user LCP, INP, and CLS.

---

## 4. 90-Day SEO Growth Roadmap (Proposed Sequence)

- **Days 1–15 (Foundation & Indexation — Technical Work Completed):**
  - Fix `hreflang` scoping, `noindex` sitemap exclusions, duplicate corridor canonicals, `/products/kabuli-chickpeas` alias, and `seo:audit` automation.
  - Connect Google Search Console & GA4 in production and submit sitemaps.
- **Days 16–30 (Commercial Page Optimization):**
  - Upload genuine APEDA & FSSAI certificate scans and public registration numbers once approved.
  - Capture genuine product photography for `MASTER_COMMODITIES` items currently using category fallback images.
- **Days 31–60 (Topical Authority & Market Pages):**
  - Publish fact-checked buyer guides for the Rice, Chickpeas, Cashews, and Spices clusters.
  - Execute approved white-hat directory submissions (APEDA, FIEO, CDB, trade exhibitions).
- **Days 61–90 (Search Performance Iteration):**
  - Review GSC impressions vs. clicks for positions 4–20 and refine titles/meta descriptions and internal links based on actual query demand.
