import { company } from "@/lib/company";
import { BuyerInquiry } from "@/components/BuyerInquiry";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Send,
  Briefcase,
  Globe2,
  Crown,
  CheckCircle2,
} from "lucide-react";
import { BLUE, ORANGE, NAVY, PHONE, PHONE_RAW, EMAIL, buildWhatsAppUrl } from "@/lib/site";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";

const TEAM = [
  {
    name: "General & Trade Inquiries",
    role: "First point of contact",
    email: EMAIL,
    phone: PHONE,
    blurb:
      "Quotations, product catalogues, samples, export documentation and shipment tracking. Fastest route for a new RFQ.",
    Icon: Send,
    featured: true,
  },
  {
    name: "Sana Zeba Bakshi",
    role: "Chief Executive Officer",
    email: "sanazeba@sheshaanglobal.com",
    blurb:
      "Strategic alliances, distributor agreements, large-volume annual contracts and corporate matters.",
    Icon: Crown,
  },
  {
    name: "Juned Barade",
    role: "Chief Operating Officer — Trade Exhibitions",
    email: "junedbarade@sheshaanglobal.com",
    blurb:
      "Operations, logistics and quality control. Represents Sheshaan Global at international trade fairs and expos.",
    Icon: Globe2,
  },
  {
    name: "Saksham Singh",
    role: "Business Development",
    email: "sakshamsingh@sheshaanglobal.com",
    blurb:
      "New buyer partnerships, product sourcing, indicative pricing and sample dispatch requests.",
    Icon: Briefcase,
  },
];

const COMPANY_FACTS = [
  { k: "Legal entity", v: "Sheshaan Global — Proprietor: Sana Zeba Siraj Bakshi" },
  {
    k: "Base of operations",
    v: "Agricultural Export Trade Desk, " + company.location,
  },
  { k: "Loading ports", v: "Nhava Sheva (JNPT, Mumbai - INNSA) & Mundra Port (Gujarat - INMUN)" },
  { k: "Markets", v: "Destination and requirements confirmed at quotation" },
  { k: "Business hours", v: "Mon – Sat, 9:30 AM – 7:00 PM IST (GMT+5:30)" },
  { k: "Response time", v: "Within 1 business day for all trade inquiries" },
];

const CREDENTIALS = [
  "Goods and Services Tax registration",
  "Importer-Exporter Code (DGFT)",
  "Coconut Development Board registration",
];

