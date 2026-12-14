# Content Roadmap: 90 Days — Sheshaan Global

**Start Date:** Week 1, Day 1  
**End Date:** Week 12, Day 90  
**Objective:** Establish Sheshaan Global as the authoritative information resource for Indian agricultural exports, drive organic rankings for commercial keywords, and build the content foundation for long-term SEO growth.

---

## Table of Contents

1. [Month 1: Technical Foundation (Days 1-30)](#1-month-1-technical-foundation-days-1-30)
2. [Month 2: Product Page Enhancements (Days 31-60)](#2-month-2-product-page-enhancements-days-31-60)
3. [Month 3: Trade Intelligence & Market Pages (Days 61-90)](#3-month-3-trade-intelligence--market-pages-days-61-90)
4. [Content Production Schedule](#4-content-production-schedule)
5. [Internal Linking Plan](#5-internal-linking-plan)
6. [Success Metrics](#6-success-metrics)

---

## Month 1: Technical Foundation (Days 1-30)

### Goals
- Complete all missing structured data schemas
- Fix all technical SEO issues
- Establish automated validation in CI/CD
- Create foundational informational content

### Week 1 (Days 1-7): Schema Foundation

**Objective:** Deploy all missing schema types.

| Day | Task | Deliverable | File(s) |
|---|---|---|---|
| 1 | Deploy Product schema to top 10 product pages | JSON-LD with verified attributes | `src/components/JsonLd.tsx` |
| 2 | Deploy Product schema to remaining 39 product pages | JSON-LD with verified attributes | `src/components/JsonLd.tsx` |
| 3 | Add AboutPage schema to `/about` | AboutPage JSON-LD | `src/components/JsonLd.tsx` |
| 4 | Add ContactPage schema to `/contact` | ContactPage JSON-LD | `src/components/JsonLd.tsx` |
| 5 | Add Person (CEO) schema to About page | CEO entity JSON-LD | `src/components/JsonLd.tsx` |
| 6 | Add WebPage schema to all 8 category pages | WebPage JSON-LD | `src/components/JsonLd.tsx` |
| 7 | Validate all schemas via Rich Results Test | Validation report | — |

**Acceptance criteria:**
- `npm run verify-schemas` exits with code 0
- All 49 product pages have valid Product schema
- Rich Results Test passes on all key pages

### Week 2 (Days 8-14): Canonical & URL Infrastructure

**Objective:** Ensure clean URL architecture.

| Day | Task | Deliverable |
|---|---|---|
| 8 | Audit all canonical URLs across 870+ pages | Canonical audit report |
| 9 | Fix any canonical inconsistencies | Corrected canonical tags |
| 10 | Verify hreflang reciprocity (en, ar, fr, ru) | Hreflang validation |
| 11 | Verify noindex pages are excluded from sitemaps | Sitemap audit |
| 12 | Verify redirect chains (no chains >2 hops) | Redirect audit |
| 13 | Run full `npm run seo:audit` | Zero errors |
| 14 | Deploy Cloudflare HSTS header | Security header |

### Week 3 (Days 15-21): Informational Content — Part 1

**Objective:** Create foundational buyer guide content.

| Day | Task | Deliverable | Target Page |
|---|---|---|---|
| 15 | Research and outline: "How to Verify an Indian Agricultural Supplier" | Outline | `/trade-compliance` |
| 16 | Write and deploy: "How to Verify an Indian Agricultural Supplier" | Published article | `/trade-compliance` |
| 17 | Research and outline: "Incoterms for Agricultural Exports: FOB, CIF, CFR" | Outline | `/export-process` |
| 18 | Write and deploy: "Incoterms for Agricultural Exports" | Published article | `/export-process` |
| 19 | Research and outline: "Indian Agricultural Export Documentation Requirements" | Outline | `/trade-compliance` |
| 20 | Write and deploy: "Documentation Requirements" | Published article | `/trade-compliance` |
| 21 | Add FAQ schema to all new content | Validated FAQ blocks | New pages |

### Week 4 (Days 22-30): Informational Content — Part 2

| Day | Task | Deliverable | Target Page |
|---|---|---|---|
| 22 | Research and outline: "How to Choose Between FOB and CIF" | Outline | `/export-process` |
| 23 | Write and deploy: "FOB vs CIF Guide" | Published article | `/export-process` |
| 24 | Research and outline: "Phytosanitary Certificate: What Importers Need to Know" | Outline | `/trade-compliance` |
| 25 | Write and deploy: "Phytosanitary Certificate Guide" | Published article | `/trade-compliance` |
| 26 | Add HowTo schema to export process page | Enhanced HowTo markup | `/export-process` |
| 27 | Internal linking: link all new articles to relevant product pages | Cross-links | All pages |
| 28 | Full content + technical review | Review report | — |
| 29 | Lighthouse CI verification | Performance report | Production |
| 30 | Month 1 retrospective | Retro document | — |

**Month 1 Deliverables:**
- 6 new informational content pieces published
- Product, AboutPage, ContactPage, WebPage schemas deployed
- Full technical SEO audit passed
- HSTS header enabled
- All automated tests passing

---

## Month 2: Product Page Enhancements (Days 31-60)

### Goals
- Deploy Product schema on all product pages
- Create product-specific Q&A content
- Build commodity knowledge base articles
- Enhance product page content depth

### Week 5 (Days 31-37): Product Schema Deployment

| Day | Task | Deliverable |
|---|---|---|
| 31 | Deploy Product schema to Rice category pages (3 products) | Validated Product JSON-LD |
| 32 | Deploy Product schema to Spices category pages (5 products) | Validated Product JSON-LD |
| 33 | Deploy Product schema to Pulses category pages (4 products) | Validated Product JSON-LD |
| 34 | Deploy Product schema to Vegetables category pages (2 products) | Validated Product JSON-LD |
| 35 | Deploy Product schema to Fruits & Nuts category pages (2 products) | Validated Product JSON-LD |
| 36 | Validate all 49 Product schemas via Rich Results Test | Validation report |
| 37 | Monitor GSC Rich Results for Product impressions | GSC report |

### Week 6 (Days 38-44): Buyer Guide — Rice Cluster

| Day | Task | Deliverable | Target |
|---|---|---|---|
| 38 | Research and outline: "Basmati Rice Grades: 1121 vs 1509 vs Pusa" | Outline | Trade intelligence |
| 39 | Write first draft | Draft article | — |
| 40 | Add product-specific Q&A (5+ Q&A pairs) | FAQ blocks | Basmati rice product page |
| 41 | Add FAQ schema to product page | Validated FAQ | `/products/grains-pulses/indian-basmati-rice` |
| 42 | Finalize and publish: "Basmati Rice Grades" guide | Published | `/trade-intelligence` |
| 43 | Internal linking: link guide to basmati product pages | Cross-links | 3 rice product pages |
| 44 | Review and optimize | Review complete | — |

### Week 7 (Days 45-51): Buyer Guide — Spices & Cashew Clusters

| Day | Task | Deliverable | Target |
|---|---|---|---|
| 45 | Research and outline: "Black Pepper Grading: 550 GL and 600 GL" | Outline | Trade intelligence |
| 46 | Write and publish: Black Pepper Grading guide | Published | `/trade-intelligence` |
| 47 | Add FAQ schema to pepper product page | Validated FAQ | Pepper product page |
| 48 | Research and outline: "Cashew Kernel Grades: W180, W240, W320" | Outline | Trade intelligence |
| 49 | Write and publish: Cashew Grades guide | Published | `/trade-intelligence` |
| 50 | Add FAQ schema to cashew product page | Validated FAQ | Cashew product page |
| 51 | Cross-linking: spice and cashew guides to product pages | Cross-links | 4 product pages |

### Week 8 (Days 52-60): Container Loading & Onion Guides

| Day | Task | Deliverable | Target |
|---|---|---|---|
| 52 | Research and outline: "Container Loading Guide: How Much Rice Fits in a 20ft Container?" | Outline | Trade intelligence |
| 53 | Write and publish: Container Loading Guide | Published | `/trade-intelligence` |
| 54 | Research and outline: "Indian Onion Export Season: Harvest Calendar and Pricing" | Outline | Trade intelligence |
| 55 | Write and publish: Onion Export Season guide | Published | `/trade-intelligence` |
| 56 | Add FAQ schemas to onion and chilli product pages | Validated FAQ | 2 product pages |
| 57 | Cross-linking: container guide to all grain product pages | Cross-links | 5 product pages |
| 58 | Cross-linking: onion guide to onion product + corridor pages | Cross-links | 3 pages |
| 59 | Month 2 review: content performance in GSC | Report | — |
| 60 | Month 2 retrospective | Retro document | — |

**Month 2 Deliverables:**
- Product schema on all 49 product pages
- 4 buyer guides published
- 7 product pages enhanced with FAQ schema
- Cross-linking network established

---

## Month 3: Trade Intelligence & Market Pages (Days 61-90)

### Goals
- Publish remaining trade intelligence articles
- Create market-specific landing pages
- Establish Arabic content for GCC markets
- Launch original research content

### Week 9 (Days 61-67): Trade Intelligence — Pulses & Logistics

| Day | Task | Deliverable | Target |
|---|---|---|---|
| 61 | Research and outline: "Kabuli Chickpeas: Size Grades and Export Standards" | Outline | Trade intelligence |
| 62 | Write and publish: Chickpeas Grading guide | Published | `/trade-intelligence` |
| 63 | Research and outline: "Container Loading Calculator: Pulses and Grains" | Outline | Trade intelligence |
| 64 | Write and publish: Pulses Container Loading guide | Published | `/trade-intelligence` |
| 65 | Add FAQ schemas to pulse product pages | Validated FAQ | 3 product pages |
| 66 | Cross-linking: guides to pulse product + corridor pages | Cross-links | 5 pages |
| 67 | Review and optimize all Month 3 content so far | Review | — |

### Week 10 (Days 68-74): Market Intelligence & Top Markets Report

| Day | Task | Deliverable | Target |
|---|---|---|---|
| 68 | Research and outline: "Top Import Markets for Indian Agricultural Products 2026" | Outline | Trade intelligence |
| 69 | Write first draft | Draft article | — |
| 70 | Finalize with market data | Published | `/trade-intelligence` |
| 71 | Create UAE market hub page | Published | `/markets/export-to-uae` |
| 72 | Create Saudi Arabia market hub page | Published | `/markets/export-to-saudi-arabia` |
| 73 | Create Bangladesh market hub page | Published | `/markets/export-to-bangladesh` |
| 74 | Add FAQ schemas to market hub pages | Validated FAQ | 3 market pages |

### Week 11 (Days 75-81): Arabic Content & European Markets

| Day | Task | Deliverable | Target |
|---|---|---|---|
| 75 | Translate top 3 FAQ blocks to Arabic | Arabic Q&A | GCC product pages |
| 76 | Create UK market hub page | Published | `/markets/export-to-uk` |
| 77 | Create Netherlands market hub page | Published | `/markets/export-to-netherlands` |
| 78 | Add Arabic FAQ schema to GCC market pages | Validated FAQ | 3 market pages |
| 79 | Create Singapore market hub page | Published | `/markets/export-to-singapore` |
| 80 | Create Malaysia market hub page | Published | `/markets/export-to-malaysia` |
| 81 | Cross-linking: market pages to product corridors | Cross-links | 15 corridor pages |

### Week 12 (Days 82-90): Wrap-Up & Original Research

| Day | Task | Deliverable |
|---|---|---|
| 82 | Compile original research: "Indian Agricultural Export Corridor Report 2026" | Research draft |
| 83 | Finalize and publish corridor report | Published PDF/article |
| 84 | Submit corridor report to APEDA, FIEO for potential citation | Outreach sent |
| 85 | Full content audit: review all 90-day content for freshness and accuracy | Audit report |
| 86 | Update sitemaps with all new pages | Regenerated sitemaps |
| 87 | Run full validation suite (`seo:audit`, `verify-schemas`, Lighthouse) | Validation report |
| 88 | Submit updated sitemaps to GSC and Bing | Confirmation |
| 89 | Month 3 review: content performance, rankings, GSC data | Review report |
| 90 | 90-day retrospective and Q1 planning document | Retro document |

**Month 3 Deliverables:**
- 5 trade intelligence articles published
- 7 market hub pages created
- Arabic FAQ content for GCC markets
- Original research report published and distributed
- All new pages included in sitemaps

---

## 4. Content Production Schedule

### 4.1 Content Calendar Summary

| Week | Content Type | Quantity | Target Pages | Schema |
|---|---|---|---|---|
| **W1** | Product schema deployment | 10 products | Product pages | Product JSON-LD |
| **W2** | Technical infrastructure | — | All pages | — |
| **W3** | Buyer guides (verification, incoterms, documentation) | 3 guides | Trade compliance, export process | FAQPage, HowTo |
| **W4** | Buyer guides (FOB/CIF, phytosanitary) | 2 guides | Trade compliance, export process | FAQPage |
| **W5** | Product schema remaining | 39 products | All product pages | Product JSON-LD |
| **W6** | Buyer guide (Basmati rice grades) | 1 guide | Trade intelligence | FAQPage |
| **W7** | Buyer guides (pepper grading, cashew grades) | 2 guides | Trade intelligence | FAQPage |
| **W8** | Buyer guides (container loading, onion season) | 2 guides | Trade intelligence | FAQPage |
| **W9** | Buyer guides (chickpeas, pulses container) | 2 guides | Trade intelligence | FAQPage |
| **W10** | Market intelligence (top markets 2026) + 3 market hubs | 4 pages | Trade intelligence + markets | BreadcrumbList |
| **W11** | 3 market hubs + Arabic content | 4 pages | Markets | BreadcrumbList, FAQPage |
| **W12** | Original research report + final audit | 1 report | Trade intelligence | Article |

**Total content pieces: 25+**

### 4.2 Content Depth Targets

| Content Type | Target Word Count | Target Q&A Pairs | Target Internal Links |
|---|---|---|---|
| Buyer guide | 1,500-3,000 words | 5-10 | 5-10 |
| Market hub page | 800-1,500 words | 3-5 | 8-12 |
| Trade intelligence article | 2,000-4,000 words | 5-8 | 8-15 |
| Product page enhancement | +300 words (additions) | 3-5 | 3-5 |
| Original research | 3,000-5,000 words | 10+ | 10+ |

### 4.3 Content Quality Checklist

Before publishing any content:
- [ ] Fact-checked (HS codes, regulations, specifications)
- [ ] Commercial approval obtained (pricing, product claims)
- [ ] Unique content (not duplicated from other sources)
- [ ] SEO optimized (target keyword in title, H1, first paragraph)
- [ ] Internal links to relevant product/category/market pages
- [ ] External links to authoritative sources (where appropriate)
- [ ] Images optimized (WebP, alt text, width/height)
- [ ] Schema markup added and validated
- [ ] Proofread for grammar and clarity
- [ ] Mobile-friendly formatting (short paragraphs, scannable)

---

## 5. Internal Linking Plan

### 5.1 Linking Architecture

```
Homepage
├── Links to: All 5 category pages, About, Contact, Export Process
├── Internal link count: 8-12

Category Pages (8)
├── Links to: All products in category
├── Links to: Related categories (sibling categories)
├── Links to: Market pages for relevant destinations
└── Internal link count: 15-25

Product Pages (49)
├── Links to: Parent category page
├── Links to: Sibling products in same category
├── Links to: Corridor pages for this product
├── Links to: Related products (e.g., rice → pulses for combined orders)
├── Links to: Relevant buyer guides
└── Internal link count: 8-15

Corridor Pages (~784)
├── Links to: Source product page
├── Links to: Destination market hub page
├── Links to: Other products exported to same market
└── Internal link count: 5-10

Market Hub Pages (17+)
├── Links to: All product corridors for this market
├── Links to: Regional overview page
├── Links to: Relevant buyer guides
└── Internal link count: 15-30

Trade Intelligence Articles
├── Links to: Relevant product pages
├── Links to: Relevant corridor pages
├── Links to: Relevant market pages
├── Links to: Related articles
└── Internal link count: 10-20
```

### 5.2 Anchor Text Guidelines

| Page Type | Anchor Text Pattern | Examples |
|---|---|---|
| Homepage to category | Descriptive + keyword | "view our fresh vegetables", "spices and herbs" |
| Category to product | Product name | "Fresh Onions", "Basmati Rice 1121" |
| Product to corridor | Market name | "export to UAE", "export to Saudi Arabia" |
| Article to product | Natural description | "our premium Basmati rice varieties", "fresh onions from India" |
| Article to article | Topic-related | "learn more about FOB vs CIF", "container loading guide" |

**Avoid:**
- Exact-match commercial keywords as anchor text
- Same anchor text for all links to a page
- "Click here" or "Read more" without context
- Over-optimized keyword density in anchor text

### 5.3 Linking Priority Matrix

| Source Page | Target Page | Priority | Rationale |
|---|---|---|---|
| Homepage | All 5 category pages | High | Hub-to-spoke |
| Category page | All products in category | High | Hub-to-spoke |
| Product page | Corridor pages for this product | High | Commercial conversion |
| Buyer guides | Relevant product pages | High | Content-to-commerce |
| Market pages | Relevant product corridors | High | Market-to-product |
| Product pages | Related products | Medium | Cross-sell |
| Trade intelligence | Related articles | Medium | Content network |

---

## 6. Success Metrics

### 6.1 Month 1 Success Criteria

| Metric | Target | Measurement |
|---|---|---|
| Schema validation passes | 100% | `npm run verify-schemas` exit 0 |
| SEO audit passes | 100% | `npm run seo:audit` exit 0 |
| Lighthouse Performance | >= 95 | CI Lighthouse |
| Informational articles published | 6 | Content count |
| Technical issues fixed | All P1/P2 | Audit report |

### 6.2 Month 2 Success Criteria

| Metric | Target | Measurement |
|---|---|---|
| Product schema coverage | 49/49 (100%) | Schema validation |
| Buyer guides published | 4 | Content count |
| FAQ rich results appearing | 10+ pages | GSC Rich Results |
| GSC impressions (target keywords) | +20% vs. Month 1 | GSC Performance |
| GSC clicks (target keywords) | +15% vs. Month 1 | GSC Performance |

### 6.3 Month 3 Success Criteria

| Metric | Target | Measurement |
|---|---|---|
| Trade intelligence articles published | 5 | Content count |
| Market hub pages created | 7 | URL count |
| Total published content (90 days) | 25+ pieces | Content count |
| GSC impressions (target keywords) | +50% vs. Month 1 | GSC Performance |
| GSC clicks (target keywords) | +40% vs. Month 1 | GSC Performance |
| GSC average position (target keywords) | Improved by 5+ positions | GSC Performance |
| Referring domains | +5 from Month 1 | Backlink analysis |
| Core Web Vitals "Good" URLs | >80% | GSC Core Web Vitals |
| Lighthouse SEO score | 100 | CI Lighthouse |
| Lighthouse Performance | >= 95 | CI Lighthouse |

### 6.4 90-Day KPI Dashboard

Track these metrics weekly:

| KPI | Baseline (Day 0) | Week 4 | Week 8 | Week 12 |
|---|---|---|---|---|
| Indexed pages | ~800 | — | — | — |
| Target keyword impressions | — | — | — | — |
| Target keyword clicks | — | — | — | — |
| Avg. position (target keywords) | — | — | — | — |
| Rich result impressions | — | — | — | — |
| Referring domains | 3-5 | — | — | — |
| Content pieces published | 0 | — | — | — |
| Lighthouse Performance score | — | — | — | — |

---

## Appendix A: Content Brief Template

Use this template for each content piece:

```
CONTENT BRIEF: [Title]

Target URL: /[path]
Primary Keyword: [keyword]
Secondary Keywords: [keyword1, keyword2, keyword3]
Search Intent: [commercial/transactional/informational]
Target Market: [specific market if applicable]
Word Count Target: [target]
Q&A Pairs: [number]
Internal Links Required: [list of pages]
Schema Required: [FAQPage/HowTo/Article/etc.]

Outline:
1. [Section 1]
2. [Section 2]
3. ...

Fact-check requirements:
- HS codes: [list]
- Regulations: [list]
- Specifications: [list]

Commercial approval required: Yes/No
Approved by: [name]
Publish date: [date]
```

---

## Appendix B: Specific Articles List

| # | Article Title | Target URL | Primary Keyword | Word Count | Month |
|---|---|---|---|---|---|
| 1 | Basmati Rice Grades: 1121 vs 1509 vs Pusa | `/trade-intelligence` | basmati rice grades | 2,500 | 2 |
| 2 | How to Choose Between FOB and CIF for Agricultural Imports | `/export-process` | FOB vs CIF agricultural exports | 2,000 | 1 |
| 3 | Container Loading Guide: How Much Rice Fits in a 20ft Container? | `/trade-intelligence` | container loading rice 20ft | 1,800 | 2 |
| 4 | Phytosanitary Certificate: What Importers Need to Know | `/trade-compliance` | phytosanitary certificate agricultural exports | 2,000 | 1 |
| 5 | Indian Onion Export Season: Harvest Calendar and Pricing | `/trade-intelligence` | indian onion export season | 2,500 | 2 |
| 6 | Black Pepper Grading: Understanding 550 GL and 600 GL | `/trade-intelligence` | black pepper grading 550 GL | 1,800 | 2 |
| 7 | Cashew Kernel Grades: W180, W240, W320 Explained | `/trade-intelligence` | cashew kernel grades W180 W240 W320 | 2,000 | 2 |
| 8 | How to Verify an Indian Agricultural Supplier | `/trade-compliance` | verify indian agricultural supplier | 2,500 | 1 |
| 9 | Incoterms for Agricultural Exports: FOB, CIF, CFR | `/export-process` | incoterms agricultural exports | 2,200 | 1 |
| 10 | Indian Spice Export Documentation Requirements | `/trade-compliance` | indian spice export documentation | 2,000 | 1 |
| 11 | Container Loading Calculator: Pulses and Grains | `/trade-intelligence` | container loading pulses grains | 2,000 | 3 |
| 12 | Top Import Markets for Indian Agricultural Products 2026 | `/trade-intelligence` | top import markets indian agricultural products | 3,000 | 3 |
| 13 | Kabuli Chickpeas: Size Grades and Export Standards | `/trade-intelligence` | kabuli chickpeas grades | 2,000 | 3 |
| 14 | Indian Agricultural Export Corridor Report 2026 | `/trade-intelligence` | indian agricultural export corridors | 4,000 | 3 |

---

*Content roadmap for Sheshaan Global. Adjust dates based on content production capacity and resource availability.*
