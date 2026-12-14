# Sheshaan Global — Continuous Improvement History

## Iteration 1 — About Us Corporate Due-Diligence Redevelopment
- Redeveloped `/about` with centralized company configuration (`src/lib/company.ts`), Sheshaan Global logo in the hero, corporate profile & due-diligence card, Mission/Vision/Values, Leadership & Governance, 8-category live portfolio, interactive India sourcing map, commodity intelligence table, 5-stage quality framework, interactive registration inspector (GST, IEC, CDB), packaging & export execution, 9-step transaction timeline, global markets, buyer resources, 18-item FAQ, and sticky section navigation (`overflow-x: clip` fix).
- Removed `Export Capabilities`, `Certifications`, and `Global Markets` from the top navbar menu (`SiteNavbar.tsx`) while preserving footer links (`SiteFooter.tsx`).

## Iteration 2 — Agricultural Category Pages & WhatsApp Conversion Routing
- Rebuilt `src/components/CategoryPage.tsx` and `src/components/category/*` (`CategoryHero`, `CategoryOverview`, `CatalogueToolbar`, `CommodityProductCard`, `ProductInquiryDrawer`, `MultiProductInquiry`, `CategorySections`) dynamically across all 8 portfolio categories (`pulses-legumes`, `rice`, `whole-ground-spices`, `fruits-vegetables`, `dry-fruits-nuts`, `grains-cereals`, `oilseeds`, `other-agricultural-commodities`).
- Added global lower-right floating WhatsApp button (`src/components/FloatingWhatsApp.tsx`) and routed all 4 inquiry/quote forms (`BuyerInquiry`, `AboutInquiry`, `ProductInquiryDrawer`, `MultiProductInquiry`) directly to WhatsApp (`+91 95276 00745` / `919527600745`) with structured prefilled messages, removing Formspree.

## Iteration 3 — USD 250,000 Buyer Due-Diligence & Site-Wide Audit Fixes
- Fixed blank `/company-policies` body (removed Framer Motion `whileInView` `opacity: 0` traps) and duplicate hero logo.
- Fixed `/products/kabuli-chickpeas` `404` via `SITE_SLUG_ALIASES` in `src/lib/site.ts` and semantic `<main>` + `<h1>` on `notFoundComponent`.
- Fixed mobile footer email wrapping (`390x844`), `/products` tab strip clipping (`1440x900`), `/packaging` hero CTAs, `/products/$category/$slug` `<main>` landmark, and `RfqModal.tsx` corporate colors.
- Cleaned internal draft notes in `src/lib/master-catalog-data.ts`, fixed corrupted hybrid WhatsApp number (`+91 95276 09546` -> `+91 95276 00745`), removed misleading `<input type="file">` from WhatsApp-only forms, and updated `ContainerLoadingCalculator.tsx` dry-cargo mode labels.

## Iteration 4 — Enterprise SEO, Live URL Crawl & Route Rendering Fixes
- Built `scripts/crawl-seo.mjs` and crawled 159 rendered URLs from sitemaps (`159/159` HTTP `200`).
- Fixed parent layout `<Outlet />` omissions in `src/routes/markets.tsx` and `src/routes/products.$category.$slug.tsx` so all 8 `/markets/*` pages and 784 `/export-to/*` corridor pages render their dedicated destination content and `<h1>`s.
- Consolidated 4 legacy duplicate category URLs out of `sitemap.xml` / `sitemap-categories.xml` and canonicalized `/products/$slug/export-to/$region`.
- Scoped `hreflang` to `/` and `/$locale`, excluded `noindex` `/company-policies` from sitemaps, added `WebSite` `SearchAction`, wired `generate_lead` in `src/lib/analytics.ts`, and created `docs/seo/`.

## Iteration 5 — Corporate Identity Alignment & Individual Product Procurement Integration
- Aligned `SpecSheetDownloadModal.tsx`, `ContainerLoadingCalculator.tsx`, and `src/routes/trade-compliance.tsx` to `#0B3D29` forest green, `#987526` gold, and `#F7F5EE` ivory (removing `#0057B8` blue, `#FF8A00` bright orange, `bg-gradient-to-br`, and neon `emerald-400` pills).
- Added `+ Add to Procurement List` (`sessionStorage` `"sg_procurement_list_v1"`) and contextual internal links (`/products`, `/quality`, `/packaging`, `/trade-compliance`, `/trade-intelligence`) to individual product pages in `src/routes/products.$slug.tsx`.

