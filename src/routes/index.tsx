import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  ChevronLeft,
  CircleCheck,
  ClipboardCheck,
  Compass,
  FileText,
  Globe2,
  Headphones,
  Landmark,
  MapPin,
  Package,
  Plus,
  Search,
  ShieldCheck,
  Sprout,
  Truck,
  Users,
  Phone,
} from "lucide-react";
import { useMemo, useState } from "react";
import { EXPORT_CORRIDOR_LANES, getTradeCorridorBySlug } from "../../data/corridors";
import { MASTER_COMMODITIES } from "@/lib/master-catalog-data";
import { portfolio, portfolioLink } from "@/lib/portfolio";
import { sheshaanImage } from "@/lib/sheshaan-images";
import { SITE_URL } from "@/lib/seo";
import { ExportProcess } from "@/components/ExportProcess";
import { MarketRegions } from "@/components/MarketRegions";
import { BuyerInquiry } from "@/components/BuyerInquiry";
import { CompanyDocuments } from "@/components/CompanyDocuments";
import { company } from "@/lib/company";
import { PRODUCTS, buildFaqPageSchema, CERTIFICATES } from "@/lib/site";
import { getProductBySlugOrLegacy } from "@/lib/empirical-products";
import {
  sourcingRegions,
  valuePillars,
  commercialTerms,
  shipmentDocuments,
} from "@/lib/about-content";
import {
  buildWebSiteSchema,
  buildCorporationSchema,
  buildExportClearanceHowToSchema,
  buildWebPageSchema,
} from "@/lib/schemas";

const title = "Sheshaan Global | Agricultural Commodities Exporter from India";
const description =
  "Indian agricultural commodities merchant exporter supplying Basmati rice, pulses, spices, fresh produce, nuts and oilseeds in bulk to international buyers. Request a commercial quotation.";
const hero = sheshaanImage("hero/hero-agricultural-commodities.webp");
const heroSrcSet = [
  ...[640, 960, 1280].map(
    (width) => `/images/sheshaan/hero/hero-agricultural-commodities-${width}.webp ${width}w`,
  ),
  `${hero.src} 1672w`,
].join(", ");
const heroSizes = "(max-width: 767px) 100vw, (max-width: 1777px) 72vw, 1280px";

const categoryImages = {
  rice: "rice",
  pulses: "pulses-legumes",
  spices: "spices",
  produce: "fruits-vegetables",
  nuts: "nuts-dry-fruits",
  grains: "grains-cereals",
  oilseeds: "oilseeds",
  other: "other-commodities",
} satisfies Record<(typeof portfolio)[number]["filters"], string>;

// Real data only — every figure is computed from an exported source of truth.
const stats = [
  {
    value: MASTER_COMMODITIES.length,
    suffix: "",
    label: "catalogue commodities",
    eyebrow: "Catalogue",
  },
  {
    value: portfolio.length,
    suffix: "",
    label: "commodity groups",
    eyebrow: "Range",
  },
  {
    value: sourcingRegions.length,
    suffix: "",
    label: "Indian sourcing regions",
    eyebrow: "Sourcing",
  },
  {
    value: company.gatewayPorts.length,
    suffix: "",
    label: "gateway export ports",
    eyebrow: "Logistics",
  },
];

// Flagship lines pull straight from the real product catalogue.
const flagships = PRODUCTS.slice(0, 8);

// Commodity marquee: real group names from the catalogue.
const marqueeGroups = [
  "Basmati & Non-Basmati Rice",
  "Pulses & Lentils",
  "Whole & Ground Spices",
  "Fresh Onions & Produce",
  "Coconut (CDB)",
  "Nuts & Dry Fruits",
  "Grains & Cereals",
  "Oilseeds & Seeds",
];

// Real registrations only — pulled straight from the certificate ledger.
const credentials = CERTIFICATES.map((cert) => ({
  id: cert.id,
  name: cert.name,
  short: cert.fullName,
  issuer: cert.issuer,
}));

const credentialIcons = {
  gst: Landmark,
  iec: BadgeCheck,
  cdb: Sprout,
  apeda: Package,
  fssai: ShieldCheck,
} as const;

// Six operating principles, straight from the about-content pillars.
const valueIcons = [Landmark, BadgeCheck, ClipboardCheck, Users, Compass, Globe2] as const;

// Real dedicated trade lanes — port, transit, authority and HS data all come
// from the corridor dataset; product labels resolve from the live catalogue.
const corridors = EXPORT_CORRIDOR_LANES.map((lane) => {
  const region = getTradeCorridorBySlug(lane.regionSlug);
  const product = getProductBySlugOrLegacy(lane.productSlug);
  return region && product ? { lane, region, product } : undefined;
}).filter((corridor): corridor is NonNullable<typeof corridor> => Boolean(corridor));

