import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  CircleCheck,
  ClipboardCheck,
  FileText,
  Globe2,
  Headphones,
  Package,
  Search,
  ShieldCheck,
  Sprout,
  Truck,
  Users,
} from "lucide-react";
import { MASTER_COMMODITIES } from "@/lib/master-catalog-data";

import { portfolio, portfolioLink } from "@/lib/portfolio";
import { sheshaanImage } from "@/lib/sheshaan-images";
import { SITE_URL } from "@/lib/seo";
import { ExportProcess } from "@/components/ExportProcess";
import { MarketRegions } from "@/components/MarketRegions";
import { BuyerInquiry } from "@/components/BuyerInquiry";
import { CompanyDocuments } from "@/components/CompanyDocuments";
import { buildWebSiteSchema, buildCorporationSchema } from "@/lib/schemas";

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
    ],
  }),
  component: HomePage,
});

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

function SectionLabel({ children }: { children: string }) {
  return <p className="sg-mock-label">{children}</p>;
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
        </div>
        <div className="sg-lead-inner">
          <div className="sg-lead-copy">
            <SectionLabel>Indian Agricultural Commodities Exporter</SectionLabel>
            <h1 id="hero-title">
              <span>Exporting Indian</span> <span>Agricultural Commodities</span>{" "}
              <em>to Global Markets</em>
            </h1>
            <p className="sg-mock-lead">
              Reliable sourcing, stringent quality assurance, complete documentation, and timely
              exports — delivering India's finest farm produce to buyers worldwide.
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

      <aside className="sg-mock-trust" id="why" aria-label="Company at a glance">
        <ul className="sg-container">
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

      <section className="sg-container sg-section" id="products">
        <div className="sg-section-head">
          <div>
            <SectionLabel>Our Products</SectionLabel>
            <h2>
              Our Agricultural <span>Commodities</span>
            </h2>
            <p>
              A diversified portfolio of agricultural commodities sourced from India's leading
              producing regions, available for bulk international procurement.
            </p>
          </div>
          <a className="sg-text-link" href="/products">
            View Full Catalogue <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="sg-mock-categories">
          {portfolio.map((item) => (
            <a key={item.filters} href={portfolioLink(item.filters)}>
              <img
                {...sheshaanImage(`products/${categoryImages[item.filters]}.webp`)}
                loading="lazy"
                decoding="async"
              />
              <div>
                <h3>{item.filters === "spices" ? "Spices" : item.name}</h3>
                <p>{item.examples}</p>
                <ArrowRight size={17} aria-hidden="true" />
              </div>
            </a>
          ))}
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

      <section className="sg-container sg-section" id="process">
        <SectionLabel>The Export Process</SectionLabel>
        <h2>A Simple &amp; Transparent Export Process</h2>
        <p>From your first requirement to shipment coordination.</p>
        <ExportProcess detailed />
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
        <div className="sg-faq">
          {questions.map(([question, answer, href, linkLabel]) => (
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