## Iteration 6 — Premium "Trading House" Redesign & Anti-AI Coherence Pass
- Direction decision: evaluated three visual directions (A Trading House, B Modern Desk, C Bright Editorial); selected **A · Trading House, Elevated** (deep forest green + restrained gold + Libre Baskerville serif display) to keep the approved brand and remove the "AI template" read.
- Added a single premium reconciliation layer `public/sg-premium.css` (loaded after `src/styles.css` in `__root.tsx`) that finalizes the trading-house system across all three CSS generations in one place:
  - Locks serif display typography on `main h1/h2`, `sg-route h1`, `.sg-inquiry-title`, `.font-display` site-wide.
  - Reconciles raw-Tailwind pages (product detail, markets, exporter landings) onto the brand palette: default `slate` → warm ivory/green; `rounded-xl/2xl/3xl` → quiet 6px hairline panels; all `shadow-*`/`hover:shadow` → none; hover-lift → static; neon `#25D366` WhatsApp buttons → subdued `#0f6b3d`; blue-100/emerald/amber data chips → house gold/green tints; `max-w-7xl` aligned to the 1560px grid.
  - Respects `prefers-reduced-motion`.
- No DOM, route, form, or SEO markup changed; all per-route `head()` blocks, JSON-LD, hreflang and canonicals intact.
- **Verification gates (all passing):** `vite build` exit 0 (`.output/public/sg-premium.css` emitted); `node scripts/seo-audit.mjs` → "38 route files checked, passed"; `node scripts/verify-schemas.mjs` → "Audit & Advanced GEO Verification PASSED" (4 sitemaps: 49 commodities + 784 corridors + 12 exports + 3 localized hubs); `eslint src/routes/__root.tsx` exit 0.
- Browser checks: home / `/products/indian-basmati-rice` / `/products/kabuli-chickpeas` / `/markets/export-to-uae` consistent in the trading-house system; mobile 375px → zero horizontal overflow.
- Remaining: full-repo `eslint .` (slow across tree) not re-run to completion; Lighthouse/field CWV not measured this pass; copy-tightening on landing-page meta/H1 deferred (no URLs or keyword coverage changed).

## Iteration 7 — Secondary Route Editorial Alignment & Consistency Pass
- Replaced hardcoded WhatsApp number `918149909546` in `exports.$slug.tsx` with the canonical `company.whatsappRaw` from `src/lib/company.ts` (fixing a stale number that would have sent corridor inquiries to the wrong WhatsApp account).
- Removed dead `StatCard` helper and unused `Clock`/`Package` imports from `export-to.$region.tsx`; simplified the stats strip to reuse existing `region.ports` data directly.
- Removed `framer-motion` animation wrappers from `export-to.$region.tsx` (advantages grid, hero) to match the trading-house editorial system's static-card discipline; `motion` import and `viewport`/`whileInView` calls are now gone from that file.
- Replaced neon green WhatsApp button `#25D366` on `export-to.$region.tsx` with the house-subdued `#0f6b3d`; removed `shadow-lg` and `hover:scale-105` transforms from both CTAs.
- Harmonized the documentation callout block in `export-to.$region.tsx` from `NAVY`/`text-white` to `#0B3D29`/`#F7F5EE` (ivory text on forest green).
- Flattened `rounded-2xl shadow-sm hover:-translate-y-2 hover:shadow-2xl` product cards on `export-to.$region.tsx` to `rounded-md border-slate-200 hover:border-[#173B28]`.
- Simplified advantages-card borders from `rounded-2xl shadow-sm` to `rounded-md`.
- Set `agricultural-exports-india.tsx` hero from `bg-gradient-to-br from-[#10291D] via-[#072552] to-[#173B28]` to a flat `#0B3D29`; eyebrow accent moved to `border-[#e1c17c]/30 bg-[#806023]/15`; removed stale "2026" from WhatsApp inquiry message.
- Confirmed `sg-premium.css` reconciliation layer correctly recolors remaining route-level accent tokens site-wide.
- **Verification gates (all passing):** `tsc --noEmit` exit 0; `npx eslint src/routes/export-to.$region.tsx src/routes/exports.$slug.tsx src/routes/agricultural-exports-india.tsx` exit 0; `npx prettier --write` on all three files; `vite build` exit 0; `npm run seo:audit` → "38 route files checked, passed".
- Remaining: browser visual verification via preview pane (blocked by auto-mode); remaining legacy WhatsApp neon buttons on markets/product routes are intentionally covered by `sg-premium.css` `[class*="25D366"]` override and are acceptable until a dedicated WhatsApp-style pass.
