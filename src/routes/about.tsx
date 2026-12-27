import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  ChevronRight,
  CircleCheck,
  Download,
  FileCheck2,
  Globe2,
  MapPin,
  Package,
  Phone,
  Mail,
} from "lucide-react";
import type { ReactNode } from "react";
import { AboutInquiry } from "@/components/about/AboutInquiry";
import {
  AboutSectionNav,
  CertificateInspector,
  CommodityIntelligence,
  SourcingMap,
} from "@/components/about/AboutTools";
import { MarketRegions } from "@/components/MarketRegions";
import {
  aboutFaq,
  commercialTerms,
  exportExecutionActivities,
  packagingFormats,
  packagingSpecs,
  procurementSteps,
  qualityMatrix,
  qualityStages,
  riskManagementPillars,
  shipmentDocuments,
  transactionSteps,
  valuePillars,
  values,
} from "@/lib/about-content";
import founderPortrait from "@/assets/team-sana-zeba-bakshi.jpg";
import operationsPortrait from "@/assets/team-juned-barade.jpg";
import commercialPortrait from "@/assets/team-saksham-singh.jpg";
import aboutHeroLogo from "@/assets/about-leadership-team.webp";
import { company } from "@/lib/company";
import { MASTER_COMMODITIES } from "@/lib/master-catalog-data";
import { matchPortfolio, portfolio, portfolioLink } from "@/lib/portfolio";
import { sheshaanImage } from "@/lib/sheshaan-images";

const title = "About Sheshaan Global | Indian Agricultural Commodity Exporter";
const description =
  "Learn about Sheshaan Global, an Indian agricultural commodity merchant exporter providing sourcing, quality-focused procurement, export coordination and international bulk supply.";
const canonical = company.website + "/about";
const hero = sheshaanImage("company/warehouse-storage.webp");
const organizationId = company.website + "/#organization";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical },
      { property: "og:image", content: company.website + hero.src },
      { property: "og:image:alt", content: hero.alt },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonical }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": organizationId,
              name: company.name,
              legalName: company.legalName,
              url: company.website,
              logo: company.website + "/logo.png",
              email: company.email,
              telephone: company.phone,
              address: {
                "@type": "PostalAddress",
                addressLocality: company.city,
                addressRegion: company.state,
                addressCountry: "IN",
              },
            },
            {
              "@type": "AboutPage",
              "@id": canonical + "#about",
              url: canonical,
              name: title,
              description,
              about: { "@id": organizationId },
              breadcrumb: { "@id": canonical + "#breadcrumb" },
            },
            {
              "@type": "BreadcrumbList",
              "@id": canonical + "#breadcrumb",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: company.website + "/" },
                { "@type": "ListItem", position: 2, name: "About Us", item: canonical },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: AboutPage,
});

const categoryFiles = {
  rice: "rice",
  pulses: "pulses-legumes",
  spices: "spices",
  produce: "fruits-vegetables",
  nuts: "nuts-dry-fruits",
  grains: "grains-cereals",
  oilseeds: "oilseeds",
  other: "other-commodities",
} satisfies Record<(typeof portfolio)[number]["filters"], string>;

const leadership = [
  {
    name: "Sana Zeba Bakshi",
    portrait: founderPortrait,
    role: "Founder & Chief Executive Officer",
    detail:
      "Strategic alliances, commercial decision-making, compliance oversight and executive accountability across international buyer relationships.",
    expertise: ["Commercial strategy", "Buyer governance", "Compliance oversight"],
    linkedin: "https://www.linkedin.com/in/sana-zeba-bakshi/",
    phone: "+91 81499 09546",
    email: "sanazeba@sheshaanglobal.com",
  },
  {
    name: "Juned Barade",
    portrait: operationsPortrait,
    role: "Chief Operating Officer — Trade Exhibitions",
    detail:
      "Export operations, trade exhibition representation, supplier coordination, quality verification and shipment handover.",
    expertise: ["Export operations", "Quality coordination", "Trade exhibitions"],
    phone: "+91 97669 33556",
    email: "junedbarade@sheshaanglobal.com",
  },
  {
    name: "Saksham Singh",
    portrait: commercialPortrait,
    role: "Business Development",
    detail:
      "International buyer relations, new commercial partnerships, sourcing feasibility reviews and sample coordination.",
    expertise: ["Buyer relations", "Sourcing requests", "Sample coordination"],
    linkedin: "https://www.linkedin.com/in/saksham-singh-ba591638a/",
    phone: "+91 8962890425",
    email: "sakshamsingh@sheshaanglobal.com",
  },
];

