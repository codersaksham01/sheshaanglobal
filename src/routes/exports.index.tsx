import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { EXPORT_CORRIDOR_LANES } from "../../data/corridors";
import { buildCorporationSchema } from "../../data/schemas";
import { buildBreadcrumbJsonLd, buildPageHead, SITE_URL } from "../lib/seo";

const TITLE = "Global Agricultural Export Corridors from India | Sheshaan Global";
const DESC =
  "Direct agricultural commodity export corridors from Nhava Sheva (JNPT) & Mundra, India to Dubai (Jebel Ali), Saudi Arabia (Dammam), USA (New York), UK & Rotterdam.";

const HEAD = buildPageHead({
  title: TITLE,
  description: DESC,
  path: "/exports",
  keywords:
    "agricultural export corridors India, JNPT to Jebel Ali cargo, Mundra to Dammam container, Indian rice onion spice export lanes",
});

const BREADCRUMB = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Export Corridors", path: "/exports" },
]);

export const Route = createFileRoute("/exports/")({
  head: () => ({
    meta: HEAD.meta,
    links: HEAD.links,
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(buildCorporationSchema()),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(BREADCRUMB),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: TITLE,
          description: DESC,
          url: `${SITE_URL}/exports`,
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: EXPORT_CORRIDOR_LANES.length,
            itemListElement: EXPORT_CORRIDOR_LANES.map((lane, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: lane.seoTitle.split("|")[0].trim(),
              url: `${SITE_URL}/exports/${lane.slug}`,
            })),
          },
        }),
      },
    ],
  }),
  component: ExportsHubRoutePage,
});

function ExportsHubRoutePage() {
  return (
    <main className="sg-home sg-enterprise">
      <section className="sg-container sg-section">
        <nav className="sg-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <span aria-current="page">Export Corridors</span>
        </nav>
        <h1>Dedicated Agricultural Export Corridors from India</h1>
        <p className="sg-lead">
          Port-to-port wholesale trade lanes via Nhava Sheva (JNPT) &amp; Mundra — destination-specific
          commodity specifications, FCL stuffing capacities, import quarantine documentation and ocean
          transit schedules.
        </p>
        <div className="sg-actions">
          <Link to="/contact" hash="inquiry" className="sg-button">
            Request Corridor Quotation <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/products" className="sg-button sg-button-outline">
            Browse 49-Commodity Catalogue
          </Link>
        </div>
      </section>

      <section className="sg-container sg-section border-t border-[#e3e1d6]">
        <div className="mb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6e4413]">
            Active Port-to-Port Lanes
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#1a241f]">
            {EXPORT_CORRIDOR_LANES.length} High-Volume Wholesale Trade Corridors
          </h2>
        </div>

        <div className="grid gap-px bg-[#e3e1d6] border border-[#e3e1d6] sm:grid-cols-2 lg:grid-cols-3">
          {EXPORT_CORRIDOR_LANES.map((lane, index) => (
            <Link
              key={lane.slug}
              to="/exports/$slug"
              params={{ slug: lane.slug }}
              className="group flex flex-col justify-between bg-[#fffdf7] p-6 transition-colors hover:bg-[#f8f6ef]"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 border-b border-[#e3e1d6] pb-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6e4413] tabular-nums">
                    LANE {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-semibold text-[#173b28]">
                    {lane.targetPortLabel}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#1a241f] group-hover:text-[#173b28]">
                  {lane.seoTitle.split("|")[0].trim()}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5c6660]">
                  {lane.metaDescription}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#173b28] underline decoration-[#6e4413] underline-offset-4 group-hover:text-[#6e4413]">
                View Corridor Specifications <ArrowRight size={14} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
