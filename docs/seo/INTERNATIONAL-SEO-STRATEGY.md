# International SEO Strategy — Sheshaan Global

**Domain:** https://www.sheshaanglobal.com  
**Strategy Date:** 2026-12-09  
**Current hreflang:** `en` (primary), `ar`, `fr`, `ru`  
**Target:** 17+ international markets across 5 regions

---

## Table of Contents

1. [Current hreflang Implementation](#1-current-hreflang-implementation)
2. [Target Market Deep Dives](#2-target-market-deep-dives)
3. [hreflang Expansion Plan](#3-hreflang-expansion-plan)
4. [Market-Specific Page Architecture](#4-market-specific-page-architecture)
5. [Local Citation Opportunities](#5-local-citation-opportunities)
6. [Regional Keyword Variations](#6-regional-keyword-variations)
7. [Implementation Checklist](#7-implementation-checklist)

---

## 1. Current hreflang Implementation

### 1.1 Current State

Sheshaan Global currently implements hreflang for three locales beyond English:

| hreflang | URL | Status | Notes |
|---|---|---|---|
| `en` | `https://www.sheshaanglobal.com` | Implemented | Primary language, default fallback |
| `x-default` | `https://www.sheshaanglobal.com` | Implemented | Fallback for unspecified languages |
| `ar` | `https://www.sheshaanglobal.com/ar` | Implemented | Arabic homepage |
| `fr` | `https://www.sheshaanglobal.com/fr` | Implemented | French homepage |
| `ru` | `https://www.sheshaanglobal.com/ru` | Implemented | Russian homepage |

### 1.2 hreflang Scoping

The hreflang annotations are scoped to the homepage (`src/routes/index.tsx`) with reciprocal references from localized homepages (`src/routes/$locale.tsx`). This means:

- Non-homepage routes (e.g., `/products/...`, `/markets/...`) do NOT carry hreflang alternates.
- This is correct behavior: hreflang should only appear on URLs that have translated equivalents.
- Users arriving at `/products/fresh-onions` from an Arabic search see the English page — which is acceptable since translated product pages don't exist yet.

### 1.3 hreflang Technical Requirements

- All hreflang URLs must return 200 (not 301/302)
- Self-referencing canonical must be present on each hreflang page
- x-default should point to the primary (English) version
- All alternates must be reciprocal (A links to B, B links to A)

### 1.4 Validation

Test hreflang implementation using:
- Google Search Console: International Targeting report
- ahrefs Site Audit: hreflang validation
- Merkle hreflang tester: https://technicalseo.com/tools/hreflang/

---

## 2. Target Market Deep Dives

### 2.1 Middle East

#### United Arab Emirates (UAE)

| Attribute | Details |
|---|---|
| **Language** | Arabic (primary), English (business lingua franca) |
| **Search behavior** | Google dominates (~95%). Arabic queries for product discovery, English for B2B procurement. Heavy mobile usage. |
| **Preferred products** | Basmati rice (all grades), fresh onions, green chillies, coconuts, spices, pulses, dates |
| **Import regulations** | UAE MoIAT compliance, ESMA food safety standards, halal certification preferred, MRL compliance (adopts Codex Alimentarius) |
| **Competitor presence** | High — Pakistan, Iran, Egypt, and other Indian exporters compete actively |
| **Market entry strategy** | Arabic landing pages, halal certification highlighting, FOB Jebel Ali / CIF Dubai corridor pages |

#### Saudi Arabia

| Attribute | Details |
|---|---|
| **Language** | Arabic |
| **Search behavior** | Google Saudi dominates. Arabic for initial discovery, English for technical specs. |
| **Preferred products** | Basmati rice, fresh onions, spices, pulses, maize, wheat |
| **Import regulations** | SFDA (Saudi Food and Drug Authority) compliance, SASO standards, halal certification mandatory, MRL requirements |
| **Competitor presence** | High — Pakistan (rice), Sudan (onions), various African exporters |
| **Market entry strategy** | SFDA compliance documentation page, halal certification showcase, Jeddah Islamic Port corridor |

#### Qatar

| Attribute | Details |
|---|---|
| **Language** | Arabic, English |
| **Search behavior** | Google Qatar. English widely used in business. |
| **Preferred products** | Basmati rice, fresh vegetables, spices, dates, frozen products |
| **Import regulations** | MOMH compliance, halal certification, MRL adherence |
| **Competitor presence** | Medium — India is primary rice supplier |
| **Market entry strategy** | Hamad Port corridor page, combined FCL services for small order buyers |

#### Oman

| Attribute | Details |
|---|---|
| **Language** | Arabic, English |
| **Search behavior** | Google Oman. English widely accepted in business. |
| **Preferred products** | Basmati rice, spices, pulses, fresh produce |
| **Import regulations** | Ministry of Agriculture compliance, MRL standards |
| **Competitor presence** | Medium |
| **Market entry strategy** | Salalah Port corridor, emphasize reliability and consistent quality |

#### Kuwait

| Attribute | Details |
|---|---|
| **Language** | Arabic, English |
| **Search behavior** | Google Kuwait. Strong mobile commerce. |
| **Preferred products** | Basmati rice, spices, pulses, fresh produce |
| **Import regulations** | PAAAF compliance, halal certification |
| **Competitor presence** | High for rice |
| **Market entry strategy** | Shuwaikh Port corridor |

#### Bahrain

| Attribute | Details |
|---|---|
| **Language** | Arabic, English |
| **Search behavior** | Google Bahrain. Compact market with high per-capita imports. |
| **Preferred products** | Basmati rice, spices, pulses |
| **Import regulations** | MOA compliance, MRL standards |
| **Competitor presence** | Medium |
| **Market entry strategy** | Smaller order FOB options, Khalifa Bin Salman Port corridor |

### 2.2 Africa

#### Kenya

| Attribute | Details |
|---|---|
| **Language** | English, Swahili |
| **Search behavior** | Google Kenya dominates. English for business. Mobile-first. |
| **Preferred products** | Non-basmati rice (IR64, Sona Masoori), pulses, wheat, maize |
| **Import regulations** | KEBS (Kenya Bureau of Standards), MRL compliance, KRA customs |
| **Competitor presence** | Pakistan (rice), India (pulses), Vietnam (rice) |
| **Market entry strategy** | Mombasa Port corridor, KEBS compliance documentation, competitive pricing for non-basmati |

#### Tanzania

| Attribute | Details |
|---|---|
| **Language** | English, Swahili |
| **Search behavior** | Google Tanzania. English for trade. |
| **Preferred products** | Non-basmati rice, pulses, wheat, sugar |
| **Import regulations** | TBS (Tanzania Bureau of Standards) compliance |
| **Competitor presence** | Pakistan, India, Brazil |
| **Market entry strategy** | Dar es Salaam Port corridor |

#### Nigeria

| Attribute | Details |
|---|---|
| **Language** | English |
| **Search behavior** | Google Nigeria. English for trade. Strong social commerce. |
| **Preferred products** | Non-basmati rice, palm oil (not applicable), wheat, pulses |
| **Import regulations** | NAFDAC compliance, SON certification, MRL standards |
| **Competitor presence** | Thailand (rice), India (rice, pulses) |
| **Market entry strategy** | NAFDAC-registered products only, Lagos/Tin Can Island Port corridor |

#### South Africa

| Attribute | Details |
|---|---|
| **Language** | English (business), Afrikaans, Zulu |
| **Search behavior** | Google South Africa. English for trade. |
| **Preferred products** | Basmati rice, spices, cashew kernels, pulses |
| **Import regulations** | DAFF compliance, MRL standards (strict EU-aligned), import permits |
| **Competitor presence** | India (strong in rice/spices), Thailand |
| **Market entry strategy** | Durban Port corridor, strict quality documentation, MRL compliance emphasis |

### 2.3 Europe

#### United Kingdom

| Attribute | Details |
|---|---|
| **Language** | English |
| **Search behavior** | Google UK. English. Strong B2B procurement online. |
| **Preferred products** | Basmati rice, spices (ETO-free), cashew kernels, pulses, organic-certified products |
| **Import regulations** | UK REACH, food standards (UK version of EU), MRL compliance |
| **Competitor presence** | India (strong), Pakistan, Thailand |
| **Market entry strategy** | Felixstowe/Tilbury Port corridor, emphasize ETO-free sterilization, organic certification options |

#### Netherlands

| Attribute | Details |
|---|---|
| **Language** | Dutch, English |
| **Search behavior** | Google Netherlands. Dutch for local, English for B2B. Rotterdam is major EU entry point. |
| **Preferred products** | Basmati rice, spices, cashew kernels, sesame, pulses |
| **Import regulations** | EU MRL compliance, TRACES system, EU organic certification |
| **Competitor presence** | India (strong), Vietnam, Thailand |
| **Market entry strategy** | Rotterdam Port corridor, EU compliance documentation, Rotterdam as distribution hub for EU |

#### Germany

| Attribute | Details |
|---|---|
| **Language** | German, English |
| **Search behavior** | Google Germany. German for procurement, English for international suppliers. |
| **Preferred products** | Organic spices, basmati rice, cashew kernels, pulses |
| **Import regulations** | EU MRL, organic certification (EU organic logo), strict food safety |
| **Competitor presence** | India (spices), various African countries |
| **Market entry strategy** | Hamburg/Bremerhaven Port corridor, EU organic certification emphasis |

#### France

| Attribute | Details |
|---|---|
| **Language** | French, English |
| **Search behavior** | Google France. French for local suppliers, English for international sourcing. |
| **Preferred products** | Basmati rice, spices, cashew kernels |
| **Import regulations** | EU standards, DGCCRF compliance, MRL |
| **Competitor presence** | India (spices), Madagascar (vanilla) |
| **Market entry strategy** | Le Havre/Fos Port corridor, French-language product documentation |

### 2.4 South & Southeast Asia

#### Bangladesh

| Attribute | Details |
|---|---|
| **Language** | Bengali, English (business) |
| **Search behavior** | Google Bangladesh. Bengali for local, English for procurement. |
| **Preferred products** | Non-basmati rice, wheat, maize, pulses, onions |
| **Import regulations** | BSTI compliance, MRL standards |
| **Competitor presence** | India (dominant for rice), Myanmar (rice) |
| **Market entry strategy** | Chattogram/Mongla Port corridor, competitive pricing for bulk staple commodities |

#### Vietnam

| Attribute | Details |
|---|---|
| **Language** | Vietnamese, English (business) |
| **Search behavior** | Google Vietnam. Vietnamese for local, English for international. |
| **Preferred products** | Spices (cumin, coriander), pulses, maize (for animal feed) |
| **Import regulations** | MARD compliance, MRL standards |
| **Competitor presence** | India (spices), China |
| **Market entry strategy** | Ho Chi Minh City / Hai Phong Port corridor, emphasize quality for re-export |

#### Malaysia

| Attribute | Details |
|---|---|
| **Language** | Malay, English, Mandarin |
| **Search behavior** | Google Malaysia. English widely used in trade. |
| **Preferred products** | Basmati rice, spices, pulses, coconuts |
| **Import regulations** | NPCD compliance, MRL standards, halal certification preferred |
| **Competitor presence** | Thailand (rice), India (spices, rice) |
| **Market entry strategy** | Port Klang corridor, halal certification for Muslim-majority segments |

#### Singapore

| Attribute | Details |
|---|---|
| **Language** | English (official), Mandarin, Malay, Tamil |
| **Search behavior** | Google Singapore. English dominant for trade. |
| **Preferred products** | Basmati rice, spices, cashew kernels, specialty products |
| **Import regulations** | SFA compliance, stringent MRL, organic certification valued |
| **Competitor presence** | India (strong), Vietnam, Thailand |
| **Market entry strategy** | PSA Singapore Port corridor, re-export hub positioning |

### 2.5 Americas

#### United States

| Attribute | Details |
|---|---|
| **Language** | English, Spanish |
| **Search behavior** | Google US. English for procurement. |
| **Preferred products** | Steam-sterilized spices, cumin, coriander, cashew kernels, basmati rice, makhana |
| **Import regulations** | FDA compliance, FSMA, MRL (US-specific tolerances), organic certification (USDA) |
| **Competitor presence** | India (spices), Mexico, Central America |
| **Market entry strategy** | Los Angeles / New York / Houston Port corridors, ETO-free sterilization documentation, USDA organic options |

#### Canada

| Attribute | Details |
|---|---|
| **Language** | English, French |
| **Search behavior** | Google Canada. English/French for procurement. |
| **Preferred products** | Basmati rice, spices, pulses, cashew kernels |
| **Import regulations** | CFIA compliance, MRL standards, organic certification (Canada Organic) |
| **Competitor presence** | India (strong), USA |
| **Market entry strategy** | Vancouver / Montreal Port corridors, bilingual documentation where possible |

### 2.6 Russia / CIS

#### Russia

| Attribute | Details |
|---|---|
| **Language** | Russian |
| **Search behavior** | Yandex dominant (~60%), Google (~35%). Russian for all business communication. |
| **Preferred products** | Spices, pulses, rice, nuts, dried fruits |
| **Import regulations** | Rosselkhoznadzor compliance, EAC certification, MRL standards |
| **Competitor presence** | Kazakhstan, Uzbekistan, China |
| **Market entry strategy** | Russian-language product pages, EAC certification documentation, Vladivostok/St. Petersburg corridor info |

---

## 3. hreflang Expansion Plan

### 3.1 Current Scope vs. Target

| Phase | Locales | Markets Served | Pages Required |
|---|---|---|---|
| **Current** | en, ar, fr, ru | Global (EN), GCC (AR), Francophone (FR), Russia (RU) | 4 homepage translations |
| **Phase 1 (Months 1-2)** | Add `ar-SA` (Saudi-specific Arabic) | Saudi Arabia | 1-2 market pages |
| **Phase 2 (Months 3-4)** | Add `en-GB` (UK English), `en-AE` (UAE English) | UK, UAE | 5-10 pages each |
| **Phase 3 (Months 5-6)** | Add `en-KE` (Kenya), `en-ZA` (South Africa), `en-NG` (Nigeria) | African markets | 5-10 pages each |
| **Phase 4 (Months 7-9)** | Add `de-DE` (German), `fr-FR` (French), `nl-NL` (Dutch) | EU markets | 5-10 pages each |
| **Phase 5 (Months 10-12)** | Add `bn-BD` (Bengali), `vi-VN` (Vietnamese), `ms-MY` (Malay), `ru-RU` (full Russian) | South/Southeast Asia | 5-10 pages each |

### 3.2 hreflang Implementation Strategy

**Approach A: Language + Region combinations (Recommended)**

```
hreflang="en" → / (global English)
hreflang="en-GB" → /en-gb (UK-specific)
hreflang="en-AE" → /en-ae (UAE English)
hreflang="ar" → /ar (general Arabic)
hreflang="ar-SA" → /ar-sa (Saudi-specific)
hreflang="fr" → /fr (general French)
hreflang="fr-FR" → /fr-fr (France-specific)
hreflang="ru" → /ru (general Russian)
hreflang="x-default" → /
```

**Approach B: Market-specific product pages**

For high-value corridors, create localized product pages:

```
/en/products/fresh-onions (global English)
/en-ae/products/fresh-onions (UAE-focused with Dirham pricing context)
/ar/products/fresh-onions (Arabic version)
```

### 3.3 hreflang Technical Checklist

- [ ] Each locale page has `<html lang="...">` matching its hreflang code
- [ ] Each locale page has self-referencing canonical
- [ ] Each locale page includes all alternate hreflang links
- [ ] No hreflang on non-translated pages
- [ ] x-default on all locale pages
- [ ] Hreflang links return 200 (no redirects)
- [ ] No conflicting canonical tags on hreflang pages
- [ ] Test with Google Search Console International Targeting

---

## 4. Market-Specific Page Architecture

### 4.1 Page Hierarchy per Market

For each target market, create the following page structure:

```
/products/[product]/export-to/[region]
    └── This is the primary corridor page
```

**Example for UAE market:**
```
/products/fresh-vegetables/fresh-onion-exporter-india/export-to/uae
/products/fresh-vegetables/green-chillies-exporter-india/export-to/uae
/products/grains-pulses/indian-basmati-rice/export-to/uae
/products/spices-herbs/black-pepper-exporter-india/export-to/uae
/products/spices-herbs/cardamom-exporter-india/export-to/uae
/products/dry-fruits-nuts/cashew-exporter-india/export-to/uae
/products/fresh-fruits/coconut-exporter-india/export-to/uae
/products/grains-pulses/yellow-maize-corn-exporter-india/export-to/uae
```

**Market hub page (intermediate):**
```
/markets/export-to-uae
    └── Links to all product corridors for UAE
    └── UAE-specific import info, regulations, port details
```

### 4.2 Market Hub Page Content Template

Each market hub page should include:

1. **Market overview** (100-200 words): Key import statistics, trade relationship with India
2. **Product availability table**: Which Sheshaan products are exported to this market
3. **Gateway port**: Which Indian port serves this market (Nhava Sheva, Mundra, Chennai, Cochin)
4. **Transit time**: Estimated shipping duration
5. **Regulatory requirements**: Key import regulations for this market
6. **Incoterm support**: FOB, CIF, CFR availability
7. **FAQ section**: Market-specific questions
8. **Internal links**: All product corridor pages for this market
9. **Schema:** BreadcrumbList + FAQPage (market-specific questions)

### 4.3 Priority Markets for Dedicated Pages

| Market | Priority | Reason | Pages Needed |
|---|---|---|---|
| UAE | Highest | Largest Indian agri export market, high-value products | Market hub + 9 product corridors |
| Saudi Arabia | Highest | Second largest market, strong rice/spice demand | Market hub + 8 product corridors |
| Bangladesh | High | Geographic proximity, bulk staple demand | Market hub + 6 product corridors |
| UK | High | Established market, premium product demand | Market hub + 7 product corridors |
| Netherlands | High | EU entry point, re-export hub | Market hub + 6 product corridors |
| Malaysia | High | ASEAN hub, rice/spice demand | Market hub + 6 product corridors |
| Singapore | Medium | Re-export hub, premium segment | Market hub + 5 product corridors |
| Qatar | Medium | High per-capita import demand | Market hub + 6 product corridors |
| Oman | Medium | Growing market | Market hub + 5 product corridors |
| Kenya | Medium | Largest East African market | Market hub + 5 product corridors |
| USA | Medium | High-value specialty products | Market hub + 7 product corridors |
| Germany | Medium | EU premium market | Market hub + 5 product corridors |
| Vietnam | Medium | Spice/feed demand | Market hub + 4 product corridors |
| South Africa | Medium | African gateway | Market hub + 5 product corridors |
| Tanzania | Low-medium | Emerging market | Market hub + 4 product corridors |
| Nigeria | Low-medium | Large population, growing demand | Market hub + 4 product corridors |
| Kuwait | Low | Small market | Market hub + 4 product corridors |
| Bahrain | Low | Small market | Market hub + 3 product corridors |
| Canada | Low | Smaller market | Market hub + 5 product corridors |
| Russia | Low | Emerging | Market hub + 5 product corridors |

---

## 5. Local Citation Opportunities

### 5.1 Government Trade Portals

| Portal | Country | Opportunity | Action |
|---|---|---|---|
| **APEDA Exporter Directory** | India | High-authority backlink, credibility signal | Register and maintain profile |
| **FIEO / Indian Trade Portal** | India | Authority backlink, trade matchmaking | Membership and profile |
| **Spices Board India Exporters List** | India | Spice category authority | Apply for listing if eligible |
| **CDB Registered Exporters** | India | Coconut category authority | Maintain CDB registration and listing |
| **FSSAI Importer/Exporter Portal** | India | Food safety credibility | List verified FSSAI number |
| **UAE MOIAT Supplier Database** | UAE | Local credibility | Register as approved supplier |
| **Saudi SFDA Approved Suppliers** | Saudi Arabia | Market authority | Apply for SFDA listing |
| **Kenya KEBS Importer Registry** | Kenya | Market entry credibility | Register for KEBS compliance |
| **UK DEFRA Food Importer Register** | UK | EU market credibility | Maintain UK food supplier registration |

### 5.2 International Trade Directories

| Directory | Relevance | Link Type | Status |
|---|---|---|---|
| **TradeKey** | Global B2B | Profile + product listings | Existing — verify/update |
| **ExportersIndia** | Global B2B | Profile listing | To create |
| **Go4WorldBusiness** | Global B2B | Profile + RFQ responses | To create |
| **eWorldTrade** | Global B2B | Profile listing | To evaluate |
| **EC21** | Global B2B | Profile listing | To evaluate |
| **FoodExport.org (USDA)** | USA market | Buyer matchmaking | To register |
| **FICCI India Trade Portal** | Global | Directory listing | To evaluate |
| **CII Trade Portal** | Global | Directory listing | To evaluate |
| **GCC Trade Directories** | Middle East | Local directory listings | To research per country |

### 5.3 Industry Associations

| Association | Membership Type | Value |
|---|---|---|
| **FIEO (Federation of Indian Export Organisations)** | Full membership | Authority backlink, trade shows, government liaison |
| **APEDA** | RCMC holder | Regulatory compliance, market intelligence, directory listing |
| **FIASCI / FIASCI** | Spice-specific (if eligible) | Spice industry authority |
| **CII (Confederation of Indian Industry)** | Corporate membership | Network, events, thought leadership |
| **FICCI** | Corporate membership | Policy advocacy, trade missions |
| **ICC India** | Corporate membership | International trade standards |
| **GCCA (Gulf Cooperation Council trade bodies)** | Per-market membership | GCC market access |

### 5.4 Trade Show Digital Footprints

| Exhibition | Location | Digital Value |
|---|---|---|
| **Gulfood** | Dubai | Exhibitor directory backlink, press coverage, buyer engagement |
| **Anuga** | Cologne, Germany | EU market authority, media coverage, backlinks |
| **SIAL** | Paris / various | EU/France market presence |
| **SIAL India** | Mumbai | Domestic authority |
| **India International Trade Fair** | New Delhi | Domestic exposure, government engagement |
| **APEDA / Spices Board exhibitions** | Various | Industry authority |

---

## 6. Regional Keyword Variations

### 6.1 GCC Markets (Arabic + English)

| Market | Arabic Keyword | English Keyword | Target URL |
|---|---|---|---|
| UAE | مصدر المنتجات الزراعية الهندية | Indian agricultural exporter to UAE | `/markets/export-to-uae` |
| Saudi Arabia | مصدر الخضروات من الهند | Fresh vegetables exporter to Saudi | `/markets/export-to-saudi-arabia` |
| Qatar | مورد البصل الهندي | Indian onion supplier Qatar | `/products/fresh-vegetables/fresh-onion-exporter-india/export-to/qatar` |
| Oman | مصدر التوابل الهندية | Indian spices exporter Oman | `/markets/export-to-oman` |
| Kuwait | مورد الأرز الهندي | Indian rice exporter Kuwait | `/products/grains-pulses/indian-basmati-rice/export-to/kuwait` |
| Bahrain | مصدر النخيل الهندي | Coconut exporter to Bahrain | `/products/fresh-fruits/coconut-exporter-india/export-to/bahrain` |

### 6.2 African Markets (English)

| Market | Keyword | Target URL |
|---|---|---|
| Kenya | Indian rice exporter Kenya | `/products/grains-pulses/indian-basmati-rice/export-to/kenya` |
| Tanzania | Pulses exporter to Tanzania | `/products/grains-pulses/kabuli-chickpeas-exporter-india/export-to/tanzania` |
| Nigeria | Agricultural exporter to Nigeria | `/markets/export-to-nigeria` |
| South Africa | Indian spice exporter South Africa | `/products/spices-herbs/black-pepper-exporter-india/export-to/south-africa` |
| Bangladesh | Indian onion exporter Bangladesh | `/products/fresh-vegetables/fresh-onion-exporter-india/export-to/bangladesh` |

### 6.3 European Markets (English + Local Language)

| Market | English Keyword | Local Language Keyword | Target URL |
|---|---|---|---|
| UK | Basmati rice exporter to UK | Basmati rice exporter UK | `/products/grains-pulses/indian-basmati-rice/export-to/uk` |
| Netherlands | Spices exporter to Netherlands | Specerijen exporter India NL | `/products/spices-herbs/export-to-netherlands` |
| Germany | Cashew kernels exporter Germany | Cashew-Kerne Exporteur Indien DE | `/products/dry-fruits-nuts/cashew-exporter-india/export-to/germany` |
| France | Agricultural exporter to France | Exportateur agricole Inde FR | `/fr/marches/exportation-france` |

### 6.4 Southeast Asian Markets (English + Local)

| Market | English Keyword | Local Language Keyword | Target URL |
|---|---|---|---|
| Vietnam | Indian spices exporter Vietnam | Nhà cung cấp gia vị Ấn Độ VN | `/products/spices-herbs/export-to/vietnam` |
| Malaysia | Coconut exporter to Malaysia | Eksportor kelapa ke Malaysia | `/products/fresh-fruits/coconut-exporter-india/export-to/malaysia` |
| Singapore | Basmati rice exporter Singapore | Basmati rice supplier SG | `/products/grains-pulses/indian-basmati-rice/export-to/singapore` |
| Bangladesh | Indian maize exporter Bangladesh | भारतीय मक्का निर्यातक बांगलादेश | `/products/grains-pulses/yellow-maize-corn-exporter-india/export-to/bangladesh` |

### 6.5 American Markets (English + French)

| Market | English Keyword | French Keyword | Target URL |
|---|---|---|---|
| USA | Cashew kernels exporter USA | Noix de cajou exportateur USA | `/products/dry-fruits-nuts/cashew-exporter-india/export-to/usa` |
| Canada | Basmati rice exporter Canada | Riz basmati exportateur Canada | `/products/grains-pulses/indian-basmati-rice/export-to/canada` |
| Canada (French) | Basmati rice exporter Canada | Exportateur de riz basmati Inde CA | `/fr/marches/exportation-canada` |

---

## 7. Implementation Checklist

### 7.1 hreflang Implementation

- [ ] Verify current hreflang (en, ar, fr, ru) is correct and reciprocal
- [ ] Add hreflang validation to `seo:audit` script
- [ ] Create locale-specific directory structure (`/ar/`, `/fr/`, `/ru/`)
- [ ] Plan locale expansion timeline (ar-SA, en-AE, en-GB, etc.)
- [ ] Set up Google Search Console International Targeting monitoring

### 7.2 Market Page Creation

- [ ] Create market hub pages for top 10 priority markets
- [ ] Create product corridor pages for top 5 markets (UAE, Saudi, UK, Netherlands, Bangladesh)
- [ ] Add BreadcrumbList + FAQPage schema to each market page
- [ ] Ensure internal linking from product pages to corridor pages
- [ ] Add market-specific meta descriptions and titles

### 7.3 Content Localization

- [ ] Translate key product descriptions to Arabic (for GCC market pages)
- [ ] Create Arabic FAQ content for common GCC buyer questions
- [ ] Adapt packaging/shipping descriptions per market (port names, transit times)
- [ ] Research and document market-specific import regulations

### 7.4 Citation Building

- [ ] APEDA directory listing (verify and optimize)
- [ ] FIEO membership application
- [ ] CDB registered exporter listing
- [ ] TradeKey profile optimization
- [ ] Create ExportersIndia profile
- [ ] Register with FICCI/CII trade portals
- [ ] Apply for Spices Board listing (if eligible)
- [ ] Research country-specific government supplier databases

### 7.5 Monitoring

- [ ] Set up GSC International Targeting monitoring
- [ ] Track hreflang errors in GSC
- [ ] Monitor rankings for market-specific keywords per region
- [ ] Track organic traffic by country in GA4
- [ ] Quarterly review of market page performance
- [ ] A/B test market-specific landing page variants

---

## Appendix A: Gateway Port Reference

| Port | Location | Markets Served | Transit Time Range |
|---|---|---|---|
| **Nhava Sheva (JNPT)** | Mumbai, Maharashtra | UAE, Saudi, Qatar, Oman, Europe (via Suez), East Africa | 3-7 days (GCC), 25-35 days (Europe) |
| **Mundra** | Gujarat | UAE, Saudi, Qatar, East Africa (faster than Nhava Sheva for west coast) | 3-5 days (GCC), 20-28 days (East Africa) |
| **Chennai** | Tamil Nadu | Southeast Asia (Malaysia, Singapore, Vietnam, Bangladesh), East Africa | 5-10 days (SE Asia), 15-25 days (East Africa) |
| **Cochin** | Kerala | Middle East, Europe (via Suez), Southeast Asia | 5-8 days (GCC), 25-35 days (Europe) |

---

## Appendix B: Key Regulatory References per Market

| Market | Primary Authority | Key Requirement | Sheshaan Certification |
|---|---|---|---|
| UAE | MoIAT / ESMA | Food safety registration, MRL compliance | FSSAI, APEDA |
| Saudi Arabia | SFDA | SFDA registration, halal certification, SASO standards | FSSAI, APEDA |
| Qatar | MOMH | Food import permit, MRL | FSSAI, APEDA |
| UK | DEFRA / FSA | UK food standards, MRL | FSSAI |
| EU (Netherlands/Germany) | EFSA / national agencies | EU MRL, TRACES, organic certification | FSSAI, APEDA |
| Kenya | KEBS | Standards compliance, import permit | FSSAI, APEDA |
| USA | FDA / FSMA | FDA registration, MRL, organic (USDA) | FSSAI, APEDA |
| Bangladesh | BSTI | Standards compliance | FSSAI, APEDA |
| Singapore | SFA | Food safety, MRL | FSSAI |

---

*Strategy document for Sheshaan Global international SEO expansion. Next review: 2027-03-09.*