const resources = [
  ["Corporate company profile", "Company overview and export capabilities", company.profile, true],
  ["Product catalogue", "Commodity categories and product references", company.catalogue, true],
  ["Company registration documents", "GST, IEC and Coconut Development Board scans", "#compliance"],
  ["Quality assurance policy", "Product checks, testing and packing review", "/quality"],
  ["Export transaction process", "Order, dispatch and shipment milestones", "/export-process"],
  ["Sample policy", "Sample and courier arrangements", "/company-policies#sample-policy"],
  ["Packaging information", "Bulk formats and buyer-specific labelling", "/packaging"],
  ["Commercial policies", "Company policies and terms of use", "/company-policies"],
  ["Product specifications", "Catalogue filters and individual specifications", "/products"],
  ["Official contact information", "Export desk channels and quotation form", "/contact"],
] as const;

function trackDocumentDownload(label: string) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === "function") {
    w.gtag("event", "file_download", { event_category: "due_diligence", event_label: label });
  }
}

function AboutSection({
  id,
  eyebrow,
  title,
  accent,
  children,
  shaded = false,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  accent?: string;
  children: ReactNode;
  shaded?: boolean;
}) {
  return (
    <section id={id} className={shaded ? "about-band" : undefined}>
      <div className="sg-container about-section">
        <p className="sg-mock-label">{eyebrow}</p>
        <h2>
          {title}
          {accent ? (
            <>
              {" "}
              <em>{accent}</em>
            </>
          ) : null}
        </h2>
        {children}
      </div>
    </section>
  );
}

