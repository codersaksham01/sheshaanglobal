import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { buildBreadcrumbJsonLd, buildPageHead } from "@/lib/seo";

const TITLE = "Export Logistics from India | Ports, Reefer & Transit | Sheshaan Global";
const DESC =
  "Gateway ports, container types, transit windows and Incoterms for agricultural exports from India — FOB or CIF from JNPT, Mundra and Chennai, with reefer and dry options.";

const HEAD = buildPageHead({
  title: TITLE,
  description: DESC,
  path: "/logistics",
});

const BREADCRUMB = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Logistics", path: "/logistics" },
]);

export const Route = createFileRoute("/logistics")({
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
  component: LogisticsPage,
});

const portTable: [string, string, string][] = [
  [
    "Nhava Sheva (JNPT), Mumbai",
    "INNSA",
    "Fresh produce (onions, chillies), rice, spices, coconuts — primary reefer terminal.",
  ],
  [
    "Mundra, Gujarat",
    "INMUN",
    "Grains, pulses, rice and dehydrated produce; western-gulf and EU routings.",
  ],
  [
    "Chennai, Tamil Nadu",
    "INMAD",
    "Southern-origin rice, nuts and dry produce; Gulf and Southeast-Asia services.",
  ],
];

const laneTable: [string, string, string][] = [
  ["JNPT → Jebel Ali, UAE", "3–4 days", "Daily reefer sailings"],
  ["JNPT / Mundra → Dammam, Saudi Arabia", "5–6 days", "Scheduled Gulf service"],
  ["JNPT → Singapore", "7–9 days", "Southeast-Asia service"],
  ["JNPT → Felixstowe / Rotterdam, EU", "21–24 days", "Weekly EU reefer service"],
];

const containerTable: [string, string, string][] = [
  [
    "Dry 20ft / 40ft",
    "Grains, pulses, spices, oilseeds",
    "24–26 MT bagged; bulk-in-container with food-grade liner.",
  ],
  [
    "Reefer 20ft / 40ft HC",
    "Fresh onions, chillies, coconuts, produce",
    "28–29 MT onions; +2 to +4°C, 65–70% RH, 25–30 CBM/hr air exchange.",
  ],
  [
    "Air cargo (BOM / DEL / MAA)",
    "Samples, urgent or high-value perishables",
    "1,000 kg palletised lots where commercially practical.",
  ],
];

function LogisticsPage() {
  return (
    <main className="sg-home sg-enterprise">
      <section className="sg-container sg-section">
        <nav className="sg-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <span aria-current="page">Logistics</span>
        </nav>
        <h1>Export Logistics From India</h1>
        <p className="sg-lead">
          Consignments move by sea or air through three gateway ports. We quote FOB, CFR or CIF
          against the destination, and match container type, set-point and documents to each
          commodity.
        </p>
      </section>

      <section className="sg-container sg-section" id="ports">
        <h2>Gateway Ports</h2>
        <p>The loading port is set per quotation against the commodity, destination and route.</p>
        <div className="about-table-scroll" role="region" aria-label="Gateway ports">
          <table className="about-table">
            <thead>
              <tr>
                <th scope="col">Port</th>
                <th scope="col">UN/LOCODE</th>
                <th scope="col">Primary Cargo</th>
              </tr>
            </thead>
            <tbody>
              {portTable.map(([port, code, cargo]) => (
                <tr key={port}>
                  <th scope="row">{port}</th>
                  <td>{code}</td>
                  <td>{cargo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="sg-container sg-section" id="lanes">
        <h2>Indicative Ocean Transit Windows</h2>
        <p>
          Transit times from Nhava Sheva (JNPT) and Mundra on scheduled GCC and EU services.
          Vessel availability and port dwell are confirmed for the specific sailing at booking.
        </p>
        <div className="about-table-scroll" role="region" aria-label="Transit windows">
          <table className="about-table">
            <thead>
              <tr>
                <th scope="col">Route</th>
                <th scope="col">Ocean Transit</th>
                <th scope="col">Service</th>
              </tr>
            </thead>
            <tbody>
              {laneTable.map(([lane, transit, freq]) => (
                <tr key={lane}>
                  <th scope="row">{lane}</th>
                  <td>{transit}</td>
                  <td>{freq}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="sg-container sg-section" id="containers">
        <h2>Container Types &amp; Load</h2>
        <p>Container format is chosen for the packing and the cold-chain requirement.</p>
        <div className="about-table-scroll" role="region" aria-label="Container types">
          <table className="about-table">
            <thead>
              <tr>
                <th scope="col">Container</th>
                <th scope="col">Best For</th>
                <th scope="col">Indicative Load &amp; Setting</th>
              </tr>
            </thead>
            <tbody>
              {containerTable.map(([type, best, load]) => (
                <tr key={type}>
                  <th scope="row">{type}</th>
                  <td>{best}</td>
                  <td>{load}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="sg-container sg-section sg-split" id="documents">
        <div>
          <h2>Shipment Documents &amp; Incoterms</h2>
          <p>
            FOB, CFR and CIF are the standard bases; the loading port and named terms are stated
            in each quotation. Shipment documents — commercial invoice, packing list, certificate
            of origin, bill of lading, and any phytosanitary, fumigation or certificate of
            analysis — are coordinated to the destination.
          </p>
        </div>
        <div className="sg-actions">
          <Link to="/contact" hash="inquiry" className="sg-button">
            Request a Freight Basis <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link to="/trade-compliance" className="sg-button sg-button-outline">
            Trade Documentation
          </Link>
        </div>
      </section>
    </main>
  );
}
