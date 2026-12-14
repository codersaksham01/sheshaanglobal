import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { MarketRegions } from "@/components/MarketRegions";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";

const url = SITE_URL + "/global-export-markets";
const title = "Global Markets | Sheshaan Global";
const description =
  "Explore destination guides and discuss Indian agricultural commodity specifications, packing and export documentation for your market.";

export const Route = createFileRoute("/global-export-markets")({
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
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Global Markets", item: url },
          ],
        }),
      },
    ],
  }),
  component: GlobalMarketsPage,
});

function GlobalMarketsPage() {
  return (
    <main className="sg-home sg-enterprise">
      <section>
        <div className="sg-container sg-section">
          <nav className="sg-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / Global Markets
          </nav>
          <h1>Global Markets</h1>
          <p className="sg-lead">
            Market guides for buyers sourcing agricultural commodities from India.
          </p>
          <MarketRegions />
        </div>
      </section>
      <section className="sg-container sg-section sg-split">
        <div>
          <h2>Plan your import inquiry.</h2>
          <p>
            Include the exact commodity, destination port, quantity and preferred delivery terms.
            Inspection, documents and transit schedules can be reviewed for the proposed
            consignment.
          </p>
        </div>
        <div className="sg-actions">
          <Link to="/contact" hash="inquiry" className="sg-button">
            Request a Quote <ArrowRight size={17} />
          </Link>
          <Link to="/exports" className="sg-button sg-button-outline">
            View Destination Guides
          </Link>
        </div>
      </section>
    </main>
  );
}
