import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ExportProcess } from "@/components/ExportProcess";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";

const title = "Export Capabilities and Process | Sheshaan Global";
const description =
  "See how Sheshaan Global coordinates agricultural sourcing, specifications, inspection, packing, export documentation and dispatch for international buyers.";
const url = SITE_URL + "/export-process";

export const Route = createFileRoute("/export-process")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: ExportProcessPage,
});

function ExportProcessPage() {
  return (
    <main className="sg-home sg-enterprise">
      <section>
        <div className="sg-container sg-section">
          <nav className="sg-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / Export Capabilities
          </nav>
          <h1>Export Capabilities</h1>
          <p className="sg-lead">
            Sheshaan Global coordinates the supply of Indian agricultural commodities from sourcing
            to dispatch. Each order starts with the buyer’s product requirements and destination.
          </p>
          <Link to="/contact" hash="inquiry" className="sg-button">
            Send Your Requirement <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="sg-container sg-section">
        <h2>The Export Process</h2>
        <ExportProcess detailed />
      </section>
      <section>
        <div className="sg-container sg-section sg-split">
          <div>
            <h2>Prepare your specifications.</h2>
            <p>
              Put quality tolerances, testing, packaging and private label requirements in your
              inquiry so they can be reflected in the commercial quotation.
            </p>
          </div>
          <div className="sg-actions">
            <Link to="/quality" className="sg-button sg-button-outline">
              Quality &amp; Documents
            </Link>
            <Link to="/packaging" className="sg-button sg-button-outline">
              Packaging Options
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
