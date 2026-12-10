import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ChevronRight,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Globe2,
  Headset,
  Package,
  PackageCheck,
  ShieldCheck,
  Ship,
  Sprout,
} from "lucide-react";

import { portfolioLink } from "@/lib/portfolio";
import { sheshaanImage } from "@/lib/sheshaan-images";
import { SITE_URL } from "@/lib/seo";
import { company } from "@/lib/company";
import { buildFaqPageSchema } from "@/lib/site";
import { ExportProcess } from "@/components/ExportProcess";
import { MarketRegions } from "@/components/MarketRegions";
import { BuyerInquiry } from "@/components/BuyerInquiry";
import { CompanyDocuments } from "@/components/CompanyDocuments";

const title = "Indian Agricultural Commodities Exports from India | Sheshaan Global";
const description =
  "Bulk rice, pulses, spices, fresh vegetables and nuts from India — FOB/CIF from JNPT, Mundra and Chennai. 49 export lines, GST, IEC & CDB registered.";

const OG_IMAGE = "/og-sheshaan-global-1200x630.png";
const hero = sheshaanImage("hero/hero-agricultural-commodities.webp");
const heroSrcSet = [
  ...[640, 960, 1280].map(
    (width) => `/images/sheshaan/hero/hero-agricultural-commodities-${width}.webp ${width}w`,
  ),
  `${hero.src} 1672w`,
].join(", ");
const heroSizes = "(max-width: 767px) 100vw, (max-width: 1777px) 72vw, 1280px";

/* ---- Catalogue visual cards: group, image, anchor lines, origin cluster, packing ---- */
const catalogue = [
  {
    name: "Rice",
    filters: "rice" as const,
    image: "products/rice.webp",
    anchor: "Basmati 1121, Sella, parboiled & non-basmati rice",
    origin: "Punjab, Haryana & UP",
    packing: "25 / 50 / 100 kg PP & jute",
  },
  {
    name: "Pulses & Legumes",
    filters: "pulses" as const,
    image: "products/pulses-legumes.webp",
    anchor: "Chickpeas, pigeon pea, lentils, mung & urad dal",
    origin: "Rajasthan, MP & UP",
    packing: "50 kg PP woven · 1 MT jumbo",
  },
  {
    name: "Spices",
    filters: "spices" as const,
    image: "products/spices.webp",
    anchor: "Turmeric, cumin, coriander, pepper, cardamom & chilli",
    origin: "Kerala, TN & MP",
    packing: "5 / 10 / 25 / 50 kg PP & cartons",
  },
  {
    name: "Fruits & Vegetables",
    filters: "produce" as const,
    image: "products/fruits-vegetables.webp",
    anchor: "Onions, potatoes, grapes, pomegranates & garlic",
    origin: "Nashik, Pune & Unjha",
    packing: "5 / 10 / 20 / 25 kg mesh & cartons",
  },
  {
    name: "Nuts & Dry Fruits",
    filters: "nuts" as const,
    image: "products/nuts-dry-fruits.webp",
    anchor: "Cashews, peanuts, almonds, raisins & makhana",
    origin: "TN, Andhra & Gujarat",
    packing: "5 / 10 / 25 kg cartons & PP",
  },
  {
    name: "Grains & Cereals",
    filters: "grains" as const,
    image: "products/grains-cereals.webp",
    anchor: "Wheat, maize, sorghum & small millets",
    origin: "Punjab, MP & Maharashtra",
    packing: "50 kg jute / PP · 1 MT jumbo",
  },
  {
    name: "Oilseeds",
    filters: "oilseeds" as const,
    image: "products/oilseeds.webp",
    anchor: "Sesame, soybean, mustard, flaxseed & groundnuts",
    origin: "Gujarat, Rajasthan & Andhra",
    packing: "50 kg PP woven",
  },
  {
    name: "Other Commodities",
    filters: "other" as const,
    image: "products/other-commodities.webp",
    anchor: "Jaggery, sugar, tea, coffee & dehydrated lines",
    origin: "Maharashtra, Assam & TN",
    packing: "50 kg PP · 500 g–1 kg cartons",
  },
];