const TITLE = "Contact Sheshaan Global - Export Sales, Trade Exhibitions and Leadership";
const DESC =
  "Get in touch with Sheshaan Global. Reach business development, trade exhibition and leadership contacts directly, or send an export inquiry for onions, green chillies, rice, coconut and spices.";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { product?: string } => ({
    product: typeof search.product === "string" ? search.product.slice(0, 180) : undefined,
  }),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/contact` },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      { property: "og:image:alt", content: `${SITE_NAME} contact and export sales` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/contact` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": `${SITE_URL}/contact/#webpage`,
          name: TITLE,
          url: `${SITE_URL}/contact`,
          description: DESC,
          mainEntity: {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: SITE_NAME,
            url: SITE_URL,
            logo: `${SITE_URL}/logo.png`,
            email: EMAIL,
            telephone: `+${PHONE_RAW}`,
            address: {
              "@type": "PostalAddress",
              streetAddress: "Agricultural Export Trade Desk, Camp",
              addressLocality: "Pune",
              addressRegion: "Maharashtra",
              postalCode: "411001",
              addressCountry: "IN",
            },
            contactPoint: TEAM.map((t) => ({
              "@type": "ContactPoint",
              contactType: t.role,
              name: t.name,
              email: t.email,
              ...(t.phone ? { telephone: `+${PHONE_RAW}` } : {}),
              availableLanguage: ["English", "Hindi", "Arabic"],
            })),
            sameAs: [
              "https://www.linkedin.com/company/sheshaan-global/",
              "https://www.instagram.com/sheshaanglobal/",
              "https://freshdi.com/supplier/Sheshaan-Global",
              "https://www.tradekey.com/company/Sheshaan-Global-14840241.html",
            ],
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": `${SITE_URL}/contact/#sana-zeba-bakshi`,
              name: "Sana Zeba Bakshi",
              jobTitle: "Chief Executive Officer & Founder",
              email: "sanazeba@sheshaanglobal.com",
              worksFor: {
                "@type": "Organization",
                name: "Sheshaan Global",
                url: SITE_URL,
              },
              knowsAbout: [
                "Agricultural Exports",
                "International Trade Alliances",
                "APEDA Compliance",
                "Supply Chain Governance",
              ],
            },
            {
              "@type": "Person",
              "@id": `${SITE_URL}/contact/#juned-barade`,
              name: "Juned Barade",
              jobTitle: "Chief Operating Officer — Trade Exhibitions & Logistics",
              email: "junedbarade@sheshaanglobal.com",
              worksFor: {
                "@type": "Organization",
                name: "Sheshaan Global",
                url: SITE_URL,
              },
              knowsAbout: [
                "Ocean Reefer Freight",
                "JNPT & Mundra Port Operations",
                "Cold Chain Quality Control",
                "International Food Exhibitions",
              ],
            },
            {
              "@type": "Person",
              "@id": `${SITE_URL}/contact/#saksham-singh`,
              name: "Saksham Singh",
              jobTitle: "Managing Director — Business Development & Sourcing",
              email: "sakshamsingh@sheshaanglobal.com",
              worksFor: {
                "@type": "Organization",
                name: "Sheshaan Global",
                url: SITE_URL,
              },
              knowsAbout: [
                "B2B Institutional Procurement",
                "Nashik Red Onions Mandi Sourcing",
                "1121 Basmati Rice Export Pricing",
                "Global Buyer Partnerships",
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: ContactPage,
});

const ease = [0.16, 1, 0.3, 1] as const;

