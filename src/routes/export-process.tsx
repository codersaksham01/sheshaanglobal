import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ExportProcess } from "@/components/ExportProcess";
import { buildBreadcrumbJsonLd, buildPageHead } from "@/lib/seo";

const TITLE = "Export Process | From Requirement to Shipment | Sheshaan Global";
const DESC =
  "How an agricultural export order runs at Sheshaan Global — specification, quotation, procurement, packing, documentation and dispatch, FOB or CIF from JNPT, Mundra and Chennai.";

const HEAD = buildPageHead({
  title: TITLE,
  description: DESC,
  path: "/export-process",
});

const BREADCRUMB = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Export Process", path: "/export-process" },
]);

export const Route = createFileRoute("/export-process")({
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
  component: ExportProcessPage,
});

function ExportProcessPage() {
  return (
    <main className="sg-home sg-enterprise">
      <section className="sg-container sg-section">
        <nav className="sg-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <span aria-current="page">Export Process</span>
        </nav>
        <h1>From Requirement to Shipment</h1>
        <p className="sg-lead">
          Each order starts with your commodity, grade and destination. The specification drives
          procurement, packing and documents; the milestones below are confirmed in writing at
          every stage.
        </p>
        <Link to="/contact" hash="inquiry" className="sg-button">
          Send Your Requirement <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </section>

      <section className="sg-container sg-section" id="process">
        <h2>The Export Process</h2>
        <ExportProcess detailed />
      </section>

      <section className="sg-container sg-section sg-split">
        <div>
          <h2>Prepare Your Specification</h2>
          <p>
            Put quality tolerances, test requirements, packing format and private-label details
            into the inquiry so they are reflected in the commercial quotation, not chased later.
          </p>
        </div>
        <div className="sg-actions">
          <Link to="/quality" className="sg-button sg-button-outline">
            Quality Checks
          </Link>
          <Link to="/packaging" className="sg-button sg-button-outline">
            Packaging Options
          </Link>
        </div>
      </section>
    </main>
  );
}
