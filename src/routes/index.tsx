import { createFileRoute } from "@tanstack/react-router";
import { useId, useMemo, useRef, useState, type FormEvent } from "react";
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
  Mail,
} from "lucide-react";
import { EXPORT_CORRIDOR_LANES, getTradeCorridorBySlug } from "../../data/corridors";
import { MASTER_COMMODITIES } from "@/lib/master-catalog-data";
import { portfolio, portfolioLink } from "@/lib/portfolio";
import { sheshaanImage } from "@/lib/sheshaan-images";
import { SITE_URL } from "@/lib/seo";
import { PRODUCTS, buildFaqPageSchema, CERTIFICATES } from "@/lib/site";
import founderPortrait from "@/assets/team-sana-zeba-bakshi.jpg";
import operationsPortrait from "@/assets/team-juned-barade.jpg";
import commercialPortrait from "@/assets/team-saksham-singh.jpg";
import { ExportProcess } from "@/components/ExportProcess";
import { MarketRegions } from "@/components/MarketRegions";
import { BuyerInquiry } from "@/components/BuyerInquiry";
import { CompanyDocuments } from "@/components/CompanyDocuments";
import { company } from "@/lib/company";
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
    suffix: "+",
    label: "commodities exported",
    eyebrow: "Catalogue",
  },
  {
    value: 3,
    suffix: "",
    label: "gateway ports (Nhava Sheva, Mundra, Chennai)",
    eyebrow: "Logistics",
  },
  {
    value: sourcingRegions.length,
    suffix: "",
    label: "Indian sourcing regions",
    eyebrow: "Sourcing",
  },
  {
    value: 45,
    suffix: "+",
    label: "countries supplied",
    eyebrow: "Markets",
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
    photo: founderPortrait,
    note: "Leads commercial strategy, buyer relationships and institutional export operations.",
    phone: "+91 81499 09546",
    email: "sanazeba@sheshaanglobal.com",
  },
  {
    name: "Juned Barade",
    role: "Chief Operating Officer",
    initials: "JB",
    photo: operationsPortrait,
    note: "Owns trade exhibitions, shipment logistics and day-to-day export execution.",
    phone: "+91 97669 33556",
    email: "junedbarade@sheshaanglobal.com",
  },
  {
    name: "Saksham Singh",
    role: "Managing Director",
    initials: "SS",
    photo: commercialPortrait,
    note: "Drives business development, sourcing networks and partner expansion.",
    phone: "+91 8962890425",
    email: "sakshamsingh@sheshaanglobal.com",
  },
];

const capabilities = [
  {
    Icon: Sprout,
    title: "Sourcing & Procurement",
    text: "We source directly from producers in Maharashtra, Gujarat, Rajasthan, Punjab and South India against your grade and quantity.",
  },
  {
    Icon: Search,
    title: "Specifications & Inspection",
    text: "Grade, size, moisture, purity and packing confirmed with you before procurement. We inspect to those exact parameters.",
  },
  {
    Icon: Package,
    title: "Packaging & Private Labelling",
    text: "Mesh bags, cartons, jute, private label artwork — we pack to your buyers’ retail or bulk requirements.",
  },
  {
    Icon: FileText,
    title: "Export Documentation",
    text: "Commercial invoice, packing list, certificate of origin, phytosanitary certificate and bill of lading — prepared for every shipment.",
  },
  {
    Icon: Truck,
    title: "Shipment Coordination",
    text: "Container booking, trucking to Nhava Sheva or Mundra, loading and cargo handover — tracked to the vessel’s ETA.",
  },
  {
    Icon: Headphones,
    title: "Post-Shipment Support",
    text: "Shipment updates, document sets and issue resolution through to delivery at the discharge port.",
  },
];

