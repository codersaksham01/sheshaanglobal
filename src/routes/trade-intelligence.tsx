import { createFileRoute, Link } from "@tanstack/react-router";
import { PRODUCTS_CATALOG } from "@/lib/empirical-products";
import { TRADE_CORRIDOR_REGIONS, formatDualWeightUnit } from "../../data/corridors";
import { company } from "@/lib/company";
import { buildBreadcrumbJsonLd, buildPageHead, SITE_URL } from "@/lib/seo";

const TITLE = "Indian Agri Export Harvest Calendar & Grading Guides | Sheshaan Global";
const DESC =
  "Commodity-wise peak export windows and net loadability for 49 catalogued lines, with rice, chickpea, cashew and spice grading references. Export desk: info@sheshaanglobal.com.";
const HEAD = buildPageHead({
  title: TITLE,
  description: DESC,
  path: "/trade-intelligence",
  type: "article",
  imageAlt: "Harvest calendar and container loadability table for Indian agricultural exports",
});

const BREADCRUMB = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Trade Intelligence", path: "/trade-intelligence" },
]);

const ARTICLE = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${SITE_URL}/trade-intelligence#article`,
  mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/trade-intelligence` },
  headline: "Indian Agricultural Export Harvest Calendar, Loadability & Grading Reference",
  description: DESC,
  datePublished: "2026-04-01",
  dateModified: "2026-12-10",
  author: {
    "@type": "Organization",
    name: company.name,
    url: company.website,
  },
  publisher: {
    "@type": "Organization",
    name: company.name,
    url: company.website,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/og-sheshaan-global-1200x630.png` },
  },
  image: `${SITE_URL}/og-sheshaan-global-1200x630.png`,
};

const GUIDES = [
  {
    eyebrow: "Rice Cluster",
    title: "Rice Grades, Processing & Broken Percentages",
    body: "Rice contracts specify variety (1121, 1509, Sugandha, IR64, Sona Masoori, Swarna), processing (raw, steam, creamy sella, golden sella), average grain length and broken tolerance — typically 1–2% for Basmati and 5–25% for non-Basmati grades. Bulk lots ship in 25kg or 50kg PP woven, BOPP or jute bags.",
    links: [
      { label: "Rice category", to: "/products/rice" },
      { label: "Basmati rice", to: "/products/indian-basmati-rice" },
    ],
  },
  {
    eyebrow: "Pulses & Legumes",
    title: "Kabuli vs Desi Chickpeas: Count, Sizing & Sortex",
    body: "Kabuli chickpeas are graded by seed count per 28.35g ounce (42/44, 44/46, 58/60, 60/62) and kernel diameter (7–12mm). Desi chickpeas and split chana dal are checked on purity, moisture, admixture and Sortex colour sorting for flour milling, canning and retail packing.",
    links: [
      { label: "Pulses & legumes", to: "/products/pulses-legumes" },
      { label: "Chickpeas", to: "/products/chickpeas" },
    ],
  },
  {
    eyebrow: "Nuts & Dry Fruits",
    title: "Cashew Kernel Grades W180, W240, W320 & Transit Packing",
    body: "Whole white cashew kernels follow AFI/CEPC counts per pound: W180 (170–180/lb), W240 (220–240/lb), W320 (300–320/lb), with splits (WS, LWP, SWP). Ocean shipments use CO2/N2-flushed flexi-pouches or vacuum tins, with aflatoxin and moisture verified per lot.",
    links: [
      { label: "Nuts & dry fruits", to: "/products/dry-fruits-nuts" },
      { label: "Bulk quotation", to: "/contact" },
    ],
  },
  {
    eyebrow: "Spices",
    title: "Spice Actives, Steam Sterilization & MRL Testing",
    body: "Spice lots are bought against measurable actives — curcumin in turmeric, volatile oil in cumin and green cardamom, piperine in black pepper, ASTA colour in red chillies — with ETO-free steam sterilization and EU-MRL or aflatoxin testing by an accredited lab where the destination requires it.",
    links: [
      { label: "Whole & ground spices", to: "/products/whole-ground-spices" },
      { label: "Quality & lab testing", to: "/quality" },
    ],
  },
];

const FAQS = [
  {
    question: "How are Indian rice grades and broken percentages specified in bulk export contracts?",
    answer:
      "Commercial rice contracts specify variety (1121, 1509, Sugandha, IR64, Sona Masoori, Swarna), processing (Raw, Steam, Creamy Sella, Golden Sella), average grain length, and broken tolerance (typically 1%–2% for Basmati and 5%–25% for non-Basmati grades), shipped in 25kg/50kg PP woven, BOPP, or jute bags.",
  },
  {
    question: "What is the difference between Kabuli and Desi chickpea export grading?",
    answer:
      "Kabuli chickpeas are graded by seed count per 28.35g ounce (such as 42/44, 44/46, 58/60, 60/62) and diameter (7mm–12mm), whereas Desi chickpeas and split chana dal are evaluated by purity, moisture, admixture and Sortex colour sorting.",
  },
  {
    question: "How are Indian cashew kernel grades W180, W240 and W320 classified?",
    answer:
      "Whole white cashew kernels are classified under AFI/CEPC counts per pound: W180 (170–180/lb), W240 (220–240/lb), W320 (300–320/lb), packed in CO2/N2-flushed flexi-pouches or vacuum tins with aflatoxin and moisture verification.",
  },
  {
    question: "What testing and sterilization options apply to bulk Indian spice exports?",
    answer:
      "Industrial spice procurement evaluates active parameters such as curcumin in turmeric, volatile oil in cumin and cardamom, piperine in black pepper, and ASTA colour in red chillies, supported by ETO-free steam sterilization and accredited EU-MRL / aflatoxin laboratory testing.",
  },
];

