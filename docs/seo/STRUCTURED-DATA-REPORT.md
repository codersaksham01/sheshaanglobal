# Structured Data Report — Sheshaan Global

**Report Date:** 2026-12-09  
**Validation Tool:** `scripts/verify-schemas.mjs` (automated) + Google Rich Results Test (manual)  
**Schema.org Version:** 2024-08+

---

## Table of Contents

1. [Current Implementation Summary](#1-current-implementation-summary)
2. [Schema Coverage by Page Type](#2-schema-coverage-by-page-type)
3. [Validation Rules for Each Schema Type](#3-validation-rules-for-each-schema-type)
4. [Missing Schema Recommendations](#4-missing-schema-recommendations)
5. [Entity Graph Map](#5-entity-graph-map)
6. [Schema Testing Checklist](#6-schema-testing-checklist)
7. [Common Validation Errors and Fixes](#7-common-validation-errors-and-fixes)

---

## 1. Current Implementation Summary

### 1.1 Schema Types Currently Deployed

| Schema Type | Count | Implementation Status | Validator Result |
|---|---|---|---|
| **Organization** | 1 (homepage) | Implemented | Pass |
| **WebSite** | 1 (homepage) | Implemented (with SearchAction) | Pass |
| **BreadcrumbList** | Product, category, market pages (~60+) | Implemented via `buildBreadcrumbJsonLd()` | Pass |
| **FAQPage** | Homepage, selected product pages (~10) | Implemented in `JsonLd` component | Pass |
| **HowTo** | Export process page | Implemented | Pass |
| **SpecialAnnouncement** | Homepage | Implemented (APEDA/IEC/CDB registration) | Pass |
| **Service** | Service/process pages (~5) | Implemented | Pass |
| **ImageObject** | Product, category pages (~60+) | Implemented via `JsonLd` component | Pass |
| **TradeCorridor** | Corridor pages (~784) | Implemented | Pass |

### 1.2 Schema Component Architecture

The `src/components/JsonLd.tsx` component handles JSON-LD injection:

```
JsonLd component
├── Organization (homepage)
├── WebSite + SearchAction (homepage)
├── BreadcrumbList (computed from route hierarchy)
├── FAQPage (when FAQ content exists)
├── HowTo (export process page)
├── SpecialAnnouncement (homepage)
├── Service (service pages)
├── ImageObject (product/category pages)
└── TradeCorridor (corridor pages)
```

### 1.3 Current Coverage Gaps

| Missing Schema | Pages Affected | Priority |
|---|---|---|
| **Product** | All 49 product pages | High |
| **WebPage** | All pages | Medium |
| **AboutPage** | /about | Medium |
| **ContactPage** | /contact | Medium |
| **OfferCatalog** | Product/category pages | Low (B2B model — no fixed pricing) |
| **Person** (CEO) | /about, homepage | Medium |
| **Place** (office address) | /about, /contact | Low |

---

## 2. Schema Coverage by Page Type

### 2.1 Homepage (`/`)

| Schema Type | Status | Notes |
|---|---|---|
| Organization | Implemented | Full company details from `src/lib/company.ts` |
| WebSite + SearchAction | Implemented | SearchAction for `/products` internal search |
| BreadcrumbList | Not needed | Homepage is root of hierarchy |
| FAQPage | Implemented | Homepage FAQ section |
| SpecialAnnouncement | Implemented | Company registration announcement |
| ImageObject | Implemented | Hero images |
| **Missing** | | |
| Product | N/A | Homepage doesn't list individual products |
| AboutPage | N/A | Separate page |

### 2.2 Product Pages (`/products/[category]/[slug]`)

| Schema Type | Status | Notes |
|---|---|---|
| BreadcrumbList | Implemented | Home > Products > Category > Product |
| ImageObject | Implemented | Product hero image |
| FAQPage | Partial | Only on some product pages |
| **Missing** | | |
| Product | Not implemented | **HIGH PRIORITY** — primary commercial schema |
| Offer | By design | No fixed pricing (B2B quotation model) |
| AggregateRating | By design | No verified ratings |

### 2.3 Category Pages (`/products/[category]`)

| Schema Type | Status | Notes |
|---|---|---|
| BreadcrumbList | Implemented | Home > Products > Category |
| ImageObject | Implemented | Category hero image |
| ItemList | Implemented | Product listing |
| **Missing** | | |
| WebPage | Not implemented | Category hub page type |
| Product | N/A | Category page links to individual products |

### 2.4 Corridor Pages (`/products/[category]/[slug]/export-to/[region]`)

| Schema Type | Status | Notes |
|---|---|---|
| BreadcrumbList | Implemented | Full hierarchy |
| ImageObject | Implemented | Product image |
| TradeCorridor | Implemented | Origin-destination flow |
| **Missing** | | |
| Product | Not implemented | Should reference parent product |
| WebPage | Not implemented | Corridor page type |

### 2.5 Market Pages (`/markets/[slug]`)

| Schema Type | Status | Notes |
|---|---|---|
| BreadcrumbList | Implemented | Home > Markets > Region |
| ImageObject | Implemented | Market header image |
| FAQPage | Partial | Only on some market pages |
| **Missing** | | |
| WebPage | Not implemented | Market hub type |

### 2.6 Informational Pages

| Page | Current Schemas | Missing Schemas |
|---|---|---|
| `/about` | Organization (partial) | AboutPage, Person (CEO), ImageObject |
| `/contact` | Organization (partial) | ContactPage, ImageObject |
| `/export-process` | HowTo, BreadcrumbList, Service | WebPage, FAQPage |
| `/trade-intelligence` | BreadcrumbList | WebPage, Article (for data posts) |
| `/trade-compliance` | BreadcrumbList, Service | WebPage, HowTo (document steps) |
| `/quality` | BreadcrumbList, Service | WebPage |
| `/packaging` | BreadcrumbList, Service | WebPage |
| `/logistics` | BreadcrumbList, Service | WebPage |
| `/company-policies` | None | WebPage (noindex — no schema needed) |

---

## 3. Validation Rules for Each Schema Type

### 3.1 Organization

**Required properties:**
- `@context`: `https://schema.org`
- `@type`: `Organization`
- `name`: "Sheshaan Global"
- `url`: `https://www.sheshaanglobal.com`

**Recommended properties:**
- `logo`: URL to logo image
- `description`: Company description (1-2 sentences)
- `foundingDate`: "2022"
- `founder`: Person object with `name` and `jobTitle`
- `address`: PostalAddress with `addressLocality`, `addressRegion`, `addressCountry`
- `contactPoint`: ContactPoint with `telephone`, `contactType`, `email`
- `sameAs`: Array of social/profile URLs
- `certification`: Array of certification names

**Validation rules:**
- `name` must not contain HTML tags
- `url` must be the canonical URL of the page
- `founder.name` must match actual CEO name
- `address.addressCountry` must be ISO 3166-1 alpha-2 ("IN")
- No fabricated `aggregateRating` or `review`

**Common errors:**
- `name` with extra whitespace or special characters
- `url` with trailing slash inconsistency
- Missing `@id` for entity linking

### 3.2 WebSite

**Required properties:**
- `@type`: `WebSite`
- `@id`: `${SITE_URL}/#website`
- `name`: "Sheshaan Global"
- `url`: `${SITE_URL}`

**SearchAction (recommended):**
- `potentialAction` with `SearchAction`
- `target`: `${SITE_URL}/products?q={search_term_string}`
- `query-input`: `required name=search_term_string`

**Validation rules:**
- SearchAction target URL must be a valid, crawlable URL
- `query-input` must use `required name=` format
- `@id` must be consistent across all pages referencing the website entity

### 3.3 Product

**Required properties:**
- `@type`: `Product`
- `name`: Product display name
- `description`: Product description (not marketing copy, factual)

**Recommended properties:**
- `@id`: `${SITE_URL}/products/[category]/[slug]#product`
- `brand`: Brand object (same as Organization for own-label)
- `category`: Product category name
- `additionalProperty`: Array of PropertyValue objects for specifications
- `manufacturer`: Organization reference
- `audience`: BusinessAudience (B2B context)

**Forbidden (B2B model):**
- `offers.price` (no fixed pricing)
- `offers.priceCurrency`
- `offers.availability` (InStock/OutOfStock)
- `aggregateRating`
- `review`

**Validation rules:**
- `name` must be unique across all products
- `description` must be unique per product (no duplicate descriptions)
- `additionalProperty` names should use standard vocabulary where possible
- `@id` must resolve to the product page URL

### 3.4 BreadcrumbList

**Required properties:**
- `@type`: `BreadcrumbList`
- `itemListElement`: Array of ListItem objects

**ListItem required properties:**
- `@type`: `ListItem`
- `position`: 1-based integer
- `name`: Link text
- `item`: URL

**Validation rules:**
- `position` must start at 1 and increment by 1
- Final item must be the current page URL
- Number of items must match actual breadcrumb depth
- No duplicate URLs in breadcrumb trail

**Common errors:**
- Missing `item` property on the last breadcrumb element
- `position` starting at 0 instead of 1
- Duplicate breadcrumb items (e.g., "Products" appearing twice)

### 3.5 FAQPage

**Required properties:**
- `@type`: `FAQPage`
- `mainEntity`: Array of Question objects

**Question required properties:**
- `@type`: `Question`
- `name`: Question text (string)
- `acceptedAnswer`: Answer object with `@type: Answer` and `text`

**Validation rules:**
- `name` must be a string (not HTML)
- `text` must be a string (not HTML)
- Minimum 1 question, maximum ~10 recommended
- Questions must be directly relevant to the page content
- No duplicate questions across the site

**Common errors:**
- HTML tags in `name` or `text` fields
- Missing `acceptedAnswer` wrapper
- Using `suggestedAnswer` instead of `acceptedAnswer`
- Duplicate Q&A pairs across pages

### 3.6 HowTo

**Required properties:**
- `@type`: `HowTo`
- `name`: How-to title
- `step`: Array of HowToStep objects

**HowToStep required properties:**
- `@type`: `HowToStep`
- `name`: Step title
- `text`: Step description

**Recommended properties:**
- `description`: Overall description
- `estimatedCost`: MonetaryAmount or string
- `totalTime`: Duration string (ISO 8601)
- `step.url`: URL to relevant page for each step

**Validation rules:**
- Steps must be sequential
- `name` + `text` must be unique per step
- `totalTime` must be valid ISO 8601 duration
- Step URLs must be crawlable

### 3.7 SpecialAnnouncement

**Required properties:**
- `@type`: `SpecialAnnouncement`
- `name`: Announcement headline
- `text`: Announcement body

**Recommended properties:**
- `datePublished`: ISO 8601 date
- `validFrom`: ISO 8601 date
- `category`: "business updates" / "government alerts" / etc.

**Validation rules:**
- `name` must be concise (headline format)
- `datePublished` must be a valid date
- `validFrom` should be set for time-sensitive announcements
- Content must be factual — no marketing claims

### 3.8 Service

**Required properties:**
- `@type`: `Service`
- `name`: Service name
- `provider`: Organization reference
- `description`: Service description

**Validation rules:**
- `name` must be unique across services
- `provider` should reference the Organization `@id`
- `description` must be factual, not promotional

### 3.9 ImageObject

**Required properties:**
- `@type`: `ImageObject`
- `contentUrl`: Image URL
- `description`: Alt text / description

**Recommended properties:**
- `@id`: `${SITE_URL}/images/[path]#image`
- `width` / `height`: Numeric pixel values
- `encodingFormat`: "image/webp" / "image/jpeg" / "image/png"
- `caption`: Brief caption

**Validation rules:**
- `contentUrl` must return 200 with correct Content-Type
- `width` and `height` must match actual image dimensions
- `encodingFormat` must match actual format
- `description` should match or relate to the page's alt text

---

## 4. Missing Schema Recommendations

### 4.1 Product Schema (Highest Priority)

**Why:** Product schema enables AI platforms to understand specific product attributes, supports rich results, and provides structured data for entity extraction.

**Implementation:**
```typescript
// In JsonLd.tsx or product page component
const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": `${SITE_URL}/products/${category}/${slug}#product`,
  "name": product.name,
  "description": product.description,
  "category": categoryName,
  "brand": {
    "@type": "Brand",
    "name": "Sheshaan Global"
  },
  "manufacturer": {
    "@id": `${SITE_URL}/#organization`
  },
  "additionalProperty": [
    {
      "@type": "PropertyValue",
      "name": "HS Code",
      "value": product.hsCode
    },
    {
      "@type": "PropertyValue",
      "name": "Origin",
      "value": "India"
    },
    {
      "@type": "PropertyValue",
      "name": "Certifications",
      "value": "FSSAI, APEDA"
    }
  ]
};
```

**Target pages:** All 49 product pages in `src/lib/master-catalog-data.ts`

### 4.2 AboutPage Schema

**Why:** Signals to search engines and AI that this is the company's about page. Supports entity graph.

**Implementation:**
```json
{
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://www.sheshaanglobal.com/about#aboutpage",
  "name": "About Sheshaan Global",
  "description": "Learn about Sheshaan Global, an Indian agricultural commodity exporter founded in 2022 in Pune, Maharashtra.",
  "mainEntity": {
    "@id": "https://www.sheshaanglobal.com/#organization"
  }
}
```

### 4.3 ContactPage Schema

**Why:** Signals contact page type. Supports entity graph and local business signals.

**Implementation:**
```json
{
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": "https://www.sheshaanglobal.com/contact#contactpage",
  "name": "Contact Sheshaan Global",
  "mainEntity": {
    "@id": "https://www.sheshaanglobal.com/#organization"
  }
}
```

### 4.4 WebPage Schema (Per Page)

**Why:** Provides page-level metadata. Supports entity graph and helps AI understand page purpose.

**Implementation:**
```json
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.sheshaanglobal.com/products/fresh-vegetables/fresh-onion-exporter-india#webpage",
  "name": "Fresh Onion Exporter India | Sheshaan Global",
  "description": "Sheshaan Global exports premium fresh onions from India to UAE, Saudi Arabia, Qatar, and global markets.",
  "isPartOf": {
    "@id": "https://www.sheshaanglobal.com/#website"
  },
  "about": {
    "@id": "https://www.sheshaanglobal.com/#organization"
  },
  "primaryImageOfPage": {
    "@id": "https://www.sheshaanglobal.com/images/sheshaan/fresh-onions.webp#image"
  }
}
```

### 4.5 Person Schema (CEO)

**Why:** Establishes founder/CEO as an entity. Supports E-E-A-T signals.

**Implementation:**
```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://www.sheshaanglobal.com/about#sanazebakshi",
  "name": "Sana Zeba Bakshi",
  "jobTitle": "CEO",
  "worksFor": {
    "@id": "https://www.sheshaanglobal.com/#organization"
  }
}
```

### 4.6 Article Schema (Trade Intelligence Content)

**Why:** For blog-style content on trade intelligence page. Signals content type and supports AI citation.

**Implementation:**
```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Indian Onion Export Season: Harvest Calendar and Pricing",
  "datePublished": "2026-01-15",
  "dateModified": "2026-01-15",
  "author": {
    "@id": "https://www.sheshaanglobal.com/about#sanazebakshi"
  },
  "publisher": {
    "@id": "https://www.sheshaanglobal.com/#organization"
  }
}
```

---

## 5. Entity Graph Map

### 5.1 Full Entity Graph

```
┌─────────────────────────────────────────────────────────────────┐
│                    Sheshaan Global (Organization)               │
│  @id: https://www.sheshaanglobal.com/#organization             │
│  name: "Sheshaan Global"                                       │
│  url: https://www.sheshaanglobal.com                           │
│  foundingDate: "2022"                                          │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ Founder                                                    │ │
│  │ Sana Zeba Bakshi (Person)                                  │ │
│  │ @id: https://www.sheshaanglobal.com/about#sanazebakshi     │ │
│  │ jobTitle: "CEO"                                            │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ Address (PostalAddress)                                    │ │
│  │ Pune, Maharashtra, India (IN)                              │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ Certifications                                             │ │
│  │ GST, IEC (DGFT), APEDA, FSSAI, CDB                         │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ Gateway Ports                                              │ │
│  │ Nhava Sheva (JNPT), Mundra, Chennai, Cochin               │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ Product Categories                                         │ │
│  │                                                           │ │
│  │  ┌────────────────────────────────────────────────────┐   │ │
│  │  │ Fresh Vegetables (Product Category)                 │   │ │
│  │  │                                                   │   │ │
│  │  │  ┌─────────────────────────────────────────────┐  │   │ │
│  │  │  │ Fresh Onions (Product)                       │  │   │ │
│  │  │  │ @id: .../fresh-onions#product               │  │   │ │
│  │  │  │ HS Code: 070310                             │  │   │ │
│  │  │  │ Origin: India                               │  │   │ │
│  │  │  │ Certifications: FSSAI, APEDA               │  │   │ │
│  │  │  └─────────────────────────────────────────────┘  │   │ │
│  │  │  ┌─────────────────────────────────────────────┐  │   │ │
│  │  │  │ Green Chillies (Product)                     │  │   │ │
│  │  │  │ @id: .../green-chillies#product             │  │   │ │
│  │  │  │ HS Code: 090421                             │  │   │ │
│  │  │  └─────────────────────────────────────────────┘  │   │ │
│  │  └────────────────────────────────────────────────────┘   │ │
│  │                                                           │ │
│  │  ┌────────────────────────────────────────────────────┐   │ │
│  │  │ Fresh Fruits                                        │   │ │
│  │  │  ┌──────────────────┐                              │   │ │
│  │  │  │ Coconuts (Product) │ HS Code: 0801             │   │ │
│  │  │  └──────────────────┘                              │   │ │
│  │  └────────────────────────────────────────────────────┘   │ │
│  │                                                           │ │
│  │  ┌────────────────────────────────────────────────────┐   │ │
│  │  │ Spices & Herbs                                      │   │ │
│  │  │  Cumin (0909), Turmeric (0910), Pepper (0905),     │   │ │
│  │  │  Cardamom (0908), Chilli (0904)                     │   │ │
│  │  └────────────────────────────────────────────────────┘   │ │
│  │                                                           │ │
│  │  ┌────────────────────────────────────────────────────┐   │ │
│  │  │ Grains & Pulses                                     │   │ │
│  │  │  Basmati Rice (100630), Wheat (1001), Chickpeas    │   │ │
│  │  │  (0713), Moong (0713), Maize (1005)                 │   │ │
│  │  └────────────────────────────────────────────────────┘   │ │
│  │                                                           │ │
│  │  ┌────────────────────────────────────────────────────┐   │ │
│  │  │ Dry Fruits & Nuts                                   │   │ │
│  │  │  Cashew Kernels (0801), Peanuts (1202)              │   │ │
│  │  └────────────────────────────────────────────────────┘   │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ Target Markets                                             │ │
│  │ UAE, Saudi Arabia, Qatar, Oman, Kuwait, Bahrain           │ │
│  │ UK, Netherlands, Germany                                   │ │
│  │ Kenya, Tanzania, South Africa, Nigeria                     │ │
│  │ Bangladesh, Vietnam, Malaysia, Singapore                   │ │
│  │ USA, Canada                                                │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │ Services                                                   │ │
│  │ Export Consultation, Quality Inspection, Documentation,   │ │
│  │ Logistics, Container Loading                               │ │
│  └───────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

### 5.2 @id Reference Map

| Entity | @id |
|---|---|
| Organization | `https://www.sheshaanglobal.com/#organization` |
| WebSite | `https://www.sheshaanglobal.com/#website` |
| CEO (Person) | `https://www.sheshaanglobal.com/about#sanazebakshi` |
| AboutPage | `https://www.sheshaanglobal.com/about#aboutpage` |
| ContactPage | `https://www.sheshaanglobal.com/contact#contactpage` |
| Product: Fresh Onions | `https://www.sheshaanglobal.com/products/fresh-vegetables/fresh-onion-exporter-india#product` |
| Product: Basmati Rice | `https://www.sheshaanglobal.com/products/grains-pulses/indian-basmati-rice#product` |
| Image: Hero | `https://www.sheshaanglobal.com/images/sheshaan/hero.webp#image` |

### 5.3 Entity Consistency Enforcement

- All Organization references across pages must use the same `@id`
- Product `@id` must match the product page URL exactly
- CEO `@id` must be consistent across AboutPage, Organization, and Article schemas
- No conflicting `@id` values for the same entity

---

## 6. Schema Testing Checklist

### 6.1 Automated Testing (CI/CD)

Run these commands as part of the build pipeline:

```bash
# Schema validation + sitemap generation
npm run verify-schemas

# Automated SEO audit (includes JSON-LD checks)
npm run seo:audit
```

**verify-schemas.mjs checks:**
- [ ] Valid JSON syntax in all JSON-LD blocks
- [ ] Organization schema present on homepage
- [ ] WebSite schema with SearchAction on homepage
- [ ] BreadcrumbList schema on product/category/market pages
- [ ] FAQPage schema where FAQ content exists
- [ ] HowTo schema on export process page
- [ ] Product schema on product pages (once implemented)
- [ ] All `@id` references are valid URLs
- [ ] No duplicate `@id` values
- [ ] `@context` is correct (`https://schema.org`)

### 6.2 Manual Testing

**Google Rich Results Test:**
- [ ] Test each page type (homepage, product, category, market, about, contact)
- [ ] Verify no errors in Rich Results Test
- [ ] Check for warnings about missing recommended properties

**Schema.org Validator:**
- [ ] Test at https://validator.schema.org/
- [ ] Verify all schemas pass without errors

**Bing Markup Validator:**
- [ ] Test at Bing Webmaster Tools → Markup Validator
- [ ] Verify all schemas recognized

### 6.3 Per-Page Testing Matrix

| Page Type | Required Schemas | Test Priority |
|---|---|---|
| Homepage | Organization, WebSite, FAQPage, SpecialAnnouncement | High |
| Product page | BreadcrumbList, ImageObject, Product (after implementation), FAQPage | High |
| Category page | BreadcrumbList, ImageObject, ItemList | High |
| Corridor page | BreadcrumbList, ImageObject, TradeCorridor | Medium |
| Market page | BreadcrumbList, ImageObject, FAQPage | Medium |
| About page | AboutPage, Organization, Person | Medium |
| Contact page | ContactPage, Organization | Medium |
| Export process | HowTo, BreadcrumbList, FAQPage, Service | High |
| Trade intelligence | BreadcrumbList, Article (when applicable) | Medium |
| Quality | BreadcrumbList, Service | Medium |
| Packaging | BreadcrumbList, Service | Medium |
| Logistics | BreadcrumbList, Service | Medium |

---

## 7. Common Validation Errors and Fixes

### 7.1 Error: "Missing 'name' property"

**Cause:** A schema type requires `name` but it is missing.

**Fix:** Ensure all Person, Organization, Product, Service, and Question types have a `name` property.

```typescript
// WRONG
{
  "@type": "Product",
  "description": "Premium basmati rice"
}

// CORRECT
{
  "@type": "Product",
  "name": "Indian Basmati Rice 1121",
  "description": "Premium extra-long grain basmati rice..."
}
```

### 7.2 Error: "Invalid value for 'priceCurrency'"

**Cause:** `offers.priceCurrency` was included without `offers.price` (or vice versa).

**Fix:** Remove both `price` and `priceCurrency` from Product schema (B2B model doesn't use fixed pricing).

```typescript
// WRONG
{
  "@type": "Product",
  "offers": {
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock"
  }
}

// CORRECT
{
  "@type": "Product",
  // No offers — B2B quotation model
}
```

### 7.3 Error: "BreadcrumbList missing 'item' property"

**Cause:** The last ListItem in BreadcrumbList is missing `item` (URL).

**Fix:** Include `item` on ALL breadcrumb items, including the last one.

```typescript
// WRONG
{
  "@type": "ListItem",
  "position": 3,
  "name": "Fresh Onions"
  // missing "item" property
}

// CORRECT
{
  "@type": "ListItem",
  "position": 3,
  "name": "Fresh Onions",
  "item": "https://www.sheshaanglobal.com/products/fresh-vegetables/fresh-onion-exporter-india"
}
```

### 7.4 Error: "FAQPage questions should be directly on the page"

**Cause:** FAQ questions exist in JSON-LD but not as visible text on the page.

**Fix:** Render FAQ content as visible HTML on the page, not just in JSON-LD.

### 7.5 Error: "HowTo step 'position' property missing"

**Cause:** HowToStep items don't have sequential `position` values.

**Fix:** Add `position` property to each step (1-based).

```typescript
// WRONG
{
  "@type": "HowToStep",
  "name": "Step 1",
  "text": "..."
}

// CORRECT
{
  "@type": "HowToStep",
  "position": 1,
  "name": "Step 1",
  "text": "..."
}
```

### 7.6 Error: "Duplicate @id detected"

**Cause:** Two different entities use the same `@id`.

**Fix:** Ensure each entity has a unique `@id`. Products should use slug-based IDs.

### 7.7 Error: "Organization 'address' missing required fields"

**Cause:** PostalAddress is incomplete.

**Fix:** Include at minimum `addressLocality`, `addressRegion`, and `addressCountry`.

```typescript
// WRONG
{
  "@type": "PostalAddress",
  "addressLocality": "Pune"
}

// CORRECT
{
  "@type": "PostalAddress",
  "addressLocality": "Pune",
  "addressRegion": "Maharashtra",
  "addressCountry": "IN"
}
```

### 7.8 Error: "Invalid 'datePublished' format"

**Cause:** Date is not in ISO 8601 format.

**Fix:** Use `YYYY-MM-DD` format.

```typescript
// WRONG
"datePublished": "January 15, 2026"

// CORRECT
"datePublished": "2026-01-15"
```

---

## Appendix A: Schema Deployment Priority Matrix

| Schema Type | Business Impact | Effort | Priority | Timeline |
|---|---|---|---|---|
| Product | High (rich results, AI citation) | Medium (49 pages) | **P1** | Month 1-2 |
| FAQPage expansion | High (rich results, AI extraction) | Low (content + markup) | **P1** | Month 1 |
| AboutPage | Medium (entity graph) | Low (1 page) | **P2** | Month 1 |
| ContactPage | Medium (entity graph) | Low (1 page) | **P2** | Month 1 |
| WebPage (per page) | Medium (entity graph) | Medium (all pages) | **P2** | Month 2-3 |
| Person (CEO) | Medium (E-E-A-T) | Low (1 entity) | **P2** | Month 1 |
| Article | Low-medium (trade content) | Low (when content created) | **P3** | Month 3+ |
| OfferCatalog | Low (B2B — no fixed prices) | High (no real data) | **P4** | Not recommended |
| AggregateRating | Low (no verified ratings) | N/A | **Not applicable** | N/A |

---

## Appendix B: Schema Validation Commands

```bash
# Full schema verification (automated)
npm run verify-schemas

# SEO audit (includes schema checks)
npm run seo:audit

# Manual: Rich Results Test
# https://search.google.com/test/rich-results

# Manual: Schema.org Validator
# https://validator.schema.org/

# Manual: Bing Markup Validator
# https://www.bing.com/webmasters/tools/markup-validator
```

---

*Structured data report for Sheshaan Global. Update after each Product schema deployment cycle.*