// One buyer segment per destination, deduped from the real lane dataset.
const buyerSegments = corridors
  .filter(
    (corridor, index, list) =>
      list.findIndex((c) => c.region.slug === corridor.region.slug) === index,
  )
  .map(({ lane, region }) => ({
    region,
    segment: lane.targetBuyerSegment,
    href: `/exports/${lane.slug}`,
  }));

const leadership = [
  {
    name: "Sana Zeba Bakshi",
    role: "Founder & Chief Executive Officer",
    initials: "SZ",
    note: "Leads commercial strategy, buyer relationships and institutional export operations.",
  },
  {
    name: "Juned Barade",
    role: "Chief Operating Officer",
    initials: "JB",
    note: "Owns trade exhibitions, shipment logistics and day-to-day export execution.",
  },
  {
    name: "Saksham Singh",
    role: "Managing Director",
    initials: "SS",
    note: "Drives business development, sourcing networks and partner expansion.",
  },
];

const capabilities = [
  {
    Icon: Sprout,
    title: "Sourcing & Procurement",
    text: "Identify suitable suppliers and confirm commodity availability against the buyer’s requirements.",
  },
  {
    Icon: Search,
    title: "Specifications & Inspection",
    text: "Agree the grade, size, moisture, purity and buyer-specific inspection requirements.",
  },
  {
    Icon: Package,
    title: "Packaging & Private Labelling",
    text: "Arrange bulk bags, cartons and buyer-specific pack formats, artwork and labels.",
  },
  {
    Icon: FileText,
    title: "Export Documentation",
    text: "Prepare commercial invoices, packing lists, certificates of origin and applicable shipment documents.",
  },
  {
    Icon: Truck,
    title: "Shipment Coordination",
    text: "Coordinate container booking, dispatch and cargo handover with logistics partners.",
  },
  {
    Icon: Headphones,
    title: "Post-Shipment Support",
    text: "Share shipment updates and documents with the buyer through delivery coordination.",
  },
];

const resources = [
  [
    "Agricultural Export Market Insights",
    "Commodity specifications, harvest seasons and market information.",
    "/trade-intelligence",
    "market-insights",
  ],
  [
    "Packaging & Labelling Guide",
    "Bulk packing formats and private-label requirements.",
    "/packaging",
    "packaging-guide",
  ],
  [
    "Export Documentation Guide",
    "Documents and handover milestones for an export order.",
    "/export-process",
    "documentation-guide",
  ],
  [
    "Trade Compliance & Regulations",
    "Company registrations and applicable shipment documentation.",
    "/trade-compliance",
    "trade-compliance",
  ],
];

const checks = [
  "Supplier qualification",
  "Moisture and purity verification",
  "Grade and size verification",
  "Foreign matter assessment",
  "Commodity-specific laboratory testing arrangements",
  "Packaging integrity checks",
  "Buyer-specific quality requirements",
  "Destination-specific compliance documentation",
];

const questions = [
  [
    "What is your minimum order quantity?",
    "Minimum quantities depend on the commodity, packaging and destination. Share your target volume so we can confirm suitable order options.",
  ],
  [
    "Can you provide product samples?",
    "Samples are available for most catalogue commodities, subject to product and destination rules. The buyer covers courier or air freight.",
    "/company-policies#sample-policy",
    "Read the sample policy",
  ],
  [
    "What agricultural commodities do you export?",
    "Our catalogue covers rice, pulses, spices, fresh produce, nuts, cereals, oilseeds and other agricultural commodities.",
    "/products",
    "Browse the catalogue",
  ],
  [
    "Which payment terms do you accept?",
    "Letters of credit at sight and telegraphic transfer are available options. The payment schedule and documents are agreed in the commercial offer.",
  ],
  [
    "Can you provide FOB and CIF quotations?",
    "Yes. Share the commodity, quantity and preferred loading or destination port. We confirm the named port and delivery terms in the quotation.",
  ],
  [
    "Do you offer customized packaging?",
    "Yes, subject to commodity and order requirements. We can discuss bulk bags, cartons, labels and buyer-specific packaging.",
    "/packaging",
    "See packaging options",
  ],
  [
    "Can you arrange third-party inspection?",
    "Third-party inspection or laboratory testing can be discussed for the commodity and destination. Include the checks, method or inspection body you require in your inquiry.",
  ],
  [
    "What documents are provided with shipments?",
    "We agree the documentation list before dispatch. It can include the commercial invoice, packing list, certificate of origin, transport document and shipment-specific certificates such as a phytosanitary certificate where applicable.",
  ],
  [
    "How can I request a quotation?",
    "Send the product, grade, quantity, packing, destination and preferred trade terms using the quotation form.",
    "#inquiry",
    "Request a quotation",
  ],
  [
    "How are product specifications finalized?",
    "We agree grade, size, tolerances, packaging and any inspection or testing with the buyer. The confirmed specification guides procurement, packing and order checks.",
  ],
];

