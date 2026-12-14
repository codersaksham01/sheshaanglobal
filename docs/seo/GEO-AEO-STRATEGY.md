# GEO/AEO Strategy — Sheshaan Global

**Domain:** https://www.sheshaanglobal.com  
**Strategy Date:** 2026-12-09  
**Objective:** Optimize Sheshaan Global's digital presence for AI-powered search engines, answer engines, and AI assistants.

---

## Table of Contents

1. [Current GEO Implementation](#1-current-geo-implementation)
2. [Target AI Platforms](#2-target-ai-platforms)
3. [Answer-Engine Optimization Tactics](#3-answer-engine-optimization-tactics)
4. [FAQ Schema Deployment](#4-faq-schema-deployment)
5. [HowTo Schema for Export Process](#5-howto-schema-for-export-process)
6. [Entity Graph Strategy](#6-entity-graph-strategy)
7. [Content Requirements for AI Citation](#7-content-requirements-for-ai-citation)
8. [Measurement Protocol](#8-measurement-protocol)
9. [Implementation Checklist](#9-implementation-checklist)

---

## 1. Current GEO Implementation

### 1.1 What's Already in Place

Sheshaan Global has several foundational GEO elements:

| Element | Implementation | Effectiveness |
|---|---|---|
| **llms.txt** | Comprehensive file at `public/llms.txt` with 49-commodity HS code schedule, company info, certifications, gateway ports | High — provides structured data for AI crawlers |
| **AI crawler access** | robots.txt explicitly allows: Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, ClaudeBot, ChatGPT-User, Google-Extended | High — ensures AI crawlers can access content |
| **Structured data** | Organization, WebSite, BreadcrumbList, FAQPage, HowTo, SpecialAnnouncement, Service, ImageObject | Medium-High — good coverage but missing Product, AboutPage, ContactPage |
| **llms-full.txt** | Extended version of llms.txt | High — provides richer context for AI parsing |
| **Semantic HTML** | `<main>`, `<article>`, `<section>`, proper heading hierarchy | Medium — foundation for entity extraction |

### 1.2 Current Gaps

| Gap | Impact | Priority |
|---|---|---|
| Missing `Product` schema for individual commodities | AI cannot verify specific product attributes | High |
| Missing `AboutPage` and `ContactPage` schemas | Entity graph incomplete | Medium |
| No `Offer` schema (no fabricated prices) | Cannot display pricing in AI summaries | Low (by design — B2B quotation model) |
| No `Review` / `AggregateRating` schema | No ratings in AI summaries | Low (no verified ratings available) |
| Limited long-form Q&A content | Fewer Q&A pairs for FAQ schema | High |
| No author/expert attribution | AI cannot attribute statements to experts | Medium |
| No dateline or publication dates on informational content | AI cannot assess freshness | Medium |

---

## 2. Target AI Platforms

### 2.1 Platform Landscape

| Platform | Type | Market Share (Est.) | Optimization Focus |
|---|---|---|---|
| **Google AI Overviews (SGE)** | AI-generated search summaries | Dominant (Google has ~92% global search) | FAQ schema, HowTo schema, entity consistency |
| **ChatGPT Search** | AI search engine | Growing rapidly | Structured data, clear factual statements, entity graph |
| **Perplexity AI** | AI answer engine | Growing (tech-savvy users) | llms.txt, structured citations, clear Q&A format |
| **Claude (Anthropic)** | AI assistant (via API + Claude.ai) | Growing enterprise adoption | llms.txt, factual content, entity consistency |
| **Gemini (Google)** | AI assistant | Growing with Android/Google ecosystem | Same signals as Google AI Overviews |
| **Microsoft Copilot** | AI assistant in Bing/Edge | Moderate | Same signals as Bing optimization |
| **Brave Search Leo** | AI-powered search | Niche but growing | llms.txt, structured data |

### 2.2 Per-Platform Optimization Strategy

#### Google AI Overviews / Gemini

**How AI Overviews work:** Google's AI generates summaries from top-ranking pages. Key ranking factors: content quality, entity recognition, structured data, E-E-A-T signals.

**Sheshaan Optimization:**
- FAQ schema on every commercial and informational page
- HowTo schema on export process page
- Product schema with verified attributes (HS code, origin, certifications)
- Organization schema with verified details (GST, IEC, APEDA, FSSAI, CDB numbers)
- Clear, factual content that directly answers buyer questions
- E-E-A-T signals: certification images, company registration details, physical address

**Content requirements for AI Overviews citation:**
- Direct answers to specific questions (not buried in paragraphs)
- Structured Q&A format where appropriate
- Quantitative data where available (export volumes, port capacities, transit times)
- No contradictory information across pages

#### ChatGPT Search

**How it works:** OpenAI's search feature retrieves and summarizes web content. Prioritizes authoritative sources with clear factual content.

**Sheshaan Optimization:**
- llms.txt with structured entity information
- Consistent NAP (Name, Address, Phone) across all pages
- Clear product descriptions with specifications
- No contradictory information
- Transparent about what the company does and doesn't offer

**Entity consistency requirements:**
- Company name always "Sheshaan Global"
- CEO always "Sana Zeba Bakshi"
- Location always "Pune, Maharashtra, India"
- Certifications always listed consistently (GST, IEC, APEDA, FSSAI, CDB)

#### Perplexity AI

**How it works:** Perplexity uses LLMs to generate answers with source citations. Prioritizes high-authority, well-structured content.

**Sheshaan Optimization:**
- llms.txt with commodity-specific sections
- Per-commodity pages with detailed, citable information
- Clear section headings that Perplexity can cite
- Original data (HS codes, grade specifications, regulatory info)
- Transparent sourcing and attribution

**Content requirements:**
- Specific, citable facts (e.g., "HS Code 100630 for Basmati Rice")
- Grade specifications with numerical parameters (e.g., "grain length >= 6.6mm for 1121 Basmati")
- Regulatory references with specific standard names and numbers

#### Claude (Anthropic)

**How it works:** Claude accesses content via API and web retrieval. Values accuracy, completeness, and well-organized information.

**Sheshaan Optimization:**
- llms.txt with comprehensive entity graph
- Structured, organized content with clear sections
- Factual accuracy (no fabricated statistics)
- Complete coverage of topics (not thin content)
- Clear entity relationships in structured data

#### Microsoft Copilot

**How it works:** Powered by GPT-4 and Bing's index. Uses Bing's web index + OpenAI's model.

**Sheshaan Optimization:**
- Same as Bing SEO + structured data
- FAQ schema for direct answer extraction
- Clear, concise factual statements
- Proper heading hierarchy

#### Brave Search Leo

**How it works:** Brave's AI answer system. Uses its own index plus external sources.

**Sheshaan Optimization:**
- llms.txt
- Standard structured data
- Clear, factual content
- No paywalls or login requirements for content

---

## 3. Answer-Engine Optimization Tactics

### 3.1 Core AEO Principles

**1. Direct Answer Formatting**
Every piece of informational content should answer specific questions directly:

```
Q: What is the minimum order quantity for Basmati Rice?
A: Our minimum order quantity for Basmati Rice (1121, 1509, or Pusa) is 
   1 FCL (Full Container Load), equivalent to approximately 18-20 metric 
   tons for 25kg PP woven bags. We also accept LCL (Less than Container 
   Load) shipments for trial orders.
```

**2. Structured Q&A Blocks**
Use `<dl>`, `<dt>`, `<dd>` or `<h3>` + `<p>` patterns for questions and answers.

**3. Bullet Points for Specifications**
AI engines extract bulleted lists more reliably than paragraphs:

```
• Grade: 1121 Basmati
• Grain length: 6.6mm minimum
• Broken content: < 2%
• Moisture: < 12%
• Packaging: 25kg PP woven bag with BOPP liner
• FCL capacity: ~18 MT per 20ft container
```

**4. Table Format for Comparisons**
AI engines parse HTML tables effectively:

| Grade | Grain Length | Broken % | Best For |
|---|---|---|---|
| 1121 | 6.6mm+ | < 2% | Premium markets |
| 1509 | 6.5mm+ | < 3% | Mid-market |
| Pusa | 6.0mm+ | < 4% | Value segment |

### 3.2 Content Formats That AI Prefers

| Format | AI Extraction Rate | Use Case |
|---|---|---|
| Definition lists (`<dl>`) | High | Glossary, specs |
| Numbered lists (`<ol>`) | High | Step-by-step processes |
| Bulleted lists (`<ul>`) | High | Product features, requirements |
| HTML tables | High | Comparisons, specifications |
| `<h2>` + `<p>` (one question per section) | High | FAQ content |
| Schema.org markup | Highest | Structured data for AI parsing |

### 3.3 Anti-Patterns (Avoid These)

| Anti-Pattern | Problem | Solution |
|---|---|---|
| Walls of text without subheadings | AI cannot parse structured answers | Use `<h2>`/`<h3>` per topic |
| JavaScript-only content | AI crawlers may not execute JS | Render critical content server-side |
| Image-only information | AI cannot read text in images | Add alt text, structured data |
| Contradictory information across pages | AI gets confused | Single source of truth per fact |
| Fabricated statistics | AI citation will be wrong | Use only verified data, qualify estimates |
| Buried information (below fold, in tabs) | AI may not extract | Put key facts in visible content |

---

## 4. FAQ Schema Deployment

### 4.1 Current FAQ Schema Coverage

FAQPage schema is currently deployed on:
- Homepage
- Selected product pages

### 4.2 FAQ Schema Expansion Plan

Every commercial and informational page should have an FAQ section with FAQPage schema. Target 3-5 Q&A pairs minimum per page.

### 4.3 FAQ Templates by Page Type

**Product Page FAQ (e.g., Basmati Rice):**
```json
{
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the minimum order quantity for Basmati Rice?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our minimum order quantity for Basmati Rice is 1 FCL (Full Container Load)..."
      }
    },
    {
      "@type": "Question",
      "name": "What grades of Basmati Rice do you export?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We export 1121 Basmati, 1509 Basmati, and Pusa Basmati..."
      }
    },
    {
      "@type": "Question",
      "name": "What documents come with a Basmati Rice shipment?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Each shipment includes Phytosanitary Certificate, Certificate of Origin..."
      }
    }
  ]
}
```

**Category Page FAQ (e.g., Fresh Vegetables):**
- What fresh vegetables do you export?
- What is the minimum order for fresh produce?
- How do you maintain freshness during shipping?
- What packaging do you use for vegetables?
- Which markets do you export vegetables to?

**Market Page FAQ (e.g., UAE):**
- What Indian products are popular in UAE?
- What are the import requirements for agricultural products in UAE?
- Which Indian port do you ship from to UAE?
- How long does shipping take from India to UAE?
- Do you provide halal certification?

**Informational Page FAQ (e.g., Export Process):**
- How long does the export process take?
- What documents are needed for agricultural export from India?
- How do I verify an Indian agricultural supplier?
- What is FOB vs CIF in agricultural exports?
- How do I get a quotation?

### 4.4 FAQ Best Practices for AI

1. **Write questions as users ask them:** Use natural language, not keywords
2. **Keep answers concise but complete:** 1-3 sentences, then link to detailed page
3. **Avoid ambiguity:** One clear answer per question
4. **Include specific details:** Numbers, names, standards where possible
5. **Don't fabricate:** Only include information that is verified
6. **Update regularly:** Schedule quarterly FAQ reviews

---

## 5. HowTo Schema for Export Process

### 5.1 Current HowTo Schema

The export process page (`/export-process`) currently has HowTo schema covering the main export steps.

### 5.2 HowTo Schema Expansion

Deploy HowTo schema on additional informational pages:

**Page: How to Import from India**
```json
{
  "@type": "HowTo",
  "name": "How to Import Agricultural Products from India",
  "description": "Step-by-step guide for international buyers importing agricultural commodities from India.",
  "step": [
    {
      "@type": "HowToStep",
      "name": "1. Send Your Requirements",
      "text": "Contact Sheshaan Global via our enquiry form or WhatsApp with your product specifications, target quantity, and destination port.",
      "url": "/contact"
    },
    {
      "@type": "HowToStep",
      "name": "2. Receive Quotation",
      "text": "Our team provides a detailed quotation with FOB/CIF pricing, specifications, and lead times within 24-48 hours.",
      "url": "/contact"
    },
    // ... more steps
  ]
}
```

**Additional HowTo pages to create:**
- How to Choose Between FOB and CIF
- How to Verify an Indian Agricultural Supplier
- How to Read a Phytosanitary Certificate
- How to Calculate Container Loading for Agricultural Products

---

## 6. Entity Graph Strategy

### 6.1 Entity Hierarchy

```
Sheshaan Global (Organization)
├── CEO: Sana Zeba Bakshi (Person)
├── Location: Pune, Maharashtra, India (Place)
├── Certifications:
│   ├── GST (GovernmentOrganization)
│   ├── IEC/DGFT (GovernmentOrganization)
│   ├── APEDA (GovernmentOrganization)
│   ├── FSSAI (GovernmentOrganization)
│   └── CDB (GovernmentOrganization)
├── Gateway Ports:
│   ├── Nhava Sheva (JNPT) (Place)
│   ├── Mundra (Place)
│   ├── Chennai (Place)
│   └── Cochin (Place)
├── Product Categories:
│   ├── Fresh Vegetables (Product)
│   │   ├── Fresh Onions (Product)
│   │   ├── Green Chillies (Product)
│   │   └── Other Vegetables
│   ├── Fresh Fruits (Product)
│   │   └── Coconuts (Product)
│   ├── Spices & Herbs (Product)
│   │   ├── Cumin Seeds (Product)
│   │   ├── Turmeric (Product)
│   │   ├── Black Pepper (Product)
│   │   └── Cardamom (Product)
│   ├── Grains & Pulses (Product)
│   │   ├── Basmati Rice (Product)
│   │   ├── Non-Basmati Rice (Product)
│   │   ├── Chickpeas (Product)
│   │   ├── Moong Dal (Product)
│   │   └── Wheat (Product)
│   └── Dry Fruits & Nuts (Product)
│       ├── Cashew Kernels (Product)
│       └── Peanuts (Product)
├── Target Markets:
│   ├── UAE (Country)
│   ├── Saudi Arabia (Country)
│   ├── Qatar (Country)
│   ├── UK (Country)
│   ├── Netherlands (Country)
│   └── ... (17 markets)
└── Services:
    ├── Export Consultation (Service)
    ├── Quality Inspection (Service)
    ├── Documentation (Service)
    └── Logistics (Service)
```

### 6.2 Entity Graph Implementation via JSON-LD

**Organization entity (homepage):**
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.sheshaanglobal.com/#organization",
  "name": "Sheshaan Global",
  "url": "https://www.sheshaanglobal.com",
  "logo": "https://www.sheshaanglobal.com/images/sheshaan/logo.webp",
  "description": "Indian agricultural commodity exporter...",
  "foundingDate": "2022",
  "founder": {
    "@type": "Person",
    "name": "Sana Zeba Bakshi",
    "jobTitle": "CEO"
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Pune",
    "addressRegion": "Maharashtra",
    "addressCountry": "IN"
  },
  "sameAs": [
    "https://www.linkedin.com/company/sheshaanglobal",
    "https://www.tradekey.com/company/sheshaan-global"
  ]
}
```

**Product entity linking:**
```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": "https://www.sheshaanglobal.com/products/grains-pulses/indian-basmati-rice#product",
  "name": "Indian Basmati Rice",
  "brand": {
    "@type": "Brand",
    "name": "Sheshaan Global"
  },
  "manufacturer": {
    "@id": "https://www.sheshaanglobal.com/#organization"
  },
  "category": "Grains & Pulses",
  "additionalProperty": [
    {
      "@type": "PropertyValue",
      "name": "HS Code",
      "value": "100630"
    }
  ]
}
```

### 6.3 Entity Consistency Rules

| Entity | Property | Allowed Values | Enforcement |
|---|---|---|---|
| Organization | Name | "Sheshaan Global" only | Content review |
| Person | CEO name | "Sana Zeba Bakshi" only | Content review |
| Place | HQ city | "Pune" only | Content review |
| Certifications | List | GST, IEC, APEDA, FSSAI, CDB | Schema validation |
| Gateway Ports | Names | Nhava Sheva, Mundra, Chennai, Cochin | Content review |
| Product categories | Names | 5 canonical categories | Schema validation |

---

## 7. Content Requirements for AI Citation

### 7.1 What AI Platforms Look For

**Google AI Overviews:**
- Factual accuracy matching authoritative sources
- E-E-A-T signals (certifications, company details)
- Direct answers to common queries
- Structured data support

**ChatGPT Search:**
- Clear, factual statements
- Consistent entity information
- Authoritative source reputation
- No contradictory claims

**Perplexity:**
- Specific, citable facts
- Original data not found elsewhere
- Clear attribution to sources
- Structured entity information

### 7.2 Content Structure for AI Extraction

**Recommended structure for informational content:**

```html
<article>
  <h1>Basmati Rice Grades: 1121 vs 1509 vs Pusa</h1>
  
  <section>
    <h2>What is 1121 Basmati Rice?</h2>
    <p>1121 Basmati is the premium grade of Indian basmati rice, 
    characterized by extra-long grain length (minimum 6.6mm when cooked), 
    high elongation ratio (2.5x+), and low broken content. It is the 
    most exported basmati variety from India, commanding the highest 
    market price among basmati grades.</p>
    <!-- AI extracts this as a direct definition -->
  </section>
  
  <section>
    <h2>Grade Comparison Table</h2>
    <table>
      <!-- AI parses this table for comparison -->
    </table>
  </section>
  
  <section>
    <h2>Which Grade Should You Choose?</h2>
    <h3>Choose 1121 if...</h3>
    <ul>
      <li>Your market demands premium positioning</li>
      <li>Budget allows for higher procurement cost</li>
    </ul>
    <!-- AI extracts these as conditional recommendations -->
  </section>
  
  <section>
    <h2>Frequently Asked Questions</h2>
    <!-- FAQ schema embedded here -->
  </section>
</article>
```

### 7.3 Citation-Friendly Content Patterns

| Pattern | Example | AI Benefit |
|---|---|---|
| **Definition + context** | "1121 Basmati is a premium Indian rice variety (HS Code: 100630) known for..." | AI can define and cite |
| **Comparative tables** | "1121 vs 1509 vs Pusa" table with specs | AI can compare and recommend |
| **Step-by-step lists** | "How to import from India: 1) Send RFQ, 2) Get quotation..." | AI can summarize process |
| **Specification blocks** | "Grade 1121: grain length 6.6mm+, broken <2%, moisture <12%" | AI can extract specs |
| **Regulatory references** | "Per APEDA guidelines, export registration requires..." | AI can cite regulation |
| **Statistical statements** | "India exported X metric tons of basmati rice in FY2024-25" | AI can reference data |

---

## 8. Measurement Protocol

### 8.1 AI Visibility Metrics

| Metric | Measurement Method | Tool | Frequency |
|---|---|---|---|
| **AI citation rate** | Manual search: query target keywords in Google AI Overviews, Perplexity, ChatGPT Search, Brave Search. Check if Sheshaan is cited. | Manual / Custom tracking | Weekly |
| **AI overview presence** | For target keywords, check if AI Overview appears and whether Sheshaan is among sources | Manual / SEMrush / Ahrefs | Weekly |
| **FAQ rich result appearance** | Search for target queries; check for FAQ rich results in SERP | GSC Performance report | Weekly |
| **llms.txt crawl rate** | Check server logs for OAI-SearchBot, PerplexityBot, ClaudeBot, ChatGPT-User requests | Cloudflare Analytics / server logs | Monthly |
| **Structured data impressions** | GSC Rich Results report | Google Search Console | Weekly |
| **Entity consistency score** | Audit NAP consistency across all pages | Custom script | Monthly |

### 8.2 AI Crawler Log Monitoring

Monitor these user agents in server/Cloudflare logs:

| AI Crawler | User-Agent String | Expected Behavior |
|---|---|---|
| OAI-SearchBot | `OAI-SearchBot/+` | Should crawl all public pages |
| PerplexityBot | `PerplexityBot` | Should crawl product and informational pages |
| ClaudeBot | `ClaudeBot` | Should crawl llms.txt, product pages |
| ChatGPT-User | `ChatGPT-User` | Should crawl public content |
| Google-Extended | `Google-Extended` | Should crawl all pages (same as Googlebot) |

**Crawl frequency targets:**
- Homepage: Daily
- Product pages: Weekly
- Informational content: Bi-weekly
- llms.txt: Weekly (after each update)

### 8.3 AI Visibility Dashboard

Create a tracking dashboard with:

1. **Citation Tracker:** Spreadsheet tracking which queries cite Sheshaan in AI overviews
2. **Platform Matrix:** Per-platform citation rate
3. **Keyword Coverage:** % of target keywords with AI overview presence
4. **llms.txt Crawl Log:** Track when AI crawlers last accessed llms.txt
5. **Structured Data Health:** % of pages with valid schema

---

## 9. Implementation Checklist

### 9.1 Immediate (Week 1-2)

- [ ] Verify all AI crawlers can access the site (robots.txt check)
- [ ] Ensure llms.txt is accessible at `/llms.txt`
- [ ] Add Product schema to top 10 product pages
- [ ] Add AboutPage and ContactPage schema
- [ ] Deploy FAQPage schema on homepage
- [ ] Validate all JSON-LD with Rich Results Test
- [ ] Verify llms.txt content is current and comprehensive

### 9.2 Short-term (Month 1-2)

- [ ] Deploy Product schema on all 49 product pages
- [ ] Add FAQ sections to all product pages (3-5 Q&A each)
- [ ] Add FAQ schema to market pages
- [ ] Add HowTo schema to export process page (enhanced)
- [ ] Create "How to Import from India" HowTo page
- [ ] Ensure entity consistency (company name, CEO, address, certifications)
- [ ] Add publication dates to all informational content
- [ ] Create content in Arabic for GCC market pages

### 9.3 Medium-term (Months 3-4)

- [ ] Publish 4-6 buyer guides with Q&A format
- [ ] Add HowTo schema to container loading calculator
- [ ] Implement HowTo for quality inspection process
- [ ] Create entity graph visualization for internal reference
- [ ] Set up AI citation tracking dashboard
- [ ] Start monitoring AI crawler logs
- [ ] Expand llms.txt with seasonal data and market intelligence

### 9.4 Ongoing

- [ ] Weekly: Check AI citation in target queries
- [ ] Weekly: Monitor AI crawler log activity
- [ ] Monthly: Review and update FAQ content
- [ ] Monthly: Validate structured data
- [ ] Quarterly: Review llms.txt and update
- [ ] Quarterly: Audit entity consistency across all pages
- [ ] Quarterly: Expand FAQ coverage to new pages

---

## Appendix A: llms.txt Content Audit

**Current coverage:**
- Company overview with founding date, CEO, location, certifications
- 49-commodity listing with HS codes
- Gateway ports
- Target markets
- Product categories
- Contact information

**Recommended additions:**
- Export process steps
- Quality control parameters per product
- Packaging specifications per product
- Minimum order quantities
- Lead time estimates
- Market-specific regulations
- Seasonal availability
- Container loading capacities
- Price range context (without specific quotes)

---

## Appendix B: AI Platform URL Reference

| Platform | Direct URL for Testing |
|---|---|
| Google Rich Results Test | https://search.google.com/test/rich-results |
| Google AI Overviews | Search in Google.com (not directly testable) |
| Perplexity | https://perplexity.ai |
| ChatGPT | https://chat.openai.com |
| Brave Search | https://search.brave.com |
| Bing Copilot | https://copilot.microsoft.com |

---

*GEO/AEO strategy for Sheshaan Global. AI search landscape evolves rapidly — review quarterly.*