function ContactPage() {
  const { product } = Route.useSearch();
  return (
    <main className="bg-white">
      <section className="sg-container sg-section sg-catalogue-intro">
        <nav className="sg-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / Contact
        </nav>
        <h1>Contact Our Export Team</h1>
        <p>
          For bulk supply inquiries, share your commodity, quantity and destination in the quotation
          form or contact the export desk directly.
        </p>
        <div className="sg-actions">
          <a className="sg-button sg-button-outline" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <a className="sg-button sg-button-outline" href={`tel:+${PHONE_RAW}`}>
            {PHONE}
          </a>
        </div>
      </section>
      <BuyerInquiry key={product} product={product} />

      {/* Team contacts */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="font-display text-3xl font-bold" style={{ color: NAVY }}>
          Who To Contact
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Direct lines to the people who handle your requirement.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((t) => (
            <article
              key={t.email}
              className={`group rounded-2xl border p-7 transition-all hover:-translate-y-1 ${
                t.featured
                  ? "border-transparent text-white shadow-[0_16px_44px_rgba(4,21,45,0.22)] md:col-span-2 lg:col-span-1"
                  : "border-slate-200 bg-white shadow-[0_6px_30px_rgba(4,21,45,0.06)] hover:shadow-[0_16px_44px_rgba(4,21,45,0.12)]"
              }`}
              style={t.featured ? { background: NAVY } : undefined}
            >
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl text-white"
                style={{
                  background: t.featured ? ORANGE : BLUE,
                }}
              >
                <t.Icon className="h-5 w-5" />
              </div>
              <h3
                className={`mt-5 font-display text-xl font-bold ${t.featured ? "text-white" : ""}`}
                style={t.featured ? undefined : { color: NAVY }}
              >
                {t.name}
              </h3>
              <div
                className="mt-1 text-xs font-semibold uppercase tracking-wider"
                style={{ color: t.featured ? "#e1c17c" : ORANGE }}
              >
                {t.role}
              </div>
              <p
                className={`mt-3 text-sm leading-relaxed ${t.featured ? "text-white/75" : "text-slate-600"}`}
              >
                {t.blurb}
              </p>
              <a
                href={`mailto:${t.email}`}
                className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold ${t.featured ? "text-white hover:text-[#806023]" : ""}`}
                style={t.featured ? undefined : { color: BLUE }}
              >
                <Mail className="h-4 w-4" /> {t.email}
              </a>
              {t.phone && (
                <a
                  href={`tel:+${PHONE_RAW}`}
                  className="mt-2 flex items-center gap-2 text-sm font-semibold text-white hover:text-[#806023]"
                >
                  <Phone className="h-4 w-4" /> {t.phone}
                </a>
              )}
            </article>
          ))}
        </div>

        {/* Company information */}
        <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7">
            <h3 className="font-display text-lg font-bold" style={{ color: NAVY }}>
              Company Information
            </h3>
            <dl className="mt-5 divide-y divide-slate-200">
              {COMPANY_FACTS.map((f) => (
                <div key={f.k} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6">
                  <dt className="w-52 shrink-0 text-xs font-semibold uppercase tracking-wider text-slate-700">
                    {f.k}
                  </dt>
                  <dd className="text-sm text-slate-700">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_6px_30px_rgba(4,21,45,0.06)]">
              <h3 className="font-display text-lg font-bold" style={{ color: NAVY }}>
                Compliance & Registrations
              </h3>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {CREDENTIALS.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ORANGE }} />{" "}
                    {c}
                  </li>
                ))}
              </ul>
              <Link
                to="/"
                hash="certs"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold"
                style={{ color: BLUE }}
              >
                View all certificates <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7">
              <h3 className="font-display text-lg font-bold" style={{ color: NAVY }}>
                Export Operations
              </h3>
              <p className="mt-2 flex items-start gap-2 text-sm text-slate-600">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: ORANGE }} />
                India. Share your destination and shipment requirements for a quotation. FOB, CFR
                and CIF terms available.
              </p>
              <Link
                to="/"
                hash="products"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold"
                style={{ color: BLUE }}
              >
                Browse our products <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_6px_30px_rgba(4,21,45,0.06)]">
              <h3 className="font-display text-lg font-bold" style={{ color: NAVY }}>
                Official Social &amp; B2B Trade Profiles
              </h3>
              <p className="mt-2 text-xs text-slate-500">
                Connect with Sheshaan Global across our verified corporate channels and
                international B2B trade directories:
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5 text-xs font-semibold">
                <a
                  href="https://www.linkedin.com/company/sheshaan-global/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-800 transition hover:border-[#173B28] hover:text-[#173B28]"
                >
                  LinkedIn Profile ↗
                </a>
                <a
                  href="https://www.instagram.com/sheshaanglobal/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-800 transition hover:border-[#173B28] hover:text-[#173B28]"
                >
                  Instagram (@sheshaanglobal) ↗
                </a>
                <a
                  href="https://freshdi.com/supplier/Sheshaan-Global"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-800 transition hover:border-[#173B28] hover:text-[#173B28]"
                >
                  Freshdi Supplier Profile ↗
                </a>
                <a
                  href="https://www.tradekey.com/company/Sheshaan-Global-14840241.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-800 transition hover:border-[#173B28] hover:text-[#173B28]"
                >
                  TradeKey Verified Exporter ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* What to include */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_6px_30px_rgba(4,21,45,0.06)]">
          <h3 className="font-display text-lg font-bold" style={{ color: NAVY }}>
            What To Include In Your Inquiry
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Sharing these details up front lets us send an accurate quotation in the first reply.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Product & grade", d: "e.g. Nashik red onion, 55–65 mm" },
              { t: "Quantity & frequency", d: "Per shipment and monthly volume" },
              { t: "Destination", d: "Discharge port and Incoterm" },
              { t: "Packing", d: "Mesh bags, cartons, jute or private label" },
            ].map((x) => (
              <div key={x.t} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-sm font-bold" style={{ color: NAVY }}>
                  {x.t}
                </div>
                <div className="mt-1 text-xs leading-relaxed text-slate-600">{x.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