function SectionLabel({ children, className }: { children: string; className?: string }) {
  return <p className={className ? `sg-mock-label ${className}` : "sg-mock-label"}>{children}</p>;
}

function StatFigure({ value, suffix, label, eyebrow }: (typeof stats)[number]) {
  return (
    <div className="sg-stat">
      <span className="sg-stat-eyebrow">{eyebrow}</span>
      <span className="sg-stat-value" data-count={value} data-suffix={suffix}>
        {value}
        {suffix && <span className="sg-stat-suffix">{suffix}</span>}
      </span>
      <span className="sg-stat-label">{label}</span>
    </div>
  );
}

function FlagshipCarousel() {
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  function scroll(dir: 1 | -1) {
    const el = document.querySelector(".sg-carousel-viewport");
    if (!el) return;
    const card = el.querySelector(".sg-flag-card");
    const amount = card ? (card as HTMLElement).offsetWidth + 18 : 300;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  }

  function onScroll() {
    const el = document.querySelector(".sg-carousel-viewport") as HTMLElement | null;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8);
  }

  return (
    <div className="sg-carousel">
      <div className="sg-carousel-viewport" onScroll={onScroll}>
        {flagships.map((p) => (
          <a className="sg-flag-card" key={p.slug} href={`/products/${p.slug}`}>
            <div className="sg-flag-media">
              <img src={p.img} alt={p.name} loading="lazy" decoding="async" />
              {p.hsCode && <span className="sg-flag-hs">HS {p.hsCode}</span>}
            </div>
            <div className="sg-flag-card-body">
              <span className="sg-flag-group">{p.group ?? "Export line"}</span>
              <h3>{p.name}</h3>
              <p>{p.tagline}</p>
              <span className="sr-only">View {p.name} export details</span>
            </div>
          </a>
        ))}
      </div>
      <div className="sg-carousel-nav sg-carousel-nav--start" aria-hidden="true">
        <button
          type="button"
          className="sg-carousel-btn"
          onClick={() => scroll(-1)}
          disabled={atStart}
          aria-label="Previous products"
        >
          <ChevronLeft size={18} />
        </button>
      </div>
      <div className="sg-carousel-nav sg-carousel-nav--end" aria-hidden="true">
        <button
          type="button"
          className="sg-carousel-btn"
          onClick={() => scroll(1)}
          disabled={atEnd}
          aria-label="Next products"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

const finderGroups: Array<{ key: MasterCommoditySpec["group"] | "all"; label: string }> = [
  { key: "all", label: "All commodities" },
  { key: "grain", label: "Grains & Cereals" },
  { key: "pulse", label: "Pulses & Legumes" },
  { key: "spice", label: "Spices" },
  { key: "vegetable", label: "Fresh Vegetables" },
  { key: "fruit", label: "Fruits & Produce" },
  { key: "nut", label: "Nuts & Dry Fruits" },
];

type MasterCommoditySpec = (typeof MASTER_COMMODITIES)[number];

// Finder group chips → the portfolio filters the /products catalogue honours.
const groupToPortfolio: Record<MasterCommoditySpec["group"], string> = {
  grain: "grains",
  pulse: "pulses",
  spice: "spices",
  vegetable: "produce",
  fruit: "produce",
  nut: "nuts",
  other: "other",
};

function CommodityFinder() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<"all" | MasterCommoditySpec["group"]>("all");

  const catalogueHref = () => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (group !== "all") params.set("portfolio", groupToPortfolio[group]);
    const qs = params.toString();
    return qs ? `/products?${qs}` : "/products";
  };

  const matches = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return MASTER_COMMODITIES.filter((c) => {
      if (group !== "all" && c.group !== group) return false;
      if (!needle) return true;
      return [c.name, c.category, c.hsCode, c.group, c.productForm]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [query, group]);

  const visible = matches.slice(0, 6);

  return (
    <div className="sg-finder" role="search" aria-label="Search the commodity catalogue">
      <label htmlFor="commodity-finder-input" className="sg-finder-label">
        Find a commodity in the {MASTER_COMMODITIES.length}-item catalogue
      </label>
      <div className="sg-finder-row">
        <input
          id="commodity-finder-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. Basmati rice, cumin, coconut, makhana…"
          autoComplete="off"
          spellCheck={false}
        />
        <a className="sg-button" href={catalogueHref()}>
          Search <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
      <div className="sg-finder-chips">
        {finderGroups.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            className="sg-finder-chip"
            aria-pressed={group === key}
            onClick={() => setGroup(key)}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="sg-finder-count" aria-live="polite">
        {matches.length === MASTER_COMMODITIES.length || !query.trim()
          ? `${matches.length} commodities in this view`
          : `${matches.length} of ${MASTER_COMMODITIES.length} commodities match “${query.trim()}”`}
      </p>
      {matches.length > 0 && (
        <ul className="sg-finder-results" data-stagger>
          {visible.map((item) => (
            <li key={item.id}>
              <a href={`/products/${item.slug}`}>
                <span className="sg-finder-name">{item.name}</span>
                <span className="sg-finder-meta">
                  {item.category} · HS {item.hsCode}
                </span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </li>
          ))}
          {matches.length > 6 && (
            <li className="sg-finder-more">
              <a href={catalogueHref()}>
                See all {matches.length} results in the catalogue{" "}
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </li>
          )}
        </ul>
      )}
    </div>
  );
}

function CorridorsExplorer() {
  const [active, setActive] = useState(corridors[0]?.lane.slug ?? "");
  const selected = corridors.find((c) => c.lane.slug === active) ?? corridors[0];
  if (!selected) return null;
  const { lane, region, product } = selected;

  return (
    <div className="sg-corridor" data-corridor>
      <div className="sg-corridor-tabs" role="tablist" aria-label="Destination corridors">
        {corridors.map((c) => (
          <button
            key={c.lane.slug}
            type="button"
            role="tab"
            aria-selected={c.lane.slug === active}
            className="sg-corridor-tab"
            onClick={() => setActive(c.lane.slug)}
          >
            <span className="sg-corridor-tab-code" aria-hidden="true">
              {c.region.isoCode}
            </span>
            {c.region.shortName}
          </button>
        ))}
      </div>

      <div key={lane.slug} className="sg-corridor-panel" role="tabpanel">
        <div className="sg-corridor-line">
          <div className="sg-corridor-node">
            <strong>India</strong>
            <span>Origin</span>
          </div>
          <div className="sg-corridor-route" aria-hidden="true">
            <span className="sg-corridor-route-fill" />
          </div>
          <div className="sg-corridor-node">
            <strong>{region.shortName}</strong>
            <span>{region.dischargePorts[0]}</span>
          </div>
        </div>

        <div className="sg-corridor-meta">
          <span>
            {product.name} · HS {product.hsCode}
          </span>
          <span>
            <Truck size={15} aria-hidden="true" /> {region.transitTimeFromIndia}
          </span>
          <span>
            <FileText size={15} aria-hidden="true" /> {region.importAuthority}
          </span>
        </div>

        <div className="sg-corridor-ports">
          <span className="sg-corridor-ports-label">Destination ports &amp; gates</span>
          <ul>
            {region.dischargePorts.map((port) => (
              <li key={port}>{port}</li>
            ))}
          </ul>
        </div>

        <div className="sg-corridor-actions">
          <a className="sg-button" href={`/exports/${lane.slug}`}>
            View {region.shortName} corridor <ArrowRight size={17} aria-hidden="true" />
          </a>
          <a className="sg-text-link" href={`/products/${product.slug}`}>
            {product.name} details
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: SITE_URL + hero.src },
      { property: "og:image:alt", content: "Indian rice, pulses, spices and onions at harvest" },
      { name: "twitter:image", content: SITE_URL + hero.src },
    ],
    links: [
      { rel: "canonical", href: SITE_URL + "/" },
      { rel: "alternate", hrefLang: "en", href: SITE_URL + "/" },
      { rel: "alternate", hrefLang: "ar", href: SITE_URL + "/ar" },
      { rel: "alternate", hrefLang: "fr", href: SITE_URL + "/fr" },
      { rel: "alternate", hrefLang: "ru", href: SITE_URL + "/ru" },
      { rel: "alternate", hrefLang: "x-default", href: SITE_URL + "/" },
      {
        rel: "preload",
        as: "image",
        href: hero.src,
        imageSrcSet: heroSrcSet,
        imageSizes: heroSizes,
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(buildWebSiteSchema()),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(buildCorporationSchema()),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildFaqPageSchema(questions.map(([q, a]) => ({ question: q, answer: a }))),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(buildWebPageSchema(title, description, "/")),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(buildExportClearanceHowToSchema()),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#hero-image`,
          url: `${SITE_URL}${hero.src}`,
          contentUrl: `${SITE_URL}${hero.src}`,
          inLanguage: "en",
          caption: hero.alt,
          creditText: "Sheshaan Global Agricultural Exports",
          copyrightNotice: "© 2026 Sheshaan Global. All rights reserved.",
          representativeOfPage: true,
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          "@id": `${SITE_URL}/#corridor-lanes`,
          name: "Sheshaan Global dedicated export corridors",
          description: `Dedicated port-to-port agricultural export lanes from India to ${new Set(corridors.map((c) => c.region.shortName)).size} destination markets.`,
          numberOfItems: corridors.length,
          itemListElement: corridors.map(({ lane, region, product }) => ({
            "@type": "ListItem",
            name: `${product.name} exporter to ${region.shortName}`,
            url: `${SITE_URL}/exports/${lane.slug}`,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          "@id": `${SITE_URL}/#catalogue-items`,
          name: "Sheshaan Global agricultural export lines",
          description: `${MASTER_COMMODITIES.length} Indian agricultural commodities available for bulk international procurement.`,
          numberOfItems: MASTER_COMMODITIES.length,
          itemListElement: MASTER_COMMODITIES.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            url: `${SITE_URL}/products/${item.slug}`,
          })),
        }),
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main className="sg-home sg-approved">
      <section className="sg-lead-section" id="home" aria-labelledby="hero-title">
        <div className="sg-lead-visual">
          <img
            className="sg-lead-photo"
            {...hero}
            srcSet={heroSrcSet}
            sizes={heroSizes}
            fetchPriority="high"
          />
          <div className="sg-hero-scrim" aria-hidden="true" />
          <div className="sg-hero-grain" aria-hidden="true" />
        </div>
        <div className="sg-lead-inner">
          <div className="sg-lead-copy">
            <SectionLabel className="sg-hero-in">
              Indian Agricultural Commodities Exporter
            </SectionLabel>
            <h1 id="hero-title">
              <span className="sg-hero-in">Exporting Indian</span>{" "}
              <span className="sg-hero-in">Agricultural Commodities</span>{" "}
              <em className="sg-hero-in">to Global Markets</em>
            </h1>
            <p className="sg-mock-lead sg-hero-in">
              Reliable sourcing, stringent quality assurance, complete documentation, and timely
              exports — delivering India&apos;s finest farm produce to buyers worldwide.
            </p>
            <div className="sg-actions sg-hero-in">
              <a className="sg-button" href="/products">
                Explore Products <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a className="sg-button sg-button-outline" href="#inquiry">
                <FileText size={17} aria-hidden="true" />
                Request a Quote
              </a>
            </div>
            <div className="sg-hero-meta sg-hero-in" aria-label="Company at a glance">
              <span>
                <Package size={14} aria-hidden="true" /> {MASTER_COMMODITIES.length} commodities
              </span>
              <span>
                <ShieldCheck size={14} aria-hidden="true" /> IEC &amp; APEDA registered
              </span>
              <span>
                <Globe2 size={14} aria-hidden="true" /> {sourcingRegions.length} sourcing regions
              </span>
            </div>
          </div>
        </div>
        <div className="sg-scroll-cue" aria-hidden="true">
          Scroll
          <span>
            <ChevronRight size={15} style={{ transform: "rotate(90deg)" }} />
          </span>
        </div>
      </section>

      <aside className="sg-mock-trust" id="why" aria-label="Why buyers work with Sheshaan">
        <ul className="sg-container" data-stagger>
          <li>
            <Package aria-hidden="true" />
            <div>
              <strong>Product Portfolio</strong>
              <span>{MASTER_COMMODITIES.length} catalogue entries</span>
            </div>
          </li>
          <li>
            <BadgeCheck aria-hidden="true" />
            <div>
              <strong>Quality Assured</strong>
              <span>Specification-based quality checks</span>
            </div>
          </li>
          <li>
            <Globe2 aria-hidden="true" />
            <div>
              <strong>International Supply</strong>
              <span>Supporting international importers</span>
            </div>
          </li>
          <li>
            <a href="#certifications">
              <ShieldCheck aria-hidden="true" />
              <div>
                <strong>Export Compliance</strong>
                <span>GST, IEC and CDB registrations</span>
              </div>
            </a>
          </li>
        </ul>
      </aside>

      <div className="sg-marquee" aria-hidden="true">
        <div className="sg-marquee-track">
          {[0, 1].map((rep) => (
            <span key={rep} style={{ display: "contents" }}>
              {marqueeGroups.map((g) => (
                <span className="sg-marquee-item" key={`${rep}-${g}`}>
                  <span className="sg-marquee-dot" />
                  {g}
                  <small>Export line</small>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <section className="sg-stats" aria-label="Sheshaan Global by the numbers">
        <div className="sg-container">
          <div className="sg-stats-grid" data-stagger>
            {stats.map((s) => (
              <StatFigure key={s.label} {...s} />
            ))}
          </div>
        </div>
      </section>

      <section className="sg-container sg-section" id="flagships">
        <div className="sg-flagship-head">
          <div>
            <SectionLabel>Featured Export Lines</SectionLabel>
            <h2>
              Flagship <span>Commodities</span>
            </h2>
          </div>
          <a className="sg-text-link" href="/products">
            View Full Catalogue <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
        <FlagshipCarousel />
      </section>

      <section className="sg-container sg-section" id="products">
        <div className="sg-section-head">
          <div>
            <SectionLabel>Our Products</SectionLabel>
            <h2>
              Our Agricultural <span>Commodities</span>
            </h2>
            <p>
              A diversified portfolio of agricultural commodities sourced from India&apos;s leading
              producing regions, available for bulk international procurement.
            </p>
          </div>
          <a className="sg-text-link" href="/products">
            Browse by category <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="sg-mock-categories" data-stagger>
          {portfolio.map((item) => (
            <a
              key={item.filters}
              href={portfolioLink(item.filters)}
              className="sg-product-card"
            >
              <div className="sg-product-img">
                <img
                  {...sheshaanImage(`products/${categoryImages[item.filters]}.webp`)}
                  loading="lazy"
                  decoding="async"
                />
                <span className="sg-product-badge">{item.name}</span>
              </div>
              <div className="p-4">
                <h3 className="text-base font-semibold text-[var(--sg-ink)]">
                  {item.filters === "spices" ? "Spices" : item.name}
                </h3>
                <p className="mt-1 text-sm text-[var(--sg-muted)]">{item.examples}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="sg-container sg-section" id="commodity-finder">
        <div>
          <SectionLabel>Catalogue Quick Look</SectionLabel>
          <h2>
            Find Your <span>Commodity</span>
          </h2>
          <p>
            Search all {MASTER_COMMODITIES.length} catalogued items by name, category or HS code, or
            filter by commodity group.
          </p>
        </div>
        <CommodityFinder />
      </section>

      <section className="sg-deep-band" id="sourcing">
        <div className="sg-container sg-section">
          <div className="sg-section-head">
            <div>
              <SectionLabel>Sourcing Network</SectionLabel>
              <h2>
                Grown Across <span>India&apos;s Produce Belts</span>
              </h2>
              <p>
                Producers and processing partners across six sourcing regions, coordinated through
                one export desk.
              </p>
            </div>
            <a className="sg-text-link" href="/about#sourcing">
              Sourcing details <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="sg-sourcing-grid" data-stagger>
            {sourcingRegions.map(([region, , , note]) => (
              <div className="sg-sourcing-card" key={region}>
                <MapPin size={18} aria-hidden="true" />
                <div>
                  <span className="sg-sourcing-region">{region}</span>
                  <p>{note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sg-mock-band" id="about">
        <div className="sg-container sg-section sg-mock-editorial">
          <figure className="sg-sourcing-photo">
            <img
              {...sheshaanImage("company/sourcing-market.webp")}
              loading="lazy"
              decoding="async"
            />
            <figcaption>Illustrative agricultural sourcing scene</figcaption>
          </figure>
          <div>
            <SectionLabel>About Sheshaan Global</SectionLabel>
            <h2>
              Your Sourcing Partner
              <br />
              in Indian Agriculture.
            </h2>
            <p>
              Sheshaan Global is an Indian agricultural commodities merchant exporter. We work with
              producers and processing partners to supply international importers, distributors and
              food manufacturers.
            </p>
            <p>
              We source bulk orders against the buyer’s grade, packaging and destination
              requirements. We document the agreed specification before procurement so it can guide
              inspection and provide a consistent basis for long-term supply.
            </p>
            <div className="sg-mock-about-points">
              <span>
                <Sprout aria-hidden="true" /> Trusted Sourcing Across India
              </span>
              <span>
                <Users aria-hidden="true" /> Supplier &amp; Producer Network
              </span>
              <span>
                <ClipboardCheck aria-hidden="true" /> Specification-Based Quality
              </span>
            </div>
            <a className="sg-text-link" href="/about">
              About Sheshaan Global <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="sg-container sg-section" id="leadership">
        <SectionLabel>Leadership</SectionLabel>
        <h2>The People Behind the Desk</h2>
        <p>
          A focused team accountable for sourcing, quality and the buyer relationship, end to end.
        </p>
        <div className="sg-team" data-stagger>
          {leadership.map((person) => (
            <div className="sg-team-card" key={person.name}>
              <div className="sg-team-avatar" aria-hidden="true">
                {person.initials}
              </div>
              <h3>{person.name}</h3>
              <span className="sg-team-role">{person.role}</span>
              <p>{person.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sg-mock-band" id="values">
        <div className="sg-container sg-section">
          <div>
            <SectionLabel>How We Operate</SectionLabel>
            <h2>
              Principles Behind Every <span>Shipment</span>
            </h2>
            <p>
              The operating commitments that keep our supply reliable from first inquiry to post-
              shipment support.
            </p>
          </div>
          <div className="sg-values-grid" data-stagger>
            {valuePillars.map(([title, text], index) => {
              const Icon = valueIcons[index] ?? Landmark;
              return (
                <div className="sg-value-item" key={title}>
                  <Icon size={20} aria-hidden="true" />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sg-container sg-section">
        <SectionLabel>Export Capabilities</SectionLabel>
        <h2>End-to-End Export Support</h2>
        <p>
          Commodity sourcing, inspection, documentation and coordination for international orders.
        </p>
        <div className="sg-mock-capabilities">
          {capabilities.map(({ Icon, title, text }) => (
            <div key={title}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <figure className="sg-capability-photos">
          <div>
            <img
              {...sheshaanImage("company/warehouse-storage.webp")}
              loading="lazy"
              decoding="async"
            />
            <img
              {...sheshaanImage("company/bulk-packaging.webp")}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>Illustrative warehouse and bulk packaging scenes</figcaption>
        </figure>
      </section>

      <section className="sg-mock-band">
        <div className="sg-container sg-section sg-mock-editorial sg-mock-quality">
          <figure className="sg-quality-photo">
            <img
              {...sheshaanImage("company/quality-inspection.webp")}
              loading="lazy"
              decoding="async"
            />
            <figcaption>Illustrative inspection scene</figcaption>
          </figure>
          <div>
            <SectionLabel>Quality Assurance</SectionLabel>
            <h2>
              Quality Without <span>Compromise</span>
            </h2>
            <p>
              We agree commodity quality parameters with the buyer before order confirmation. Checks
              reflect the commodity, end use and destination requirements.
            </p>
            <ul>
              {checks.map((check) => (
                <li key={check}>
                  <CircleCheck size={16} aria-hidden="true" />
                  {check}
                </li>
              ))}
            </ul>
            <a className="sg-text-link" href="/quality">
              Quality Assurance Details <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="sg-container sg-section" id="markets">
        <span id="regions" className="sg-anchor" />
        <MarketRegions compact />
      </section>

      <section className="sg-container sg-section" id="corridors">
        <div className="sg-section-head">
          <div>
            <SectionLabel>Destination Corridors</SectionLabel>
            <h2>
              Port-to-Port <span>Trade Lanes</span>
            </h2>
            <p>
              Select a destination to see the commodity line, transit window, discharge ports and
              import authority for that lane — with the dedicated corridor specifications one click
              away.
            </p>
          </div>
          <a className="sg-text-link" href="/exports">
            All export corridors <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
        <CorridorsExplorer />
      </section>

      <section className="sg-container sg-section" id="buyers">
        <div>
          <SectionLabel>Who We Serve</SectionLabel>
          <h2>
            Buyer Segments by <span>Destination</span>
          </h2>
          <p>
            Each dedicated corridor is built around a specific commercial profile — the buyers,
            importers and distribution channels that lane serves.
          </p>
        </div>
        <div className="sg-segments" data-stagger>
          {buyerSegments.map(({ region, segment, href }) => (
            <a className="sg-segment-card" key={region.slug} href={href}>
              <span className="sg-segment-code" aria-hidden="true">
                {region.isoCode}
              </span>
              <h3>{region.shortName}</h3>
              <p>{segment}</p>
              <span className="sg-segment-cta">
                View lane <ArrowRight size={15} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="sg-mock-band" id="certifications">
        <span id="certs" className="sg-anchor" />
        <div className="sg-container sg-section">
          <SectionLabel>Certifications &amp; Compliance</SectionLabel>
          <h2>Registered, Compliant &amp; Export Ready</h2>
          <p>
            View the company’s business and trade registrations. Phytosanitary and other
            shipment-specific certificates are confirmed separately for each order.
          </p>
          <CompanyDocuments />
        </div>
      </section>

      <section className="sg-credentials" aria-label="Company registrations and certifications">
        <div className="sg-container">
          <div className="sg-cred-ribbon" data-stagger>
            {credentials.map((cred) => {
              const Icon = credentialIcons[cred.id as keyof typeof credentialIcons] ?? BadgeCheck;
              return (
                <div className="sg-cred-chip" key={cred.id}>
                  <Icon size={22} aria-hidden="true" />
                  <div>
                    <strong>{cred.name}</strong>
                    <span>{cred.short}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="sg-cred-note">
            Registered with the issuing authorities listed above. Shipment-specific certificates
            (phytosanitary, origin, analysis) are confirmed per order.
          </p>
        </div>
      </section>

      <section className="sg-container sg-section" id="process">
        <SectionLabel>The Export Process</SectionLabel>
        <h2>A Simple &amp; Transparent Export Process</h2>
        <p>From your first requirement to shipment coordination.</p>
        <ExportProcess detailed />
      </section>

      <section className="sg-mock-band" id="commercial">
        <div className="sg-container sg-section sg-mock-editorial">
          <div>
            <SectionLabel>Commercial Framework</SectionLabel>
            <h2>
              Terms That Back <span>Every Order</span>
            </h2>
            <p>
              The commercial ground rules we work under, stated up front so buyers know exactly what
              to expect from quotation to post-shipment.
            </p>
            <ul className="sg-terms-list" data-stagger>
              {commercialTerms.map(([term, detail]) => (
                <li key={term}>
                  <CircleCheck size={17} aria-hidden="true" />
                  <div>
                    <strong>{term}</strong>
                    <span>{detail}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="sg-docs-title">Documents We prepare</h3>
            <p>
              The commercial and export documentation we can prepare for an order, confirmed in
              writing before procurement.
            </p>
            <ul className="sg-docs-list" data-stagger>
              {shipmentDocuments.map(([doc, note]) => (
                <li key={doc}>
                  <FileText size={15} aria-hidden="true" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sg-container sg-section" id="resources">
        <SectionLabel>Trade Resources</SectionLabel>
        <h2>Buyer Guides &amp; Market Insights</h2>
        <p>Practical information for international commodity buyers.</p>
        <div className="sg-mock-resources">
          {resources.map(([name, text, href, image]) => (
            <a key={href} href={href}>
              <img {...sheshaanImage(`resources/${image}.webp`)} loading="lazy" decoding="async" />
              <div>
                <h3>{name}</h3>
                <p>{text}</p>
                <span className="sr-only">Read more</span>
                <ArrowRight size={16} aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="sg-container sg-section sg-mock-faq" id="faq">
        <div>
          <SectionLabel>FAQs</SectionLabel>
          <h2>Frequently Asked Questions</h2>
          <p>Answers to common questions from international buyers.</p>
        </div>
        <div className="sg-faq" data-stagger>
          {questions.map(([question, answer, href, linkLabel]) => (
            <details
              key={question}
              className="sg-faq-item"
              data-stagger
            >
              <summary>
                <span className="sg-faq-icon">
                  <Plus size={16} />
                </span>
                {question}
              </summary>
              <div className="sg-faq-body">
                <p>
                  {answer}
                  {href && (
                    <>
                      {" "}
                      <a href={href} className="text-[var(--sg-green)] font-medium underline underline-offset-3 hover:text-[var(--sg-gold-text)]">
                        {linkLabel}
                      </a>
                    </>
                  )}
                </p>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="sg-cta-band" aria-labelledby="cta-title">
        <div className="sg-container sg-cta-inner">
          <div>
            <SectionLabel>Start an Inquiry</SectionLabel>
            <h2 id="cta-title">
              Let&apos;s Move Your <em>Next Container.</em>
            </h2>
            <p className="sg-cta-copy">
              Share your commodity, quantity and destination. Our export team will review your
              requirements and prepare a commercial offer with the right port and delivery terms.
            </p>
          </div>
          <div className="sg-cta-actions">
            <a className="sg-button" href="/contact#inquiry">
              Request a Quotation <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a
              className="sg-button sg-button-gold"
              href={`https://wa.me/${company.whatsappRaw}`}
              target="_blank"
              rel="noreferrer"
            >
              <Phone size={16} aria-hidden="true" /> Message on WhatsApp
            </a>
            <span className="sg-cta-contact">
              Or email <a href={`mailto:${company.email}`}>{company.email}</a>
            </span>
          </div>
        </div>
      </section>

      <BuyerInquiry homepage />
    </main>
  );
}