/* ---- Gateway ports & transit data strip (real figures) ---- */
const ports = [
  ["Jebel Ali", "United Arab Emirates", "3–4 days, direct", "Daily · 6 sailings/wk"],
  ["Dammam", "Saudi Arabia", "5–6 days, direct", "4 sailings/wk"],
  ["Jeddah", "Saudi Arabia", "7–8 days, Red Sea", "3 sailings/wk"],
  ["Rotterdam", "Netherlands", "20–26 days, via Suez", "Weekly EU mainline"],
  ["Felixstowe", "United Kingdom", "22–28 days", "Weekly UK mainline"],
  ["PSA Singapore", "Singapore", "7–11 days", "Weekly · Chennai / JNPT"],
];

const capabilities = [
  {
    title: "Sourcing & Procurement",
    text: "Direct sourcing from mapped farms, mandis and approved mills against your grade.",
    Icon: Sprout,
  },
  {
    title: "Specifications & Inspection",
    text: "Moisture, purity, size and foreign-matter verified against the agreed buyer spec.",
    Icon: ClipboardCheck,
  },
  {
    title: "Packaging & Private Label",
    text: "Export-grade PP, jute, cartons and buyer artwork to destination rules.",
    Icon: Package,
  },
  {
    title: "Export Documentation",
    text: "Commercial invoice, packing list, COO, phytosanitary and lab certificates.",
    Icon: FileCheck2,
  },
  {
    title: "Shipment Coordination",
    text: "Container booking, licensed CHA customs filing and dispatch via JNPT, Mundra or Chennai.",
    Icon: Ship,
  },
  {
    title: "Post-Shipment Support",
    text: "Dispatch milestones, B/L handover and ongoing account coordination to port arrival.",
    Icon: Headset,
  },
];

const checks = [
  "Supplier qualification against the export grade",
  "Moisture, purity & foreign-matter limits confirmed per lot",
  "Grade, size & calibration verified before packing",
  "Commodity-specific lab panels on request (residue, aflatoxin)",
  "Packing integrity and loadability per 20ft / 40ft",
  "Destination compliance documentation assembled before stuffing",
];

/* ---- Resources ---- */
const resourceItems = [
  {
    name: "Agricultural Export Market Insights",
    text: "Commodity specifications, harvest seasons and market reference.",
    href: "/trade-intelligence",
    image: "resources/market-insights.webp",
  },
  {
    name: "Packaging & Labelling Guide",
    text: "Bulk packing formats and private-label requirements.",
    href: "/packaging",
    image: "resources/packaging-guide.webp",
  },
  {
    name: "Export Documentation Guide",
    text: "Documents and handover milestones for an export order.",
    href: "/export-process",
    image: "resources/documentation-guide.webp",
  },
  {
    name: "Trade Compliance & Regulations",
    text: "Company registrations and applicable shipment documentation.",
    href: "/trade-compliance",
    image: "resources/trade-compliance.webp",
  },
];

/* ---- FAQ: single source for both the <details> markup and the JSON-LD ---- */
const faqs: { question: string; answer: string; href?: string; linkLabel?: string }[] = [
  {
    question: "What is your minimum order quantity?",
    answer:
      "Standard MOQ is one full container load: 20ft or 40ft. Trial air-freight and consolidated LCL lots are available on select lanes.",
  },
  {
    question: "Can you provide product samples?",
    answer: "Samples are available for most catalogue commodities. The buyer covers courier or air freight.",
    href: "/company-policies#sample-policy",
    linkLabel: "Read the sample policy",
  },
  {
    question: "What agricultural commodities do you export?",
    answer: "Rice, pulses, spices, fresh produce, nuts, cereals, oilseeds and other lines — 49 export lines in total.",
    href: "/products",
    linkLabel: "Browse the catalogue",
  },
  {
    question: "Which payment terms do you accept?",
    answer:
      "Letter of credit at sight and telegraphic transfer. The schedule and documents are agreed in the commercial offer.",
  },
  {
    question: "Can you provide FOB and CIF quotations?",
    answer:
      "Yes. Share the commodity, quantity and destination port. We confirm the named port and Incoterm in the quotation.",
  },
  {
    question: "Do you offer customized packaging?",
    answer:
      "Yes, subject to commodity and order size. Bulk bags, cartons, labels and private-label formats are available.",
    href: "/packaging",
    linkLabel: "See packaging options",
  },
  {
    question: "Can you arrange third-party inspection?",
    answer:
      "Third-party inspection or laboratory testing is available by destination. Name the checks, method or inspection body in your inquiry.",
  },
  {
    question: "What documents come with each shipment?",
    answer:
      "The document list is agreed before dispatch — commercial invoice, packing list, certificate of origin and, where applicable, a phytosanitary certificate.",
  },
  {
    question: "How do I request a quotation?",
    answer: "Send the product, grade, quantity, packing, destination and preferred Incoterm using the form below.",
    href: "#inquiry",
    linkLabel: "Request a quotation",
  },
  {
    question: "How are specifications finalized?",
    answer:
      "Grade, size, tolerances, packing and any lab tests are agreed with the buyer. The confirmed specification drives procurement and packing.",
  },
];

