import { company } from "@/lib/company";
import { BuyerInquiry } from "@/components/BuyerInquiry";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, Phone, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/site";
import { buildBreadcrumbJsonLd, buildPageHead, SITE_NAME, SITE_URL } from "@/lib/seo";

const TITLE = "Contact the Export Desk | Sheshaan Global";
const DESC =
  `Send an export inquiry for rice, pulses, spices, fresh produce and nuts. Reply on working days, within 24 hours. ${company.location}; phone ${company.phone}, WhatsApp ${company.whatsapp}.`;

const HEAD = buildPageHead({
  title: TITLE,
  description: DESC,
  path: "/contact",
});

const BREADCRUMB = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
]);

const CONTACT_POINT = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: TITLE,
  url: `${SITE_URL}/contact`,
  description: DESC,
  mainEntity: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    email: company.email,
    telephone: company.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.location.split(", ").slice(0, 2).join(", "),
      addressLocality: company.city,
      addressRegion: company.state,
      postalCode: "411001",
      addressCountry: "IN",
    },
  },
};

const TEAM = [
  {
    name: "Export Desk",
    role: "First point of contact",
    email: company.email,
    blurb:
      "Quotations, product catalogues, samples, export documentation and shipment tracking. Fastest route for a new RFQ.",
  },
  {
    name: "Sana Zeba Bakshi",
    role: "Founder & Chief Executive Officer",
    email: "sanazeba@sheshaanglobal.com",
    blurb:
      "Commercial decisions, annual contracts, distributor agreements and corporate matters.",
  },
  {
    name: "Juned Barade",
    role: "Chief Operating Officer — Trade Exhibitions",
    email: "junedbarade@sheshaanglobal.com",
    blurb:
      "Export operations, quality coordination, shipment handover and international trade fairs.",
  },
  {
    name: "Saksham Singh",
    role: "Business Development",
    email: "sakshamsingh@sheshaanglobal.com",
    blurb:
      "New buyer partnerships, sourcing feasibility, indicative pricing and sample dispatch.",
  },
];

const FACTS: [string, string][] = [
  ["Legal entity", `${company.name} — sole proprietorship`],
  ["Operating location", company.location],
  ["Gateway ports", company.gatewayPorts.join(" · ")],
  ["Registrations", "GST, IEC (DGFT) & CDB"],
  ["Business hours", "Mon – Sat, 9:30 AM – 7:00 PM IST"],
  ["Response time", "On working days, within 24 hours"],
];

const CREDENTIALS = [
  "GST registration",
  "Importer-Exporter Code (DGFT IEC)",
  "Coconut Development Board (CDB) registration",
];

function ContactPage() {
  const { product } = Route.useSearch();
  const waUrl = buildWhatsAppUrl({
    category: "Export Inquiry",
    message:
      "Inquiry for an agricultural export order. Please share your current rates and lead time.",
  });
  return (
    <main className="sg-home sg-enterprise">
      <section className="sg-container sg-section sg-catalogue-intro">
        <nav className="sg-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <span aria-current="page">Contact</span>
        </nav>
        <h1>Contact the Export Desk</h1>
        <p className="sg-lead">
          For bulk supply, share your commodity, quantity and destination in the quotation form or
          reach the desk directly. Replies are sent on working days, within 24 hours.
        </p>
        <div className="sg-actions">
          <a className="sg-button" href={`mailto:${company.email}`}>
            <Mail size={17} aria-hidden="true" /> {company.email}
          </a>
          <a className="sg-button sg-button-outline" href={`tel:+${company.phoneRaw}`}>
            <Phone size={17} aria-hidden="true" /> {company.phone}
          </a>
          <a
            className="sg-button sg-button-outline"
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={17} aria-hidden="true" /> WhatsApp {company.whatsapp}
          </a>
        </div>
      </section>

      <BuyerInquiry key={product} product={product} />

      <section className="sg-container sg-section" id="team">
        <h2>Who to Contact</h2>
        <p>Direct lines to the people who handle your requirement.</p>
        <div className="about-three-col">
          {TEAM.map((t) => (
            <article key={t.email} className="about-pillar-block">
              <h3>{t.name}</h3>
              <p className="about-role">{t.role}</p>
              <p>{t.blurb}</p>
              <a className="sg-text-link" href={`mailto:${t.email}`}>
                {t.email}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="sg-container sg-section" id="company">
        <h2>Company Information</h2>
        <div className="sg-grid">
          <div style={{ gridColumn: "span 7" }}>
            <div className="about-table-scroll">
              <table className="about-table">
                <tbody>
                  {FACTS.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div style={{ gridColumn: "span 5" }}>
            <div className="about-document-panel" style={{ gridTemplateColumns: "1fr" }}>
              <div>
                <h3>Registrations</h3>
                <ul className="about-checklist">
                  {CREDENTIALS.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div
              className="about-document-panel"
              style={{ gridTemplateColumns: "1fr", marginTop: 12 }}
            >
              <div>
                <h3>Operating Base</h3>
                <p>{company.location}</p>
                <p style={{ marginTop: 6 }}>Mon – Sat, 9:30 AM – 7:00 PM IST</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sg-container sg-section" id="inquiry-checklist">
        <h2>What to Include in Your Inquiry</h2>
        <p>These details let the desk send an accurate quotation in the first reply.</p>
        <ul className="about-checklist about-checklist-2col">
          <li>Commodity &amp; grade — e.g. Nashik red onion, 55–65 mm</li>
          <li>Quantity &amp; frequency — per shipment and monthly volume</li>
          <li>Destination — discharge port and Incoterm (FOB, CFR or CIF)</li>
          <li>Packing — mesh bags, cartons, jute or private label</li>
        </ul>
      </section>
    </main>
  );
}

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { product?: string } => ({
    product: typeof search.product === "string" ? search.product.slice(0, 180) : undefined,
  }),
  head: () => ({
    meta: HEAD.meta,
    links: HEAD.links,
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(CONTACT_POINT) },
      { type: "application/ld+json", children: JSON.stringify(BREADCRUMB) },
    ],
  }),
  component: ContactPage,
});
