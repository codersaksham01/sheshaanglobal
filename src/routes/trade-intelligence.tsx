import { createFileRoute, Link } from "@tanstack/react-router";
import { PRODUCTS_CATALOG } from "@/lib/empirical-products";
import { TRADE_CORRIDOR_REGIONS, formatDualWeightUnit } from "../../data/corridors";
import {
  buildCorporationSchema,
  buildExportClearanceHowToSchema,
  buildRegulatoryAnnouncementSchema,
} from "../../data/schemas";
import { SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/trade-intelligence")({
  head: () => {
    const url = `${SITE_URL}/trade-intelligence`;
    const TITLE =
      "Indian Agri Export Intelligence, Crop Calendar & CHA Compliance | Sheshaan Global";
    const desc =
      "Live 2026 Indian agricultural harvest calendar, APEDA/FSSAI/DGFT export compliance checklist, licensed CHA customs clearance, and third-party shipping line protocols.";
    return {
      meta: [
        { title: TITLE },
        { name: "description", content: desc },
        { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(buildCorporationSchema()),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(buildExportClearanceHowToSchema()),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(buildRegulatoryAnnouncementSchema()),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How are Indian rice grades and broken percentages specified in bulk export contracts?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Commercial rice contracts specify variety (1121, 1509, Sugandha, IR64, Sona Masoori, Swarna), processing (Raw, Steam, Creamy Sella, Golden Sella), average grain length, and broken tolerance (typically 1%-2% for Basmati and 5%-25% for non-Basmati grades), shipped in 25kg/50kg PP woven, BOPP, or jute bags.",
                },
              },
              {
                "@type": "Question",
                name: "What is the difference between Kabuli and Desi chickpea export grading?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Kabuli chickpeas are graded by seed count per 28.35g ounce (such as 42/44, 44/46, 58/60, 60/62) and diameter (7mm-12mm), whereas Desi chickpeas and split chana dal are evaluated by purity, moisture, admixture and Sortex colour sorting.",
                },
              },
              {
                "@type": "Question",
                name: "How are Indian cashew kernel grades W180, W240 and W320 classified?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Whole white cashew kernels are classified under AFI/CEPC counts per pound: W180 (170-180/lb), W240 (220-240/lb), and W320 (300-320/lb), packed in CO2/N2-flushed flexi-pouches or vacuum tins with aflatoxin and moisture verification.",
                },
              },
              {
                "@type": "Question",
                name: "What testing and sterilization options apply to bulk Indian spice exports?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Industrial spice procurement evaluates active parameters such as curcumin in turmeric, volatile oil in cumin and cardamom, piperine in black pepper, and ASTA colour in red chillies, supported by ETO-free steam sterilization and accredited EU-MRL / aflatoxin laboratory testing.",
                },
              },
            ],
          }),
        },
      ],
    };
  },
  component: TradeIntelligenceRouteComponent,
});