/* ---- Head: unique title/description/canonical/og + WebSite, Organization, FAQPage ---- */
const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: company.name,
  legalName: company.legalName,
  url: company.website,
  email: company.email,
  telephone: company.phone,
  foundingDate: "2022",
  address: {
    "@type": "PostalAddress",
    addressLocality: company.city,
    addressRegion: company.state,
    postalCode: "411001",
    addressCountry: company.country,
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:site_name", content: company.name },
      { property: "og:locale", content: "en_US" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL + "/" },
      { property: "og:image", content: SITE_URL + OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Sheshaan Global — Indian agricultural commodities exporter" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@sheshaanglobal" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: SITE_URL + OG_IMAGE },
    ],
    links: [
      { rel: "canonical", href: SITE_URL + "/" },
      { rel: "alternate", hrefLang: "en", href: SITE_URL + "/" },
      { rel: "alternate", hrefLang: "ar", href: SITE_URL + "/ar" },
      { rel: "alternate", hrefLang: "fr", href: SITE_URL + "/fr" },
      { rel: "alternate", hrefLang: "ru", href: SITE_URL + "/ru" },
      { rel: "alternate", hrefLang: "x-default", href: SITE_URL + "/" },
      { rel: "preload", as: "image", href: hero.src, imageSrcSet: heroSrcSet, imageSizes: heroSizes },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Sheshaan Global",
          url: SITE_URL + "/",
          potentialAction: {
            "@type": "SearchAction",
            target: `${SITE_URL}/products?q={search_term_string}`,
            "query-input": "required name=search_term_string",
          },
        }),
      },
      { type: "application/ld+json", children: JSON.stringify(organizationLd) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildFaqPageSchema(faqs.map(({ question, answer }) => ({ question, answer }))),
        ),
      },
    ],
  }),
  component: HomePage,
});

function Eyebrow({ children }: { children: string }) {
  return <p className="sg-home-eyebrow">{children}</p>;
}

/* Home-scoped layout: editorial rhythm, hairline tables & lists, no icon
   cards / no shadow. Scoped to .sg-home so nothing leaks to other routes.
   Defines the card surface (--sg-card) locally; the palette is owned by the
   CSS system. */
