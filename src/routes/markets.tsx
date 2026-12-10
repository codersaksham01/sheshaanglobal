import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { REGIONS } from "@/lib/site";
import { buildBreadcrumbJsonLd, buildPageHead, SITE_URL } from "@/lib/seo";

const TITLE = "Export Markets — Agricultural Products From India | Sheshaan Global";
const DESC =
  "Explore Sheshaan Global export market corridors, transit schedules and import compliance for buyers in the UAE, Middle East, Europe, UK, Africa and Asia.";

const HEAD = buildPageHead({
  title: TITLE,
  description: DESC,
  path: "/markets",
  keywords:
    "Indian agricultural export markets, export to UAE, export to Saudi Arabia, export to UK Europe, export to Africa, APEDA export destinations",
});

const BREADCRUMB = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Markets", path: "/markets" },
]);

export const Route = createFileRoute("/markets")({
  head: ({ match, matches }) => {
    if (matches[matches.length - 1]?.routeId !== match.routeId) return {};
    return {
      meta: HEAD.meta,
      links: HEAD.links,
      scripts: [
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
            url: `${SITE_URL}/markets`,
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: REGIONS.length,
              itemListElement: REGIONS.map((r, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: r.name,
                url: `${SITE_URL}/export-to/${r.slug}`,
              })),
            },
          }),
        },
      ],
    };
  },
  component: MarketsPage,
});

function MarketsPage() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (pathname !== "/markets" && pathname !== "/markets/") {
    return <Outlet />;
  }
  return (
    <main className="sg-home sg-enterprise">
      <section className="sg-container sg-section">
        <nav className="sg-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <span aria-current="page">Markets</span>
        </nav>
        <h1>Export Markets for Indian Agricultural Commodities</h1>
        <p className="sg-lead">
          Dedicated FOB and CIF supply corridors from Nhava Sheva (JNPT), Mundra and Chennai to
          importers, wholesale distributors and food manufacturers worldwide.
        </p>
        <div className="sg-actions">
          <Link to="/markets/uae" className="sg-button">
            UAE Market Guide <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/markets/middle-east" className="sg-button sg-button-outline">
            Middle East &amp; GCC
          </Link>
          <Link to="/markets/africa" className="sg-button sg-button-outline">
            Africa Corridors
          </Link>
          <Link to="/exports" className="sg-button sg-button-outline">
            Port-to-Port Lanes
          </Link>
        </div>
      </section>

      <section className="sg-container sg-section border-t border-[#e3e1d6]">
        <div className="mb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6e4413]">
            Destination Directory
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#1a241f]">
            {REGIONS.length} Active Export Destinations
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5c6660]">
            Select a destination market to review transit times, container loadability, phytosanitary
            requirements and commodity demand profiles.
          </p>
        </div>
        <div className="grid gap-px bg-[#e3e1d6] border border-[#e3e1d6] sm:grid-cols-2 lg:grid-cols-3">
          {REGIONS.map((r, index) => (
            <Link
              key={r.slug}
              to="/export-to/$region"
              params={{ region: r.slug }}
              className="group flex flex-col justify-between bg-[#fffdf7] p-6 transition-colors hover:bg-[#f8f6ef]"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3 border-b border-[#e3e1d6] pb-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6e4413] tabular-nums">
                    {String(index + 1).padStart(2, "0")} · CORRIDOR
                  </span>
                  <span className="text-xs font-medium text-[#5c6660] tabular-nums">
                    {r.transitDays}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#1a241f] group-hover:text-[#173b28]">
                  {r.name}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#5c6660]">{r.intro}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#173b28] underline decoration-[#6e4413] underline-offset-4 group-hover:text-[#6e4413]">
                View market specifications <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