export const Route = createFileRoute("/trade-intelligence")({
  head: () => ({
    meta: HEAD.meta,
    links: HEAD.links,
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(BREADCRUMB) },
      { type: "application/ld+json", children: JSON.stringify(ARTICLE) },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }),
      },
    ],
  }),
  component: TradeIntelligenceRouteComponent,
});

function TradeIntelligenceRouteComponent() {
  return (
    <main className="sg-home sg-enterprise">
      <section className="sg-container sg-section sg-catalogue-intro">
        <nav className="sg-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <span aria-current="page">Trade Intelligence</span>
        </nav>
        <h1>Indian Agricultural Trade Intelligence &amp; Procurement Guides</h1>
        <p className="sg-lead">
          Peak harvest windows, container loadability and commodity grading references,
          compiled from origin-cluster sourcing. Use them to specify a commercial import inquiry.
        </p>
        <div className="sg-actions">
          <Link to="/packaging" className="sg-button sg-button-outline">
            Bulk Packaging
          </Link>
          <Link to="/trade-compliance" className="sg-button sg-button-outline">
            Trade Documentation
          </Link>
        </div>
      </section>

      <section className="sg-container sg-section" aria-labelledby="harvest-matrix">
        <h2 id="harvest-matrix">
          Harvest Seasonality &amp; Container Loadability — 49 Commodity Lines
        </h2>
        <p>
          Peak export windows by origin cluster and indicative net load per container. Onions and
          chillies are seasonal; grains, pulses and spices run year-round against the grade
          specified in the proforma.
        </p>
        <div className="about-table-scroll">
          <table className="about-table">
            <thead>
              <tr>
                <th scope="col">HS Code</th>
                <th scope="col">Commodity</th>
                <th scope="col">Origin Cluster</th>
                <th scope="col">Peak Export Window</th>
                <th scope="col">Net Load (MT / Lbs / CWT)</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCTS_CATALOG.map((product) => (
                <tr key={product.sku}>
                  <td className="font-mono">{product.hsCode}</td>
                  <td>
                    <Link
                      to="/products/$category/$slug"
                      params={{ category: product.categorySlug, slug: product.slug }}
                    >
                      {product.name}
                    </Link>
                  </td>
                  <td>{product.originCluster}</td>
                  <td>{product.harvestCalendar.peakExportMonths.join(", ")}</td>
                  <td>{formatDualWeightUnit(product.logistics.eligibleQuantityValue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="sg-container sg-section" aria-labelledby="grading-guides">
        <p className="sg-eyebrow">Commercial Grading &amp; Specification Guides</p>
        <h2 id="grading-guides">Procurement Reference Guides</h2>
        <p>
          Grading, moisture, residue and packing references for four commodity clusters. Final
          contract parameters are confirmed against the buyer's specification before proforma
          issuance.
        </p>
        <div className="about-three-col">
          {GUIDES.map((guide) => (
            <article key={guide.title} className="about-pillar-block">
              <p className="sg-eyebrow">{guide.eyebrow}</p>
              <h3>{guide.title}</h3>
              <p>{guide.body}</p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                {guide.links.map((item) => (
                  <Link key={item.to} to={item.to} className="sg-text-link">
                    {item.label}
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sg-container sg-section" aria-labelledby="trade-lanes">
        <h2 id="trade-lanes">Destination Customs &amp; Phytosanitary Authorities</h2>
        <p>
          The {TRADE_CORRIDOR_REGIONS.length} trade lanes the desk works, with the destination
          authority that clears each commodity.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRADE_CORRIDOR_REGIONS.map((region) => (
            <Link
              key={region.slug}
              to="/export-to/$region"
              params={{ region: region.slug }}
              className="rounded-xl border border-[#E3E1D6] bg-[#FFFDF7] p-5 transition-colors hover:border-[#173B28]/40 hover:bg-white"
            >
              <div className="text-sm font-bold text-[#1A241F]">
                {region.flag} {region.shortName}
              </div>
              <div className="mt-1 text-xs font-semibold text-[#173B28]">
                {region.dischargePorts[0]}
              </div>
              <p className="mt-2 text-xs text-[#5C6660]">{region.importAuthority}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="sg-container sg-section sg-split">
        <div>
          <h2>Use These References in Your Inquiry</h2>
          <p>
            Send the commodity, grade and quantity to <a href={`mailto:${company.email}`}>{company.email}</a>. The
            desk replies with availability for the peak window, net load per container and the
            document set for your destination — on working days, within 24 hours.
          </p>
        </div>
        <div className="sg-actions">
          <Link to="/contact" className="sg-button">
            Open an Inquiry
          </Link>
        </div>
      </section>
    </main>
  );
}