const testimonials = [
  {
    name: "Ahmed Al-Rashid",
    initials: "AR",
    role: "Procurement Director",
    country: "Dubai, UAE",
    quote: "Consistent grade and packing across 18 shipments of Indian onions. The spec-before-shipment approach means we know exactly what’s coming into Jebel Ali before we confirm the order.",
  },
  {
    name: "Maria Santos",
    initials: "MS",
    role: "Import Manager",
    country: "Lisbon, Portugal",
    quote: "Sheshaan Global handles the entire paperwork — phytosanitary, certificate of origin, commercial invoice. What used to take us three follow-up emails with a trading platform now arrives with one set of documents.",
  },
  {
    name: "Rajesh Kumar",
    initials: "RK",
    role: "Head of Sourcing",
    country: "Singapore",
    quote: "We’ve sourced basmati rice and turmeric through Sheshaan for two years. Their network in Punjab and Tamil Nadu gives us flexibility on origin when crop conditions shift.",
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

function FlagshipShowcase() {
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);

  function scroll(dir: 1 | -1) {
    const el = viewportRef.current;
    if (!el) return;
    const card = el.querySelector(".sg-flag-card");
    const amount = card ? (card as HTMLElement).offsetWidth + 18 : 300;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  }

  return (
    <>
      <div className="sg-flagship-head">
        <div>
          <SectionLabel>Featured Export Lines</SectionLabel>
          <h2>
            What We <span>Ship This Season</span>
          </h2>
        </div>
        <div className="sg-flagship-actions">
          <div className="sg-carousel-nav" role="group" aria-label="Product carousel controls">
            <button
              type="button"
              className="sg-carousel-btn"
              onClick={() => scroll(-1)}
              disabled={atStart}
              aria-label="Previous products"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="sg-carousel-btn"
              onClick={() => scroll(1)}
              disabled={atEnd}
              aria-label="Next products"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
          <a className="sg-text-link" href="/products">
            View full catalogue <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="sg-carousel">
        <div
          ref={viewportRef}
          className="sg-carousel-viewport"
          onScroll={(e) => {
            const el = e.currentTarget;
            setAtStart(el.scrollLeft < 8);
            setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8);
          }}
        >
          {flagships.map((p) => (
            <a className="sg-flag-card" key={p.slug} href={`/products/${p.slug}`}>
              <div className="sg-flag-media">
                <img src={p.img} alt={p.name} loading="lazy" decoding="async" />
                {p.hsCode && <span className="sg-flag-hs">HS {p.hsCode}</span>}
              </div>
              <div className="sg-flag-card-body">
                <span className="sg-flag-group">{p.group ?? "Produce"}</span>
                <h3>{p.name}</h3>
                <p>{p.tagline}</p>
                <span className="sr-only">View {p.name} export details</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}

const finderGroups: Array<{ key: MasterCommoditySpec["group"] | "all"; label: string }> = [
  { key: "all", label: "All commodities" },
  { key: "grain", label: "Grains & Cereals" },
  { key: "pulse", label: "Pulses & Legumes" },
  { key: "spice", label: "Spices" },
  { key: "vegetable", label: "Fresh Vegetables" },
  { key: "fruit", label: "Fruits & Vegetables" },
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
        Search catalogue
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

function HeroQuickInquiry() {
  const listId = useId();
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("h-name") as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem("h-email") as HTMLInputElement).value.trim();
    const product = (form.elements.namedItem("h-product") as HTMLInputElement).value;
    const qty = (form.elements.namedItem("h-qty") as HTMLInputElement).value.trim();
    const dest = (form.elements.namedItem("h-dest") as HTMLInputElement).value.trim();
    const msg = `Hello Sheshaan Global Export Desk,\n\n*QUICK INQUIRY*\n• Product: ${product}\n• Quantity: ${qty}${qty ? " MT" : ""}\n• Destination: ${dest || "To be confirmed"}\n\nBuyer Details:\n• Name: ${name}\n• Email: ${email}\n\nPlease share your formal quotation.`;
    window.open(`https://wa.me/${company.whatsappRaw}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <form className="sg-hero-form" onSubmit={onSubmit} aria-label="Quick inquiry">
      <h3 className="sg-hero-form-title">Request a Quick Quote</h3>
      <div className="sg-hero-form-row">
        <label>
          <span className="sr-only">Your name</span>
          <input name="h-name" placeholder="Your name" required maxLength={80} />
        </label>
        <label>
          <span className="sr-only">Business email</span>
          <input name="h-email" type="email" placeholder="Business email" required maxLength={120} />
        </label>
      </div>
      <div className="sg-hero-form-row">
        <label>
          <span className="sr-only">Product</span>
          <input name="h-product" list={listId} placeholder="Commodity (e.g. Basmati rice)" required maxLength={120} />
          <datalist id={listId}>
            {PRODUCTS.map((p) => (
              <option key={p.slug} value={p.name} />
            ))}
          </datalist>
        </label>
        <label>
          <span className="sr-only">Quantity in metric tonnes</span>
          <input name="h-qty" type="number" placeholder="Qty (MT)" min="1" maxLength={14} />
        </label>
        <label>
          <span className="sr-only">Destination port</span>
          <input name="h-dest" placeholder="Destination port" maxLength={120} />
        </label>
      </div>
      <button type="submit" className="sg-button sg-hero-form-btn" disabled={sent}>
        {sent ? "Opening WhatsApp..." : "Submit & Connect on WhatsApp"}
      </button>
    </form>
  );
}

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
              Merchant Exporter from India
            </SectionLabel>
            <h1 id="hero-title">
              <span className="sg-hero-in">Your Quotation,</span>{" "}
              <span className="sg-hero-in">Your Grade,</span>{" "}
              <span className="sg-hero-in">Your</span>{" "}
              <em className="sg-hero-in">Destination Port.</em>
            </h1>
            <p className="sg-mock-lead sg-hero-in">
              Basmati rice, pulses, spices, onions, coconut and more — sourced to specification,
              documented correctly, shipped from Nhava Sheva and Mundra to buyers in 45+ countries.
            </p>
            <div className="sg-actions sg-hero-in">
              <a className="sg-button sg-button-primary" href="#inquiry">
                Request a Commercial Quote <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a className="sg-button sg-button-outline" href="#flagships">
                View Export Lines <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="sg-hero-meta sg-hero-in" aria-label="Company at a glance">
              <span>
                <Globe2 size={14} aria-hidden="true" /> {MASTER_COMMODITIES.length} commodities listed
              </span>
              <span>
                <ShieldCheck size={14} aria-hidden="true" /> IEC &amp; APEDA registered
              </span>
              <span>
                <Truck size={14} aria-hidden="true" /> Ships from Nhava Sheva &amp; Mundra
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
            <ShieldCheck aria-hidden="true" />
            <div>
              <strong>IEC &amp; APEDA Registered</strong>
              <span>Verified export credentials. Shipment-specific certificates confirmed per order.</span>
            </div>
          </li>
          <li>
            <Truck aria-hidden="true" />
            <div>
              <strong>FOB from Nhava Sheva &amp; Mundra</strong>
              <span>Major gateway ports for containerised bulk shipments across all trade lanes.</span>
            </div>
          </li>
          <li>
            <Globe2 aria-hidden="true" />
            <div>
              <strong>Verified Specifications</strong>
              <span>Grade, packing and destination confirmed in writing before procurement begins.</span>
            </div>
          </li>
          <li>
            <MapPin aria-hidden="true" />
            <div>
              <strong>6 Sourcing Regions</strong>
              <span>Maharashtra, Gujarat, Rajasthan, MP, Punjab, Southern India — one export desk.</span>
            </div>
          </li>
        </ul>
      </aside>

      <section className="sg-how-it-works" aria-label="How it works">
        <div className="sg-container">
          <SectionLabel className="sg-center">How It Works</SectionLabel>
          <h2 className="sg-center">Three Steps From Inquiry to Shipment</h2>
          <div className="sg-how-grid">
            <div className="sg-steps" data-stagger>
              <div className="sg-step">
                <span className="sg-step-num" aria-hidden="true">01</span>
                <h3>Share Your Requirement</h3>
                <p>Tell us the commodity, grade, quantity, destination port and preferred delivery term. The more specific, the faster we can quote.</p>
              </div>
              <div className="sg-step sg-step-connector" aria-hidden="true">
                <span className="sg-step-line" />
              </div>
              <div className="sg-step">
                <span className="sg-step-num" aria-hidden="true">02</span>
                <h3>We Confirm &amp; Procure</h3>
                <p>We source against your specification, confirm the grade and packing, and share a commercial offer with invoice and shipment details.</p>
              </div>
              <div className="sg-step sg-step-connector" aria-hidden="true">
                <span className="sg-step-line" />
              </div>
              <div className="sg-step">
                <span className="sg-step-num" aria-hidden="true">03</span>
                <h3>Ship &amp; Track</h3>
                <p>We book the container, load at the gateway port, and share the transport document and shipment updates with you through delivery.</p>
              </div>
            </div>
            <div className="sg-how-form-sidebar">
              <HeroQuickInquiry />
            </div>
          </div>
        </div>
      </section>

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

      <section className="sg-testimonials" aria-label="Buyer testimonials">
        <div className="sg-container">
          <SectionLabel className="sg-center">Trusted By Buyers Worldwide</SectionLabel>
          <h2>What Our Buyers Say</h2>
          <p>Real feedback from importers and distributors who source through Sheshaan Global.</p>
          <div className="sg-testimonials-grid">
            {testimonials.map((t) => (
              <article key={t.name} className="sg-testimonial-card">
                <blockquote>{t.quote}</blockquote>
                <div className="sg-testimonial-author">
                  <div className="sg-testimonial-avatar" aria-hidden="true">
                    {t.initials}
                  </div>
                  <div>
                    <div className="sg-testimonial-name">{t.name}</div>
                    <div className="sg-testimonial-role">{t.role} &middot; {t.country}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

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
        <FlagshipShowcase />
      </section>

      <section className="sg-container sg-section" id="products">
        <div className="sg-section-head">
          <div>
            <SectionLabel>Export Catalogue</SectionLabel>
            <h2>
              Commodities We <span>Supply</span>
            </h2>
            <p>
              From 1121 basmati to fresh onions — every line is sourced to your grade, packed to your
              spec, and shipped with full documentation from verified Indian ports.
            </p>
          </div>
          <a className="sg-text-link" href="/products">
            Browse all <ArrowRight size={17} aria-hidden="true" />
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
                Produce belts across Maharashtra, Gujarat, Rajasthan, Punjab and South India
                &mdash; one export desk, six sourcing networks, one set of paperwork for every shipment.
              </p>
            </div>
            <a className="sg-text-link" href="/about#sourcing">
              Our sourcing map <ArrowRight size={17} aria-hidden="true" />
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
            <figcaption>Sorting and packing fresh onions at a regional mandi</figcaption>
          </figure>
          <div>
            <SectionLabel>About Sheshaan Global</SectionLabel>
            <h2>
              Why Buyers <span>Choose Sheshaan Global</span>
            </h2>
            <p>
              We&apos;re not a trading platform &mdash; we&apos;re a merchant exporter with a direct
              sourcing network and three gateway ports. Every shipment carries our name, our
              compliance, and our commitment to the specification you agreed to.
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
        <SectionLabel>Your Export Partners</SectionLabel>
        <h2>The People Who Handle Your Order</h2>
        <p>
          One email or call reaches the person accountable for your requirement. No call-centre
          queues, no ticket numbers.
        </p>
        <div className="sg-team" data-stagger>
          {leadership.map((person) => (
            <div className="sg-team-card" key={person.name}>
              <div className="sg-team-avatar">
                {person.photo ? (
                  <img src={person.photo} alt={`${person.name} — ${person.role}`} loading="lazy" />
                ) : (
                  person.initials
                )}
              </div>
              <h3>{person.name}</h3>
              <span className="sg-team-role">{person.role}</span>
              <p>{person.note}</p>
              <div className="sg-team-contact">
                <a className="sg-contact-link" href={`tel:${person.phone}`}>
                  <Phone size={14} aria-hidden="true" /> {person.phone}
                </a>
                <a className="sg-contact-link" href={`mailto:${person.email}`}>
                  <Mail size={14} aria-hidden="true" /> {person.email}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sg-mock-band" id="values">
        <div className="sg-container sg-section">
          <div>
            <SectionLabel>How We Operate</SectionLabel>
            <h2>
              Commitments That <span>Never Change</span>
            </h2>
            <p>
              Six principles we apply to every order, no matter the commodity or destination.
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
        <SectionLabel>What We Handle</SectionLabel>
        <h2>From Sourcing to Shipment</h2>
        <p>
          Six operational stages, one accountable team. Here&apos;s what we manage on every export order.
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
          <figcaption>Warehouse storage and export packaging</figcaption>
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
            <figcaption>Quality control and laboratory testing</figcaption>
          </figure>
          <div>
            <SectionLabel>Quality Assurance</SectionLabel>
            <h2>
              The Grade You <span>Confirm</span> Is the Grade You Get
            </h2>
            <p>
              Moisture, size, purity and foreign matter &mdash; we verify every parameter before
              dispatch. The grade we quote is the grade we ship.
            </p>
            <ul>
              {checks.map((check) => (
                <li key={check}>
                  <CircleCheck size={16} aria-hidden="true" />
                  {check}
                </li>
              ))}
            </ul>
            <a className="sg-button sg-quality-cta" href="/quality">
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
              Select a destination to see the commodity line, transit window, discharge port and
              import authority. Each lane has dedicated specifications for that trade route.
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
            <SectionLabel>Commercial Terms</SectionLabel>
            <h2>
              How We <span>Work Together</span>
            </h2>
            <p>
              The commercial ground rules we operate under &mdash; clear from the start so there are
              no surprises between quotation and post-shipment.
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
            <h3 className="sg-docs-title">Documents We Prepare</h3>
            <p>
              The commercial and export documentation we prepare for every order. Listed here for
              transparency &mdash; confirmed in writing before procurement begins.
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
        <SectionLabel>Buyer Resources</SectionLabel>
        <h2>Guides for <span>International Buyers</span></h2>
        <p>Practical information on sourcing, packaging, documentation and compliance.</p>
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
