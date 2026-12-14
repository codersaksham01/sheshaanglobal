import { CompanyDocuments } from "@/components/CompanyDocuments";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";

const TITLE = "Quality Approach - Agricultural Export Checks | Sheshaan Global";
const DESC =
  "How Sheshaan Global approaches agricultural export quality: sourcing checks, grading, packing verification, documentation and buyer-specific inspection needs.";

export const Route = createFileRoute("/quality")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/quality` },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/quality` }],
  }),
  component: QualityPage,
});

const checks = [
  [
    "Product specifications",
    "Confirm grade, moisture, purity and permitted foreign matter with the buyer. Inspection criteria depend on the commodity, end use and destination.",
  ],
  [
    "Packing verification",
    "Check net weight, packing format, packaging integrity and buyer-approved labels before dispatch.",
  ],
  [
    "Sampling and testing",
    "Confirm sampling, inspection and any third-party tests required by the buyer or the destination.",
  ],
  [
    "Shipment documents",
    "Match the invoice, packing list and applicable certificates to the product, quantity, destination and agreed commercial terms.",
  ],
];

function QualityPage() {
  return (
    <main className="sg-home sg-enterprise">
      <section className="sg-container sg-section sg-grid sg-quality-grid">
        <div>
          <nav className="sg-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / Quality &amp; Compliance
          </nav>
          <h1>Quality &amp; Compliance</h1>
          <p className="sg-lead">
            Quality starts with an agreed product specification. We confirm the required checks,
            packing standards and shipment documents before procurement.
          </p>
          <Link to="/contact" hash="inquiry" className="sg-button">
            Discuss Your Requirements <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <img
          className="sg-editorial-image"
          src="/images/categories/kabuli-chickpeas.webp"
          alt="Kabuli chickpeas"
          width="640"
          height="420"
        />
      </section>
      <section className="sg-container sg-section sg-grid sg-capability-grid">
        <div>
          <h2>What We Check</h2>
          <p>Share grade tolerances and inspection requirements when requesting a quotation.</p>
        </div>
        <dl className="sg-editorial-list">
          {checks.map(([title, body]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{body}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="sg-container sg-section" id="certifications">
        <h2>Company Registrations</h2>
        <p>
          These documents cover business or trade registration. Food safety and consignment
          certificates are discussed for each order.
        </p>
        <CompanyDocuments />
      </section>
    </main>
  );
}