function Photo({
  file,
  caption,
  eager = false,
}: {
  file: string;
  caption: string;
  eager?: boolean;
}) {
  return (
    <figure className="about-context-photo">
      <img {...sheshaanImage(file)} loading={eager ? "eager" : "lazy"} decoding="async" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Lines({ entries }: { entries: readonly (readonly string[])[] }) {
  return (
    <dl className="about-lines">
      {entries.map(([name, text]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

function Framework({ entries }: { entries: readonly (readonly string[])[] }) {
  return (
    <ol className="about-number-list" role="list">
      {entries.map(([name, text], index) => (
        <li key={name}>
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3>{name}</h3>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function AboutHero() {
  return (
    <section className="about-hero">
      <div className="sg-container about-hero-grid">
        <div>
          <nav className="sg-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <span aria-current="page">About Us</span>
          </nav>
          <p className="sg-mock-label">Indian Agricultural Merchant Exporter</p>
          <h1>
            Rooted in India.
            <br />
            <em>Connected to Global Trade.</em>
          </h1>
          <p>
            Sheshaan Global is an India-based agricultural commodity merchant exporter, connecting
            international buyers with Indian agricultural products through structured procurement,
            quality verification, transparent commercial communication and professional export
            coordination.
          </p>
          <div className="sg-actions">
            <a
              href={company.profile}
              download
              className="sg-button"
              onClick={() => trackDocumentDownload("hero-company-profile")}
            >
              <Download size={16} aria-hidden="true" />
              Download Company Profile
            </a>
            <a href="#about-inquiry" className="sg-button sg-button-outline">
              Connect With Our Export Team
            </a>
          </div>
        </div>
        <figure>
          <img
            src={aboutHeroLogo}
            alt="Sheshaan Global leadership team — Sana Zeba Bakshi, Founder and CEO; Juned Barade, COO; Saksham Singh, MD"
            className="about-hero-logo"
            width="2000"
            height="1414"
            fetchPriority="high"
          />
          <figcaption>Sheshaan Global — leadership team</figcaption>
        </figure>
      </div>
      <div className="about-facts-bar">
        <dl className="sg-container about-facts">
          <div>
            <MapPin size={18} aria-hidden="true" />
            <div>
              <dt>Operating location</dt>
              <dd>
                {company.city}, {company.state}, {company.country}
              </dd>
            </div>
          </div>
          <div>
            <Building2 size={18} aria-hidden="true" />
            <div>
              <dt>Business classification</dt>
              <dd>{company.classification}</dd>
            </div>
          </div>
          <div>
            <Package size={18} aria-hidden="true" />
            <div>
              <dt>Verified product catalogue</dt>
              <dd>{MASTER_COMMODITIES.length} agricultural commodity entries</dd>
            </div>
          </div>
          <div>
            <Globe2 size={18} aria-hidden="true" />
            <div>
              <dt>Principal business activity</dt>
              <dd>{company.activity}</dd>
            </div>
          </div>
        </dl>
      </div>
    </section>
  );
}

function CorporateProfile() {
  const facts = [
    ["Legal business name", company.legalName],
    ["Trading name", company.tradingName],
    ["Business constitution", company.constitution],
    ["Operating location", company.location],
    ["Country of registration", company.country],
    ["Principal business activity", company.activity],
    ["Business classification", company.classification],
    ["Company registrations", company.registrationsSummary],
    ["Authorized representative", company.authorizedRepresentative],
  ];
  return (
    <AboutSection
      eyebrow="Corporate Profile"
      title="Corporate Information &"
      accent="Business Profile"
      shaded
    >
      <div className="about-split about-start">
        <div className="about-table-scroll">
          <table className="about-table about-profile-table">
            <caption>Public trading and company registration information</caption>
            <tbody>
              {facts.map(([name, text]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{text}</td>
                </tr>
              ))}
              <tr>
                <th scope="row">Official business email</th>
                <td>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </td>
              </tr>
              <tr>
                <th scope="row">Official telephone</th>
                <td>
                  <a href={`tel:+${company.phoneRaw}`}>{company.phone}</a>
                </td>
              </tr>
              <tr>
                <th scope="row">Official website</th>
                <td>
                  <a href={company.website}>sheshaanglobal.com</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <aside className="about-due-diligence-card">
          <div className="about-dd-header">
            <FileCheck2 size={20} aria-hidden="true" />
            <h3>Corporate Due Diligence</h3>
          </div>
          <p>
            Sheshaan Global operates as an agricultural commodity merchant exporter — not a CHA
            agency, shipping line or freight forwarder. All export coordination activities support
            our direct commodity transactions.
          </p>
          <ul className="about-checklist">
            <li>
              <CircleCheck size={16} aria-hidden="true" />
              <span>Public GST, DGFT IEC &amp; CDB registration scans available</span>
            </li>
            <li>
              <CircleCheck size={16} aria-hidden="true" />
              <span>Written quotations, specifications &amp; Incoterms confirmation</span>
            </li>
            <li>
              <CircleCheck size={16} aria-hidden="true" />
              <span>Certified document copies available upon buyer request</span>
            </li>
          </ul>
          <div className="about-dd-actions">
            <a
              href={company.profile}
              download
              className="sg-button"
              onClick={() => trackDocumentDownload("profile-company-profile")}
            >
              <Download size={16} aria-hidden="true" />
              Download Company Profile
            </a>
            <a href="#compliance" className="sg-button sg-button-outline">
              View Registrations
            </a>
            <a
              href={`mailto:${company.email}?subject=Corporate%20documents%20request`}
              className="sg-text-link"
            >
              Request Corporate Documents <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </AboutSection>
  );
}

function Leadership() {
  return (
    <AboutSection
      id="leadership"
      eyebrow="Leadership & Governance"
      title="Leadership &"
      accent="Corporate Governance"
    >
      <div className="about-leaders">
        {leadership.map(({ name, role, detail, expertise, linkedin, portrait, phone, email }) => (
          <article key={name} className="about-leader-card">
            <div className="about-leader-head">
              <img
                src={portrait}
                alt={name}
                width="110"
                height="130"
                loading="lazy"
                decoding="async"
              />
              <div>
                <h3>{name}</h3>
                <p className="about-role">{role}</p>
              </div>
            </div>
            <p className="about-leader-bio">{detail}</p>
            <ul className="about-leader-tags" aria-label={`Areas of focus for ${name}`}>
              {expertise.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="about-leader-contact">
              <a className="sg-contact-link" href={`tel:${phone}`}>
                <Phone size={14} aria-hidden="true" /> {phone}
              </a>
              <a className="sg-contact-link" href={`mailto:${email}`}>
                <Mail size={14} aria-hidden="true" /> {email}
              </a>
            </div>
            <div className="about-leader-footer">
              {linkedin ? (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="sg-text-link"
                  aria-label={`${name} on LinkedIn`}
                >
                  LinkedIn Profile <ArrowRight size={14} aria-hidden="true" />
                </a>
              ) : (
                <span className="about-leader-desk">Export Operations Desk</span>
              )}
            </div>
          </article>
        ))}
      </div>
      <div className="about-governance-grid">
        <div>
          <h3>Commercial &amp; Operational Governance</h3>
          <p>
            The export desk serves as the primary commercial point of contact across business
            development, international buyer relations, supplier management and export operations.
          </p>
        </div>
        <div>
          <h3>Written Approvals &amp; Accountability</h3>
          <p>
            Commercial quotations, financial terms, specification revisions, compliance checks and
            document handovers are confirmed in writing. Buyers receive clear escalation contacts
            for supplier, quality, payment and shipment matters prior to order confirmation.
          </p>
        </div>
      </div>
    </AboutSection>
  );
}

function AboutPage() {
  return (
    <>
      <AboutSectionNav />
      <main className="sg-about">
        <AboutHero />
        <AboutSection
          id="overview"
          eyebrow="Company Overview"
          title="Connecting Indian Agriculture with"
          accent="International Demand"
        >
          <div className="about-split about-start">
            <div>
              <p>
                Sheshaan Global is an Indian agricultural commodity merchant exporter based in Pune,
                Maharashtra. We work with producers, processors and supply partners across India to
                meet the procurement requirements of international importers, commodity trading
                companies, wholesale distributors, food manufacturers, retail chains, foodservice
                procurement teams and private-label businesses.
              </p>
              <p>
                Our portfolio spans eight major categories — rice, pulses and legumes, whole and
                ground spices, fruits and vegetables, nuts and dry fruits, grains and cereals,
                oilseeds and other agricultural commodities. Each commodity group carries distinct
                harvest windows, grading standards, moisture sensitivities and packing formats. Our
                role is to identify viable supply options, evaluate origin availability and
                coordinate the agreed commercial transaction.
              </p>
              <p>
                Every engagement begins with the buyer’s commercial and technical requirements.
                Product grade, quality tolerances, packaging format, order quantity, destination
                import rules and shipment expectations are reviewed before a formal quotation is
                issued. When a buyer specifies a laboratory test method, artwork layout or tolerance
                limit, those parameters are aligned prior to procurement.
              </p>
              <p>
                Once an order is confirmed, the agreed specification guides supplier coordination,
                packing and quality verification. Where required, we coordinate third-party
                inspection or testing and align the commercial and export documentation needed for
                clearance. Dispatch and document handover are coordinated with authorized service
                providers under the confirmed trade terms.
              </p>
              <p>
                For recurring buyers, documented specifications, indicative delivery schedules and
                crop-window planning help keep repeat procurement consistent across seasons.
              </p>
            </div>
            <div>
              <Photo
                file="company/sourcing-market.webp"
                caption="Illustrative Indian agricultural wholesale and sourcing scene"
              />
              <ul className="about-overview-points">
                <li>
                  <CircleCheck size={16} aria-hidden="true" />
                  <span>Merchant exporter model — direct commodity procurement &amp; supply</span>
                </li>
                <li>
                  <CircleCheck size={16} aria-hidden="true" />
                  <span>
                    Specifications, packing &amp; destination rules aligned before quoting
                  </span>
                </li>
                <li>
                  <CircleCheck size={16} aria-hidden="true" />
                  <span>Coordinated documentation &amp; third-party shipment execution</span>
                </li>
              </ul>
            </div>
          </div>
        </AboutSection>

        <CorporateProfile />

        <AboutSection
          eyebrow="Purpose & Principles"
          title="Mission, Vision &"
          accent="Corporate Values"
        >
          <div className="about-mission-vision">
            <div className="about-mv-block">
              <span className="about-mv-tag">Mission</span>
              <p>
                To connect international buyers with Indian agricultural commodities through
                responsible sourcing, clear commercial communication, buyer-specific quality
                requirements and dependable trade coordination.
              </p>
            </div>
            <div className="about-mv-block">
              <span className="about-mv-tag">Vision</span>
              <p>
                To establish Sheshaan Global as a recognized and reliable Indian agricultural
                commodity export partner, building sustainable commercial relationships across
                international markets.
              </p>
            </div>
          </div>
          <dl className="about-values-grid">
            {values.map(([name, text]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </AboutSection>

        <Leadership />

        <AboutSection
          eyebrow="Commodity Portfolio"
          title="Our Agricultural"
          accent="Product Portfolio"
          shaded
        >
          <p>
            Category counts reflect current verified catalogue entries. Availability, product grades
            and commercial quantities are confirmed for each proposed order.
          </p>
          <div className="about-categories">
            {portfolio.map((item) => (
              <a key={item.filters} href={portfolioLink(item.filters)}>
                <img
                  {...sheshaanImage(`products/${categoryFiles[item.filters]}.webp`)}
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.examples}</p>
                  <strong>
                    {
                      MASTER_COMMODITIES.filter((product) => matchPortfolio(product, item.filters))
                        .length
                    }{" "}
                    catalogue entries
                  </strong>
                </div>
              </a>
            ))}
          </div>
          <Link to="/products" className="sg-button">
            View Complete Product Catalogue <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </AboutSection>

        <AboutSection
          id="sourcing"
          eyebrow="Origin Network"
          title="Sourced Across India’s"
          accent="Agricultural Producing Regions"
        >
          <p>
            These origins reflect documented procurement regions in our catalogue and trade
            intelligence records. Specific lot origin and supplier arrangements are confirmed prior
            to each order.
          </p>
          <SourcingMap />
        </AboutSection>

        <AboutSection
          eyebrow="Commodity Intelligence"
          title="Procurement Planning Backed by"
          accent="Commodity Intelligence"
          shaded
        >
          <p>
            Harvest periods, product availability and container loadability are indicative and
            subject to crop conditions, packaging format, container limitations and commercial
            confirmation.
          </p>
          <CommodityIntelligence />
          <a className="sg-text-link" href="/trade-intelligence">
            View Full Crop Calendar &amp; Trade Intelligence{" "}
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </AboutSection>

        <AboutSection
          eyebrow="Procurement Approach"
          title="Supplier Selection &"
          accent="Procurement Coordination"
        >
          <div className="about-split about-start">
            <Photo
              file="company/commodity-testing.webp"
              caption="Illustrative examination of agricultural commodity samples"
            />
            <div>
              <p className="about-intro-note">
                Suppliers and processing partners are selected according to the commodity, required
                grade, destination regulations and commercial terms of each order.
              </p>
              <Framework entries={procurementSteps} />
            </div>
          </div>
        </AboutSection>

        <AboutSection
          id="quality"
          eyebrow="Quality Assurance"
          title="Quality Defined by"
          accent="Your Specifications"
          shaded
        >
          <div className="about-split about-start">
            <div>
              <p className="about-intro-note">
                Where laboratory testing or independent inspection is required, Sheshaan Global
                coordinates appropriate external agencies rather than claiming in-house laboratory
                ownership.
              </p>
              <Framework entries={qualityStages} />
              <a className="sg-text-link" href="/quality">
                Read the Quality Assurance Approach <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
            <Photo
              file="company/quality-inspection.webp"
              caption="Illustrative third-party laboratory testing and quality inspection"
            />
          </div>
        </AboutSection>

        <AboutSection
          eyebrow="Specification Parameters"
          title="Commodity-Specific"
          accent="Quality Matrix"
        >
          <p>
            Example quality parameters for buyer discussion. Specific numerical tolerances, limits
            and sampling methods are confirmed in the agreed product specification.
          </p>
          <div
            className="about-table-scroll"
            role="region"
            aria-label="Example commodity quality parameters"
            tabIndex={0}
          >
            <table className="about-table">
              <thead>
                <tr>
                  <th scope="col">Commodity Category</th>
                  <th scope="col">Example Parameters to Agree</th>
                </tr>
              </thead>
              <tbody>
                {qualityMatrix.map(([name, text]) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    <td>{text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <a className="sg-text-link" href="#about-inquiry">
            Request Detailed Product Specifications <ArrowRight size={15} aria-hidden="true" />
          </a>
        </AboutSection>

        <AboutSection
          id="compliance"
          eyebrow="Statutory Compliance"
          title="Corporate Registrations &"
          accent="Export Compliance"
          shaded
        >
          <p>
            Inspect our public company registration scans below. Additional registrations such as
            APEDA or FSSAI documentation and certified copies can be verified through issuing
            portals or requested directly from the export desk.
          </p>
          <CertificateInspector />
          <a className="sg-text-link" href="/trade-compliance">
            Open the Trade Compliance Guide <ArrowRight size={15} aria-hidden="true" />
          </a>
        </AboutSection>

        <AboutSection
          eyebrow="Trade Documentation"
          title="Documentation for"
          accent="International Trade"
        >
          <p>
            Final shipment documentation depends on the commodity, destination country, agreed
            Incoterm, buyer requirements and applicable import regulations. Confirm the required
            document set before dispatch.
          </p>
          <Lines entries={shipmentDocuments} />
        </AboutSection>

        <AboutSection
          eyebrow="Export Packaging"
          title="Packaging Configured for"
          accent="International Procurement"
          shaded
        >
          <div className="about-split about-start">
            <Photo
              file="company/bulk-packaging.webp"
              caption="Illustrative palletized bulk agricultural export packaging"
            />
            <div>
              <p>
                Custom packaging depends on product characteristics, order quantity and commercial
                feasibility. Discuss format, pack strength and labelling early in the quotation
                process.
              </p>
              <div className="about-dual-lists">
                <div>
                  <h3>Packaging Formats</h3>
                  <ul className="about-checklist">
                    {packagingFormats.map((item) => (
                      <li key={item}>
                        <CircleCheck size={15} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Specifications Confirmed</h3>
                  <ul className="about-checklist">
                    {packagingSpecs.map((item) => (
                      <li key={item}>
                        <CircleCheck size={15} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="sg-actions">
                <a className="sg-button" href="#about-inquiry">
                  Request Packaging Options
                </a>
                <a className="sg-text-link" href="/packaging">
                  Read the Packaging Guide <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </AboutSection>

        <AboutSection eyebrow="Export Execution" title="Coordinated" accent="Export Execution">
          <div className="about-split about-start">
            <div>
              <p>
                Our export coordination supports our direct commodity transactions. Customs
                clearance, inland transportation and ocean carriage are coordinated with
                appropriately licensed and authorized third-party service providers across Indian
                gateway ports including {company.gatewayPorts.join(", ")}.
              </p>
              <ul className="about-checklist about-checklist-2col">
                {exportExecutionActivities.map((item) => (
                  <li key={item}>
                    <CircleCheck size={15} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Photo
              file="company/carton-packaging.webp"
              caption="Illustrative palletized export cartons prepared for container loading"
              eager
            />
          </div>
        </AboutSection>

        <AboutSection
          id="transactions"
          eyebrow="Transaction Workflow"
          title="Our Export"
          accent="Transaction Process"
          shaded
        >
          <ol className="about-timeline-grid" role="list">
            {transactionSteps.map(([name, text], index) => (
              <li key={name}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <a className="sg-text-link" href="/export-process">
            Read the Detailed Export Process <ArrowRight size={15} aria-hidden="true" />
          </a>
        </AboutSection>

        <AboutSection
          eyebrow="Commercial Terms"
          title="Commercial Terms &"
          accent="Buyer Information"
        >
          <Lines entries={commercialTerms} />
          <a className="sg-text-link" href="/company-policies#sample-policy">
            Read the Sample Policy <ArrowRight size={15} aria-hidden="true" />
          </a>
        </AboutSection>

        <AboutSection
          id="markets"
          eyebrow="Global Markets"
          title="Building Commercial Relationships"
          accent="Across Global Markets"
          shaded
        >
          <p>
            Regional guides outline prospective markets, commodity demand examples and buyer
            considerations. The map marks India as origin; regional guides do not imply completed
            shipments to every listed country. Confirm active supply and destination rules with our
            export desk.
          </p>
          <MarketRegions />
        </AboutSection>

        <AboutSection eyebrow="Risk & Integrity" title="Risk Management &" accent="Trade Integrity">
          <div className="about-three-col">
            {riskManagementPillars.map(([name, text]) => (
              <article key={name} className="about-pillar-block">
                <h3>{name}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </AboutSection>

        <AboutSection
          eyebrow="Why Sheshaan Global"
          title="A Procurement Partner Built"
          accent="Around Your Requirements"
          shaded
        >
          <div className="about-three-col">
            {valuePillars.map(([name, text], index) => (
              <article key={name} className="about-pillar-block">
                <span className="about-pillar-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{name}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </AboutSection>

        <AboutSection
          id="buyer-resources"
          eyebrow="Buyer Due Diligence"
          title="Everything You Need to"
          accent="Evaluate Your Export Partner"
        >
          <ul className="about-resources">
            {resources.map(([name, text, href, download]) => (
              <li key={name}>
                <a
                  href={href}
                  download={download || undefined}
                  onClick={download ? () => trackDocumentDownload(name) : undefined}
                >
                  <span>
                    <strong>{name}</strong>
                    <small>{text}</small>
                  </span>
                  {download ? (
                    <Download size={18} aria-hidden="true" />
                  ) : (
                    <ArrowRight size={18} aria-hidden="true" />
                  )}
                </a>
              </li>
            ))}
          </ul>
          <a
            className="sg-text-link"
            href={`mailto:${company.email}?subject=Additional%20verification%20documents`}
          >
            Request Additional Verification Documents <ArrowRight size={15} aria-hidden="true" />
          </a>
        </AboutSection>

        <AboutSection eyebrow="Buyer FAQ" title="Frequently Asked" accent="Questions" shaded>
          <div className="about-faq">
            {aboutFaq.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  <span>{question}</span>
                  <ChevronRight size={16} aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </AboutSection>

        <AboutInquiry />
      </main>
    </>
  );
}