const homeStyles = `
  .sg-home { --sg-card: #FFFDF7; }
  .sg-home .sg-home-eyebrow {
    display: flex; align-items: center; gap: 12px; margin: 0 0 14px;
    font: 600 11px/1.4 Inter, Arial, sans-serif; letter-spacing: 0.16em;
    text-transform: uppercase; color: var(--sg-gold-text);
  }
  .sg-home .sg-home-eyebrow::before {
    content: ""; width: 24px; height: 1px; background: var(--sg-gold); flex: none;
  }
  .sg-home .sg-home-head p.lead {
    max-width: 560px; margin: 12px 0 0; font-size: 16px; line-height: 1.6; color: var(--sg-muted);
  }

  /* Trust strip: 4-column elevated hairline bar with line icons */
  .sg-home .sg-mock-trust { background: var(--sg-ivory); border-bottom: 1px solid var(--sg-border); }
  .sg-home .sg-mock-trust ul {
    max-width: 1560px; margin: auto; padding: 20px var(--sg-gutter);
    display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px;
  }
  .sg-home .sg-mock-trust li {
    display: flex; align-items: flex-start; gap: 14px;
    padding: 14px 18px;
    border: 1px solid var(--sg-border);
    border-radius: 3px;
    background: var(--sg-card);
    box-shadow: none;
  }
  .sg-home .sg-mock-trust .sg-trust-icon {
    width: 34px; height: 34px; flex: none;
    display: inline-flex; align-items: center; justify-content: center;
    border: 1px solid var(--sg-border); border-radius: 2px;
    background: var(--sg-ivory); color: var(--sg-gold-text);
  }
  .sg-home .sg-mock-trust strong {
    display: block; font: 600 15px/1.3 Inter, Arial, sans-serif; color: var(--sg-ink);
  }
  .sg-home .sg-mock-trust span.sub {
    display: block; margin-top: 4px; font-size: 13px; line-height: 1.45; color: var(--sg-muted);
  }
  .sg-home .sg-home-intro {
    margin: 12px 0 0; max-width: 560px; font-size: 15px; line-height: 1.6; color: var(--sg-muted);
  }
  .sg-home .sg-home-head-row {
    display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; flex-wrap: wrap;
  }
  .sg-home .sg-home-table-actions { margin-top: 20px; }

  /* 4x2 Commodity Visual Photo Grid */
  .sg-home .sg-commodity-grid {
    margin-top: 28px;
    display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px;
  }
  .sg-home .sg-commodity-card {
    display: flex; flex-direction: column;
    border: 1px solid var(--sg-border); border-radius: 3px;
    background: var(--sg-card); overflow: hidden;
    text-decoration: none; color: inherit;
    transition: border-color 0.16s ease, background-color 0.16s ease;
  }
  .sg-home .sg-commodity-card:hover {
    border-color: var(--sg-green);
    background: var(--sg-ivory);
  }
  .sg-home .sg-commodity-card .sg-commodity-img {
    aspect-ratio: 3 / 2; overflow: hidden; background: var(--sg-ivory);
    border-bottom: 1px solid var(--sg-border);
  }
  .sg-home .sg-commodity-card .sg-commodity-img img {
    width: 100%; height: 100%; object-fit: cover; display: block;
    transition: transform 0.35s ease;
  }
  .sg-home .sg-commodity-card:hover .sg-commodity-img img {
    transform: scale(1.03);
  }
  .sg-home .sg-commodity-card .sg-commodity-body {
    padding: 16px; display: flex; flex-direction: column; flex: 1; justify-content: space-between;
  }
  .sg-home .sg-commodity-card .sg-commodity-title-row {
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
  }
  .sg-home .sg-commodity-card h3 {
    margin: 0; font: 700 16px/1.3 var(--sg-serif); color: var(--sg-ink);
  }
  .sg-home .sg-commodity-card .sg-commodity-title-row svg {
    color: var(--sg-gold-text); flex: none;
  }
  .sg-home .sg-commodity-card p {
    margin: 6px 0 0; font-size: 13px; line-height: 1.5; color: var(--sg-muted);
  }
  .sg-home .sg-commodity-card .sg-commodity-meta {
    margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--sg-border);
    font-size: 11.5px; color: var(--sg-green); font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  /* Data tables: hairline, 14px/1.5, 2px radius, no shadow */
  .sg-home .sg-home-table {
    margin-top: 26px; border: 1px solid var(--sg-border); border-radius: 2px;
    background: var(--sg-card); overflow-x: auto;
  }
  .sg-home .sg-home-table table {
    width: 100%; border-collapse: collapse; font-size: 14px; line-height: 1.5;
    font-variant-numeric: tabular-nums;
  }
  .sg-home .sg-home-table caption {
    text-align: left; padding: 12px 18px; font: 600 11px/1.4 Inter, Arial, sans-serif;
    letter-spacing: 0.12em; text-transform: uppercase; color: var(--sg-gold-text);
    border-bottom: 1px solid var(--sg-border);
  }
  .sg-home .sg-home-table th, .sg-home .sg-home-table td {
    text-align: left; padding: 12px 18px; border-bottom: 1px solid var(--sg-border); vertical-align: top;
  }
  .sg-home .sg-home-table th {
    font: 600 11px/1.4 Inter, Arial, sans-serif; letter-spacing: 0.08em;
    text-transform: uppercase; color: var(--sg-muted);
  }
  .sg-home .sg-home-table td { color: var(--sg-ink); }
  .sg-home .sg-home-table tbody tr:last-child td { border-bottom: 0; }
  .sg-home .sg-home-table a {
    color: var(--sg-green); text-decoration: underline; text-decoration-color: var(--sg-gold-text);
    text-underline-offset: 3px;
  }
  .sg-home .sg-home-table a:hover { color: var(--sg-gold-text); }

  /* Capabilities: 6-column architectural grid on desktop */
  .sg-home .sg-mock-capabilities {
    display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 14px; margin-top: 26px;
  }
  .sg-home .sg-mock-capabilities > div {
    display: flex; flex-direction: column; padding: 18px 16px;
    border: 1px solid var(--sg-border); border-radius: 3px; background: var(--sg-card);
  }
  .sg-home .sg-mock-capabilities .sg-cap-head {
    display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;
  }
  .sg-home .sg-mock-capabilities .sg-cap-icon {
    width: 32px; height: 32px; display: inline-flex; align-items: center; justify-content: center;
    border: 1px solid var(--sg-border); border-radius: 2px;
    background: var(--sg-ivory); color: var(--sg-green);
  }
  .sg-home .sg-mock-capabilities .sg-cap-num {
    font: 600 11px/1 var(--sg-serif); color: var(--sg-gold-text); font-variant-numeric: tabular-nums;
  }
  .sg-home .sg-mock-capabilities h3 {
    margin: 0; font: 700 15px/1.3 var(--sg-serif); color: var(--sg-ink);
  }
  .sg-home .sg-mock-capabilities p { margin: 8px 0 0; font-size: 13px; line-height: 1.55; color: var(--sg-muted); }

  /* Resources: 4-column photo cards */
  .sg-home .sg-mock-resources {
    display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; margin-top: 26px;
  }
  .sg-home .sg-mock-resources a {
    display: flex; flex-direction: column;
    border: 1px solid var(--sg-border); border-radius: 3px; background: var(--sg-card);
    overflow: hidden; text-decoration: none; color: inherit;
    transition: border-color 0.16s ease, background-color 0.16s ease;
  }
  .sg-home .sg-mock-resources a:hover { border-color: var(--sg-green); background: var(--sg-ivory); }
  .sg-home .sg-mock-resources .sg-res-img {
    aspect-ratio: 16 / 9; overflow: hidden; background: var(--sg-ivory);
    border-bottom: 1px solid var(--sg-border);
  }
  .sg-home .sg-mock-resources .sg-res-img img {
    width: 100%; height: 100%; object-fit: cover; display: block;
  }
  .sg-home .sg-mock-resources .sg-res-body {
    padding: 16px; display: flex; flex-direction: column; flex: 1; justify-content: space-between;
  }
  .sg-home .sg-mock-resources h3 { font: 700 15px/1.35 var(--sg-serif); color: var(--sg-ink); margin: 0 0 6px; }
  .sg-home .sg-mock-resources p { margin: 0; font-size: 13px; line-height: 1.5; color: var(--sg-muted); }
  .sg-home .sg-mock-resources .sg-res-link {
    margin-top: 12px; display: inline-flex; align-items: center; gap: 6px;
    font-size: 12px; font-weight: 600; color: var(--sg-green);
  }

  /* Quality checks: hairline two-column list with gold checkmarks */
  .sg-home .sg-mock-quality ul {
    list-style: none; padding: 0; margin: 16px 0 0;
    display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 28px;
  }
  .sg-home .sg-mock-quality li {
    display: flex; align-items: flex-start; gap: 10px; padding: 11px 0;
    border-top: 1px solid var(--sg-border);
    font-size: 14px; line-height: 1.5; color: var(--sg-ink);
  }
  .sg-home .sg-mock-quality li svg { color: var(--sg-gold-text); flex: none; margin-top: 2px; }

  /* FAQ: clean hairline details */
  .sg-home .sg-mock-faq { display: grid; grid-template-columns: 3.2fr 7fr; gap: 40px; align-items: start; }
  .sg-home .sg-mock-faq details { border: 0; }
  .sg-home .sg-mock-faq details + details { border-top: 1px solid var(--sg-border); }
  .sg-home .sg-mock-faq summary {
    list-style: none; cursor: pointer; padding: 14px 2px;
    font: 500 16px/1.4 Inter, Arial, sans-serif; color: var(--sg-ink);
    display: flex; align-items: center; justify-content: space-between; gap: 12px;
  }
  .sg-home .sg-mock-faq summary::-webkit-details-marker { display: none; }
  .sg-home .sg-mock-faq summary svg { color: var(--sg-gold-text); transition: transform 0.18s ease; flex: none; }
  .sg-home .sg-mock-faq details[open] summary svg { transform: rotate(90deg); }
  .sg-home .sg-mock-faq details p { margin: 0 0 14px; padding: 0 2px; font-size: 15px; line-height: 1.6; color: var(--sg-muted); }
  .sg-home .sg-mock-faq details a { color: var(--sg-green); text-decoration: underline; text-underline-offset: 3px; }
  .sg-home .sg-mock-faq details a:hover { color: var(--sg-gold-text); }

  @media (max-width: 1180px) {
    .sg-home .sg-commodity-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .sg-home .sg-mock-capabilities { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .sg-home .sg-mock-resources { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 1023px) {
    .sg-home .sg-mock-trust ul { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .sg-home .sg-mock-faq { grid-template-columns: 1fr; gap: 22px; }
  }
  @media (max-width: 767px) {
    .sg-home .sg-mock-trust ul,
    .sg-home .sg-commodity-grid,
    .sg-home .sg-mock-capabilities,
    .sg-home .sg-mock-resources,
    .sg-home .sg-mock-quality ul { grid-template-columns: 1fr; }
  }
  @media (prefers-reduced-motion: reduce) {
    .sg-home .sg-mock-faq summary svg { transition: none; }
  }
`;

