import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/site";
import { buildBreadcrumbJsonLd, buildPageHead } from "@/lib/seo";

const TITLE = "Export Packaging for Agricultural Cargo | Sheshaan Global";
const DESC =
  "Bulk and retail packing formats for Indian agricultural exports — PP, jute, leno mesh, multi-wall kraft and ventilated cartons, with private-label and container-load planning.";

const HEAD = buildPageHead({
  title: TITLE,
  description: DESC,
  path: "/packaging",
});

const BREADCRUMB = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Packaging", path: "/packaging" },
]);

export const Route = createFileRoute("/packaging")({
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
  component: PackagingPage,
});

const packTable: [string, string, string][] = [
  [
    "PP woven bags",
    "25 kg / 50 kg",
    "Grains, pulses, oilseeds, dehydrated produce; standard bulk format.",
  ],
  [
    "Multi-wall kraft / poly-lined bags",
    "25 kg",
    "Ground spices, Sortex-cleaned seeds, food-manufacturing lots.",
  ],
  [
    "Jute bags",
    "40 kg / 50 kg / 60 kg",
    "Rice, tea, coffee and traditional bulk grain lots.",
  ],
  [
    "Leno mesh bags",
    "5–50 kg",
    "Fresh onions, potatoes, garlic — ventilated for cold-chain transit.",
  ],
  [
    "Ventilated cartons / punnets",
    "3.5–25 kg",
    "Chillies, pomegranates, mangoes, grapes and other cut produce.",
  ],
  [
    "Bulk-in-container, food-grade liner",
    "20ft / 40ft FCL",
    "Industrial grains and crushing-grade oilseeds; bulk without bagging.",
  ],
];

const labelPoints = [
  "Net and gross weight, pack count and commodity declared on every bag or carton.",
  "Buyer artwork, barcodes and destination-mandated label languages applied to retail packs.",
  "Bag ply, strength and carton ventilation reviewed against the commodity and transit time.",
  "Pallet configuration, strapping and container loadability confirmed before stuffing.",
];

function PackagingPage() {
  const waUrl = buildWhatsAppUrl({
    category: "Export Packaging & Private Label",
    message:
      "I would like to discuss bulk packaging formats, bag weights or private-label options for my agricultural import order.",
  });
  return (
    <main className="sg-home sg-enterprise">
      <section className="sg-container sg-section">
        <nav className="sg-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <span aria-current="page">Packaging</span>
        </nav>
        <h1>Export Packaging for Bulk &amp; Private Label</h1>
        <p className="sg-lead">
          Packing is matched to the commodity, transit time and destination rules. From 25 kg PP
          bags for grains to ventilated leno mesh for fresh onions, and buyer-branded retail packs
          where the volume supports it.
        </p>
        <div className="sg-actions">
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="sg-button">
            <MessageCircle size={17} aria-hidden="true" /> WhatsApp the Packaging Desk
          </a>
          <Link to="/contact" hash="inquiry" className="sg-button sg-button-outline">
            Discuss Packing Options
          </Link>
        </div>
      </section>

      <section className="sg-container sg-section" id="formats">
        <h2>Packing Formats &amp; Net Weights</h2>
        <p>Standard formats; custom weights and private-label packs are reviewed against order volume.</p>
        <div className="about-table-scroll" role="region" aria-label="Packing formats">
          <table className="about-table">
            <thead>
              <tr>
                <th scope="col">Format</th>
                <th scope="col">Net Weight</th>
                <th scope="col">Used For</th>
              </tr>
            </thead>
            <tbody>
              {packTable.map(([format, weight, used]) => (
                <tr key={format}>
                  <th scope="row">{format}</th>
                  <td>{weight}</td>
                  <td>{used}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="sg-container sg-section sg-split" id="labelling">
        <div>
          <h2>Labelling, Palletisation &amp; Container Planning</h2>
          <p>
            Every pack is verified before loading so the container matches the invoice and
            destination requirements.
          </p>
        </div>
        <ul className="about-checklist">
          {labelPoints.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="sg-container sg-section sg-split" id="private-label">
        <div>
          <h2>Private-Label Coordination</h2>
          <p>
            Buyer retail packaging — pouches, tins, BOPP or jute bags with your artwork and
            destination-compliant labelling — is reviewed against order size before production.
          </p>
        </div>
        <div className="sg-actions">
          <Link to="/contact" hash="inquiry" className="sg-button">
            Request Private-Label Quote <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
