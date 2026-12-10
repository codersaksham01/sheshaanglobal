import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CompanyDocuments } from "@/components/CompanyDocuments";
import { company } from "@/lib/company";
import { buildFaqPageSchema, buildWhatsAppUrl } from "@/lib/site";
import { buildBreadcrumbJsonLd, buildPageHead, SITE_NAME, SITE_URL } from "@/lib/seo";

const CANONICAL_URL = `${SITE_URL}/trade-compliance`;
const TITLE =
  "Agricultural Export Documents & Compliance | Sheshaan Global";
const DESCRIPTION =
  "GST, IEC & CDB registered export house. Shipment documents issued per order — invoice, packing list, COO, phytosanitary, COA — plus third-party inspection options.";

const HEAD = buildPageHead({
  title: TITLE,
  description: DESCRIPTION,
  path: "/trade-compliance",
});

const BREADCRUMB = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Trade Compliance", path: "/trade-compliance" },
]);

const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: company.name,
  legalName: company.legalName,
  url: company.website,
  email: company.email,
  telephone: company.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.location.split(", ").slice(0, 2).join(", "),
    addressLocality: company.city,
    addressRegion: company.state,
    postalCode: "411001",
    addressCountry: "IN",
  },
};

const COMPLIANCE_FAQS = [
  {
    question: "What statutory export registrations does Sheshaan Global hold in India?",
    answer:
      "GST registration, DGFT Importer-Exporter Code (IEC) and Coconut Development Board (CDB) registration. Scans of these documents are available in the registrations section and on request.",
  },
  {
    question: "How is phytosanitary clearance handled for export consignments?",
    answer:
      "A phytosanitary certificate is issued for consignments where the commodity and the importing country require it. The export team confirms the applicable process with the destination authority before dispatch.",
  },
  {
    question: "What pre-shipment laboratory testing is available for overseas buyers?",
    answer:
      "Independent inspection and testing can be coordinated with international certification bodies (SGS, Bureau Veritas, Geo-Chem, TUV). Tests cover EU-MRL pesticide residues, Aflatoxin B1 / total aflatoxin, heavy metals, microbial counts and moisture, as required by the destination.",
  },
  {
    question: "What fumigation standards apply to export containers?",
    answer:
      "Containers are fumigated by accredited agencies using Methyl Bromide (MBr) or Aluminium Phosphide (Phosphine) per the destination's quarantine rules, including ISPM-15 for wooden packaging where applicable.",
  },
];

const FAQ_JSONLD = buildFaqPageSchema(COMPLIANCE_FAQS);

export const Route = createFileRoute("/trade-compliance")({
  head: () => ({
    meta: HEAD.meta,
    links: HEAD.links,
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(ORGANIZATION) },
      { type: "application/ld+json", children: JSON.stringify(FAQ_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(BREADCRUMB) },
    ],
  }),
  component: TradeCompliancePage,
});

function TradeCompliancePage() {
  const waUrl = buildWhatsAppUrl({
    category: "Compliance & Laboratory Reports",
    message:
      "Inquiry regarding shipment documentation, SGS inspection reports and destination import requirements.",
  });

  return (
    <main className="sg-home sg-enterprise">
      <section className="sg-container sg-section">
        <nav className="sg-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <span aria-current="page">Trade Compliance</span>
        </nav>
        <h1>Trade Documentation &amp; Compliance</h1>
        <p className="sg-lead">
          Applicable certificates and laboratory reports depend on the commodity, destination and
          agreed terms. We confirm the document set for your route before dispatch, not after.
        </p>
        <div className="sg-actions">
          <Link to="/contact" hash="inquiry" className="sg-button">
            Request Corporate Documents <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sg-button sg-button-outline"
          >
            WhatsApp Compliance Desk
          </a>
        </div>
      </section>

      <section className="sg-container sg-section" id="registrations">
        <h2>Company Registrations</h2>
        <p>
          These registrations are held at company level and are separate from the
          shipment-specific food-safety, phytosanitary and laboratory certificates arranged per
          order.
        </p>
        <CompanyDocuments />
      </section>

      <section className="sg-container sg-section" id="faqs">
        <h2>Frequently Asked Questions</h2>
        <div className="about-faq">
          {COMPLIANCE_FAQS.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="sg-container sg-section sg-split">
        <div>
          <h2>Document Coordination</h2>
          <p>
            Invoice, packing list, certificate of origin, bill of lading, phytosanitary and
            certificate of analysis are cross-checked against the order specification before
            release. Escalation contacts for quality, payment and shipment matters are shared with
            the buyer before order confirmation.
          </p>
        </div>
        <div className="sg-actions">
          <Link to="/quality" className="sg-button">
            Quality Checks <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