function HomePage() {
  return (
    <main className="sg-home sg-approved">
      <style>{homeStyles}</style>

      {/* ---------------- HERO ---------------- */}
      <section className="sg-lead-section" id="home" aria-labelledby="hero-title">
        <div className="sg-lead-visual">
          <img
            className="sg-lead-photo"
            {...hero}
            srcSet={heroSrcSet}
            sizes={heroSizes}
            fetchPriority="high"
            alt="Indian rice, pulses, spices and fresh produce staged for export"
          />
        </div>
        <div className="sg-lead-inner">
          <div className="sg-lead-copy">
            <Eyebrow>Indian Agricultural Commodities Exporter</Eyebrow>
            <h1 id="hero-title">
              <span>Exporting Indian</span> <span>Agricultural Commodities</span>{" "}
              <em>to Global Markets</em>
            </h1>
            <p className="sg-mock-lead">
              We source, grade and document bulk agricultural consignments for importers,
              distributors and food manufacturers — FOB or CIF from Nhava Sheva, Mundra and
              Chennai.
            </p>
            <div className="sg-actions">
              <a className="sg-button" href="/products">
                Explore Products <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a className="sg-button sg-button-outline" href="#inquiry">
                <FileText size={17} aria-hidden="true" />
                Request a Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- TRUST STRIP ---------------- */}
      <aside className="sg-mock-trust" id="why" aria-label="Company at a glance">
        <ul className="sg-container">
          <li>
            <span className="sg-trust-icon" aria-hidden="true">
              <PackageCheck size={17} />
            </span>
            <div>
              <strong>Product Portfolio</strong>
              <span className="sub">49 export lines · Grades &amp; ITC-HS codes</span>
            </div>
          </li>
          <li>
            <span className="sg-trust-icon" aria-hidden="true">
              <ShieldCheck size={17} />
            </span>
            <div>
              <strong>Quality Assured</strong>
              <span className="sub">Multi-stage lot &amp; lab inspections</span>
            </div>
          </li>
          <li>
            <span className="sg-trust-icon" aria-hidden="true">
              <Globe2 size={17} />
            </span>
            <div>
              <strong>International Supply</strong>
              <span className="sub">JNPT, Mundra &amp; Chennai · MOQ 1 FCL</span>
            </div>
          </li>
          <li>
            <span className="sg-trust-icon" aria-hidden="true">
              <FileCheck2 size={17} />
            </span>
            <div>
              <strong>Export Compliance</strong>
              <span className="sub">GST, DGFT IEC &amp; CDB registered</span>
            </div>
          </li>
        </ul>
      </aside>

      {/* ---------------- CATALOGUE (4x2 visual commodity grid) ---------------- */}
      <section className="sg-container sg-section" id="products">
        <div className="sg-home-head sg-home-head-row">
          <div>
            <Eyebrow>Our Products</Eyebrow>
            <h2>Our Agricultural Commodities</h2>
            <p className="lead">
              Eight commodity groups spanning 49 export lines — sourced from India's primary
              producing clusters with full ITC-HS codes and container loadability.
            </p>
          </div>
          <a className="sg-text-link" href="/products">
            View Full Catalogue <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="sg-commodity-grid">
          {catalogue.map((row) => {
            const img = sheshaanImage(row.image);
            return (
              <a key={row.filters} className="sg-commodity-card" href={portfolioLink(row.filters)}>
                <div className="sg-commodity-img">
                  <img
                    src={img.src}
                    width={img.width}
                    height={img.height}
                    loading="lazy"
                    decoding="async"
                    alt={img.alt}
                  />
                </div>
                <div className="sg-commodity-body">
                  <div>
                    <div className="sg-commodity-title-row">
                      <h3>{row.name}</h3>
                      <ArrowRight size={15} aria-hidden="true" />
                    </div>
                    <p>{row.anchor}</p>
                  </div>
                  <div className="sg-commodity-meta">
                    {row.origin} · {row.packing}
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* ---------------- ABOUT (editorial band) ---------------- */}
      <section className="sg-mock-band" id="about">
        <div className="sg-container sg-section sg-mock-editorial">
          <figure className="sg-sourcing-photo">
            <img
              {...sheshaanImage("company/sourcing-partnership.webp")}
              loading="lazy"
              decoding="async"
              alt="Farmer and agricultural sourcing specialist inspecting crop quality in the field"
            />
            <figcaption>Direct farm-gate &amp; packhouse sourcing across Indian producing clusters</figcaption>
          </figure>
          <div>
            <Eyebrow>About Sheshaan Global</Eyebrow>
            <h2>
              Your Sourcing Partner
              <br />
              in Indian Agriculture
            </h2>
            <p>
              Sheshaan Global is an Indian agricultural commodities merchant exporter. We work
              closely with farmers, producer groups and processing partners to supply importers,
              distributors and food manufacturers worldwide.
            </p>
            <p>
              Orders are sourced against the buyer's grade, packing and destination. The agreed
              specification is documented before procurement, guiding inspection and keeping repeat
              lots consistent.
            </p>
            <div className="sg-mock-about-points">
              <span>Trusted sourcing across Nashik, Vapi &amp; Unjha clusters</span>
              <span>Farmer &amp; packhouse producer network</span>
              <span>Consistent quality, COA + phytosanitary on every lot</span>
            </div>
            <a className="sg-text-link" href="/about">
              About Sheshaan Global <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* ---------------- GATEWAY PORTS & TRANSIT (data strip) ---------------- */}
      <section className="sg-container sg-section" id="transit">
        <div className="sg-home-head">
          <Eyebrow>Gateway Ports &amp; Transit</Eyebrow>
          <h2>Where your cargo lands, and how fast</h2>
          <p className="lead">
            Weekly reefer sailings via JNPT on scheduled GCC/EU services (Maersk, MSC, CMA CGM,
            Hapag-Lloyd). Transit runs from loading at JNPT or Mundra; confirm the Incoterm and
            named port in the quotation.
          </p>
        </div>
        <div className="sg-home-table">
          <table>
            <caption>Selected discharge ports — transit and sailing frequency</caption>
            <thead>
              <tr>
                <th scope="col">Port of discharge</th>
                <th scope="col">Region</th>
                <th scope="col">Ocean transit (JNPT / Mundra)</th>
                <th scope="col">Sailing frequency</th>
              </tr>
            </thead>
            <tbody>
              {ports.map(([port, region, transit, freq]) => (
                <tr key={port}>
                  <td>{port}</td>
                  <td>{region}</td>
                  <td>{transit}</td>
                  <td>{freq}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="sg-home-table-actions">
          <a className="sg-text-link" href="/exports">
            Explore Port-to-Port Export Corridors <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* ---------------- CAPABILITIES (6-column architectural grid) ---------------- */}
      <section className="sg-container sg-section" id="capabilities">
        <div className="sg-home-head">
          <Eyebrow>Export Capabilities</Eyebrow>
          <h2>End-to-End Export Support</h2>
          <p className="lead">
            Sourcing, inspection, packaging, documentation and shipment coordination — one desk
            from the first requirement to the port of discharge.
          </p>
        </div>
        <div className="sg-mock-capabilities">
          {capabilities.map(({ title: capTitle, text, Icon }, i) => (
            <div key={capTitle}>
              <div className="sg-cap-head">
                <span className="sg-cap-icon" aria-hidden="true">
                  <Icon size={16} />
                </span>
                <span className="sg-cap-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3>{capTitle}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- QUALITY (hairline list) ---------------- */}
      <section className="sg-mock-band" id="quality">
        <div className="sg-container sg-section sg-mock-editorial sg-mock-quality">
          <figure className="sg-quality-photo">
            <img
              {...sheshaanImage("company/quality-inspection.webp")}
              loading="lazy"
              decoding="async"
              alt="Laboratory inspection of a commodity sample — moisture and purity panel"
            />
            <figcaption>Lab panel on a commodity sample</figcaption>
          </figure>
          <div>
            <Eyebrow>Quality Assurance</Eyebrow>
            <h2>Quality Without Compromise</h2>
            <p className="sg-home-intro">
              Limits are set against the commodity, end use and destination. A certificate of
              analysis and, where applicable, a phytosanitary certificate accompany each lot.
            </p>
            <ul>
              {checks.map((check) => (
                <li key={check}>
                  <Check size={15} aria-hidden="true" />
                  <span>{check}</span>
                </li>
              ))}
            </ul>
            <a className="sg-text-link" href="/quality">
              Quality Assurance Details <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* ---------------- MARKETS ---------------- */}
      <section className="sg-container sg-section" id="markets">
        <span id="regions" className="sg-anchor" />
        <MarketRegions compact />
      </section>

      {/* ---------------- CERTIFICATIONS ---------------- */}
      <section className="sg-mock-band" id="certifications">
        <span id="certs" className="sg-anchor" />
        <div className="sg-container sg-section">
          <Eyebrow>Certifications &amp; Compliance</Eyebrow>
          <h2>GST, IEC &amp; CDB registered — export ready</h2>
          <p className="sg-home-intro">
            The company's business and trade registrations below. Phytosanitary and other
            shipment-specific certificates are confirmed separately for each order.
          </p>
          <CompanyDocuments />
        </div>
      </section>

      {/* ---------------- PROCESS ---------------- */}
      <section className="sg-container sg-section" id="process">
        <div className="sg-home-head">
          <Eyebrow>The Export Process</Eyebrow>
          <h2>From requirement to shipment</h2>
          <p className="lead">Seven steps, from the first specification to dispatch and updates.</p>
        </div>
        <ExportProcess detailed />
      </section>

      {/* ---------------- RESOURCES (4-card photo grid) ---------------- */}
      <section className="sg-container sg-section" id="resources">
        <div className="sg-home-head">
          <Eyebrow>Trade Resources</Eyebrow>
          <h2>Buyer Guides &amp; Market Insights</h2>
        </div>
        <div className="sg-mock-resources">
          {resourceItems.map((item) => {
            const img = sheshaanImage(item.image);
            return (
              <a key={item.href} href={item.href}>
                <div className="sg-res-img">
                  <img
                    src={img.src}
                    width={img.width}
                    height={img.height}
                    loading="lazy"
                    decoding="async"
                    alt={img.alt}
                  />
                </div>
                <div className="sg-res-body">
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.text}</p>
                  </div>
                  <span className="sg-res-link">
                    Read Guide <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section className="sg-container sg-section sg-mock-faq" id="faq">
        <div className="sg-home-head">
          <Eyebrow>FAQs</Eyebrow>
          <h2>Questions importers ask us</h2>
        </div>
        <div>
          {faqs.map(({ question, answer, href, linkLabel }) => (
            <details key={question}>
              <summary>
                {question}
                <ChevronRight size={16} aria-hidden="true" />
              </summary>
              <p>
                {answer}
                {href && (
                  <>
                    {" "}
                    <a href={href}>{linkLabel}</a>
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </section>

      <BuyerInquiry homepage />
    </main>
  );
}