function TradeIntelligenceRouteComponent() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="sg-container sg-section sg-catalogue-intro">
        <nav className="sg-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / Trade Intelligence &amp; Procurement Guides
        </nav>
        <h1>Indian Agricultural Trade Intelligence &amp; Procurement Guides</h1>
        <p>
          Reference the harvest calendar, commodity grading guides, packing parameters and
          destination market requirements when preparing a commercial import inquiry.
        </p>
        <div className="sg-actions">
          <Link to="/packaging" className="sg-button sg-button-outline">
            Bulk Packaging
          </Link>
          <Link to="/trade-compliance" className="sg-button sg-button-outline">
            Trade Documentation
          </Link>
        </div>
      </header>
      <div className="sg-container pb-16 space-y-16">
        <section>
          <h2 className="text-2xl font-bold text-slate-900">
            Master 49-Commodity Harvest Seasonality &amp; Container Loadability Matrix
          </h2>
          <p className="mt-2 text-xs text-slate-500 sm:hidden">
            Scroll horizontally to view all columns.
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
              <thead className="bg-slate-900 text-xs font-bold uppercase text-white">
                <tr>
                  <th className="px-4 py-3">HS Code</th>
                  <th className="px-4 py-3">Commodity</th>
                  <th className="px-4 py-3">Origin Cluster</th>
                  <th className="px-4 py-3">Peak Export Window</th>
                  <th className="px-4 py-3">Net Load (MT / Lbs / CWT)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {PRODUCTS_CATALOG.map((product) => (
                  <tr key={product.sku} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono font-bold text-[#173B28]">
                      {product.hsCode}
                    </td>
                    <td className="px-4 py-3 font-bold text-slate-900">
                      <Link
                        to="/products/$category/$slug"
                        params={{ category: product.categorySlug, slug: product.slug }}
                        className="hover:text-[#173B28] hover:underline"
                      >
                        {product.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{product.originCluster}</td>
                    <td className="px-4 py-3 text-emerald-700 font-semibold">
                      {product.harvestCalendar.peakExportMonths.join(", ")}
                    </td>
                    <td className="px-4 py-3 text-slate-800">
                      {formatDualWeightUnit(product.logistics.eligibleQuantityValue)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="procurement-guides-heading">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#987526]">
            Commercial Grading &amp; Specification Guides
          </p>
          <h2
            id="procurement-guides-heading"
            className="mt-2 font-display text-2xl font-bold text-[#0B3D29] sm:text-3xl"
          >
            Agricultural Commodity Procurement Reference Guides
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-[#59625C]">
            Concise commercial grading, moisture, residue and packing references for international
            procurement managers evaluating Indian agricultural shipments. Final contract parameters
            are confirmed against buyer specifications prior to proforma issuance.
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {[
              {
                eyebrow: "Rice Cluster",
                title: "Indian Rice Grades, Processing & Broken Percentage Guide",
                body: "Commercial rice contracts specify variety (1121, 1509, Sugandha, IR64, Sona Masoori, Swarna), processing (Raw, Steam, Creamy Sella, Golden Sella), average grain length, and broken tolerance (typically 1%–2% for Basmati and 5%–25% for non-Basmati grades). Bulk lots ship in 25kg/50kg PP woven, BOPP, or jute bags.",
                links: [
                  { label: "Explore Rice Category", to: "/products/rice" },
                  { label: "Basmati Rice Exporter", to: "/products/grains-pulses/basmati-rice-exporter-india" },
                ],
              },
              {
                eyebrow: "Pulses & Legumes Cluster",
                title: "Kabuli vs. Desi Chickpeas Sizing, Count & Sortex Parameters",
                body: "Kabuli chickpeas are graded by seed count per 28.35g ounce (e.g., 42/44, 44/46, 58/60, 60/62) and diameter (7mm–12mm), whereas Desi chickpeas and split chana dal are evaluated by purity, moisture, admixture and Sortex colour sorting for flour milling, canning and wholesale packing.",
                links: [
                  { label: "Explore Pulses & Legumes", to: "/products/pulses-legumes" },
                  { label: "Chickpeas Specifications", to: "/products/chickpeas" },
                ],
              },
              {
                eyebrow: "Nuts & Dry Fruits Cluster",
                title: "Cashew Kernel Grades (W180, W240, W320) & Transit Packaging",
                body: "Whole white cashew kernels are classified under AFI/CEPC counts per pound: W180 (170–180/lb), W240 (220–240/lb), and W320 (300–320/lb), alongside splits (WS/LWP/SWP). Ocean shipments utilize CO2/N2-flushed flexi-pouches or vacuum tins with aflatoxin and moisture verification.",
                links: [
                  { label: "Explore Nuts & Dry Fruits", to: "/products/dry-fruits-nuts" },
                  { label: "Request Bulk Quote", to: "/contact" },
                ],
              },
              {
                eyebrow: "Spices Cluster",
                title: "Indian Spices Active Compounds, Steam Sterilization & MRL Testing",
                body: "Industrial spice procurement prioritizes measurable active parameters—curcumin content in turmeric fingers, volatile oil in cumin and green cardamom, piperine in black pepper, and ASTA colour in red chillies—supported by ETO-free steam sterilization and accredited EU-MRL / aflatoxin laboratory testing.",
                links: [
                  { label: "Explore Whole & Ground Spices", to: "/products/whole-ground-spices" },
                  { label: "Quality & Lab Testing", to: "/quality" },
                ],
              },
            ].map((guide) => (
              <article
                key={guide.title}
                className="flex flex-col justify-between rounded-xl border border-[#E2E5DF] bg-[#F7F5EE]/60 p-6 transition-all duration-200 hover:border-[#0B3D29]/30 hover:bg-white hover:shadow-sm"
              >
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#987526]">
                    {guide.eyebrow}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0B3D29]">
                    {guide.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#28332D]">{guide.body}</p>
                </div>
                <div className="mt-5 flex flex-wrap gap-3 border-t border-[#E2E5DF] pt-4">
                  {guide.links.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B3D29] hover:text-[#987526] hover:underline"
                    >
                      {item.label} →
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900">
            Destination Country Customs &amp; Phytosanitary Authorities (16 Trade Lanes)
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRADE_CORRIDOR_REGIONS.map((region) => (
              <Link
                key={region.slug}
                to="/export-to/$region"
                params={{ region: region.slug }}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5 hover:border-[#173B28] hover:bg-white"
              >
                <div className="text-sm font-bold text-slate-900">
                  {region.flag} {region.shortName}
                </div>
                <div className="mt-1 text-xs font-semibold text-[#173B28]">
                  {region.dischargePorts[0]}
                </div>
                <p className="mt-2 text-xs text-slate-600">{region.importAuthority}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
