import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CompanyDocuments } from "@/components/CompanyDocuments";
import { buildBreadcrumbJsonLd, buildPageHead } from "@/lib/seo";

const TITLE = "Quality Checks for Agricultural Exports | Sheshaan Global";
const DESC =
  "Pre-dispatch quality parameters for bulk agricultural consignments — grade, moisture, purity, foreign matter and packing checks agreed before sourcing. GST, IEC & CDB registered.";

const HEAD = buildPageHead({
  title: TITLE,
  description: DESC,
  path: "/quality",
});

const BREADCRUMB = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Quality", path: "/quality" },
]);

export const Route = createFileRoute("/quality")({
  head: () => ({
    meta: HEAD.meta,
    links: HEAD.links,
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(BREADCRUMB),
      },
    ],
  }),
  component: QualityPage,
});

const checkTable: [string, string][] = [
  [
    "Commodity & grade",
    "Commodity, variety or count grade, and destination confirmed before any lot is committed.",
  ],
  [
    "Moisture",
    "Maximum moisture % agreed per commodity, verified on a sample lot before dispatch.",
  ],
  [
    "Purity & foreign matter",
    "Purity % and limits for inorganic matter, damaged grains or admixture, set against the buyer spec.",
  ],
  [
    "Sizing / count",
    "Sieve size, kernel count or grain length matched to the agreed calibration band.",
  ],
  [
    "Residue & lab tests",
    "EU-MRL, aflatoxin, heavy-metal or microbial tests via an independent lab where the destination requires them.",
  ],
  [
    "Packing & labels",
    "Net weight, bag or carton format and buyer-approved labels checked before the container is stuffed.",
  ],
];

function QualityPage() {
  return (
    <main className="sg-home sg-enterprise">
      <section className="sg-container sg-section sg-grid sg-quality-grid">
        <div>
          <nav className="sg-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <span aria-current="page">Quality</span>
          </nav>
          <h1>Quality Parameters Agreed Before Dispatch</h1>
          <p className="sg-lead">
            Every consignment is checked against a written specification before it leaves the
            packhouse. We fix the commodity, grade, moisture, purity and packing format first, so
            the lot that ships matches what was quoted.
          </p>
          <Link to="/contact" hash="inquiry" className="sg-button">
            Discuss Your Specification <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <img
          className="sg-editorial-image"
          src="/images/categories/kabuli-chickpeas.webp"
          alt="Kabuli chickpeas — Madhya Pradesh, 44/46 count, Sortex-cleaned"
          width="640"
          height="420"
          loading="eager"
        />
      </section>

      <section className="sg-container sg-section" id="parameters">
        <h2>Pre-Discharge Check Table</h2>
        <p>
          Share grade tolerances and destination test requirements when requesting a quotation.
          Each parameter below is written into the order specification.
        </p>
        <div className="about-table-scroll" role="region" aria-label="Quality check parameters">
          <table className="about-table">
            <thead>
              <tr>
                <th scope="col">Parameter</th>
                <th scope="col">How it is checked</th>
              </tr>
            </thead>
            <tbody>
              {checkTable.map(([param, how]) => (
                <tr key={param}>
                  <th scope="row">{param}</th>
                  <td>{how}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="sg-container sg-section" id="certifications">
        <h2>Company Registrations</h2>
        <p>
          Sheshaan Global holds GST registration, a DGFT Importer-Exporter Code (IEC) and Coconut
          Development Board (CDB) registration. Consignment certificates — phytosanitary,
          certificate of analysis, fumigation — are arranged for each order.
        </p>
        <CompanyDocuments />
      </section>
    </main>
  );
}
