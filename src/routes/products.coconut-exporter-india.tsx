import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ShieldCheck, Phone, ArrowRight, ChevronDown } from "lucide-react";
import { ORGANIZATION_JSONLD, buildFaqPageSchema, buildWhatsAppUrl } from "@/lib/site";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { company } from "@/lib/company";

const CANONICAL_URL = `${SITE_URL}/products/coconut-exporter-india`;
const OG_IMAGE = `${SITE_URL}/assets/products/mature-brown-coconut.jpg`;
const TITLE = "Mature Coconut Exporter in India | Pollachi Semi-Husked | Sheshaan Global";
const DESCRIPTION =
  "CDB-registered mature coconut exporter from India: 550-650g semi-husked nuts from Pollachi & Kerala. 52,500 nuts (~28 MT) per 40ft HC. +12 to +14C reefer, Cochin, Chennai & JNPT sailings.";

const PRODUCT_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": `${CANONICAL_URL}#product`,
  name: "Mature Semi-Husked Coconuts (Pollachi, India)",
  image: [OG_IMAGE],
  description:
    "CDB-registered mature brown semi-husked coconuts from Pollachi (Tamil Nadu) & Kerala. 550g-650g grade A; 52,500 nuts (~28 MT) per 40ft HC container, reefer at +12 to +14C, 75-80% RH.",
  sku: "SG-FRT-COC",
  mpn: "08011200",
  category: "Fresh Fruits > Coconuts",
  brand: { "@type": "Brand", name: SITE_NAME },
  countryOfOrigin: { "@type": "Country", name: "India" },
  offers: {
    "@type": "Offer",
    priceCurrency: "INR",
    price: 0,
    availability: "https://schema.org/InStock",
    url: CANONICAL_URL,
    seller: { "@id": `${SITE_URL}/#corporation` },
  },
  additionalProperty: [
    { "@type": "PropertyValue", name: "HS Code", value: "08011200" },
    { "@type": "PropertyValue", name: "Origin", value: "Pollachi (Tamil Nadu) & Kerala, India" },
    { "@type": "PropertyValue", name: "Grades", value: "550g-650g (Grade A) & 650g+" },
    { "@type": "PropertyValue", name: "Packaging", value: "25 Nuts PP Mesh Bags" },
  ],
};

const FAQS = [
  {
    question: "How many fresh coconuts fit in a 40ft reefer container?",
    answer:
      "A 40ft High Cube container carries 2,100 mesh bags of 25 nuts: 52,500 semi-husked nuts, roughly 28 Metric Tons. 20ft containers take about half that, 14-15 MT.",
  },
  {
    question: "What temperature setpoint is required for shipping fresh coconuts?",
    answer:
      "Ship coconuts at +12C to +14C, 75-80% relative humidity, to prevent desiccation while inhibiting fungal growth. Keep the reefer doors closed through destination customs for a stable lot.",
  },
  {
    question: "What certifications accompany coconut shipments from India?",
    answer:
      "The coconut line is registered with the Coconut Development Board (CDB), and each shipment ships with a Government Phytosanitary Certificate, Fumigation Certificate, Certificate of Origin, and pre-shipment inspection reports.",
  },
  {
    question: "When is the best season to buy Indian mature coconuts?",
    answer:
      "Coconuts are a year-round harvest. Peak export volume lands in the monsoon and post-monsoon months; confirm the exact crop year and lot certificates with the export desk at order time.",
  },
];

const FAQ_JSONLD = buildFaqPageSchema(FAQS);

export const Route = createFileRoute("/products/coconut-exporter-india")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "coconut exporter in india, pollachi coconut export, semi husked coconut supplier, mature coconut exporter, cdb registered coconut export, brown coconuts wholesale india",
      },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "product" },
      { property: "og:url", content: CANONICAL_URL },
      { property: "og:image", content: OG_IMAGE },
      {
        property: "og:image:alt",
        content: "Mature brown coconuts in PP mesh bags — Sheshaan Global",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: CANONICAL_URL }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(ORGANIZATION_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(PRODUCT_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(FAQ_JSONLD) },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` },
            {
              "@type": "ListItem",
              position: 3,
              name: "Mature Coconut Exporter in India",
              item: CANONICAL_URL,
            },
          ],
        }),
      },
    ],
  }),
  component: CoconutProductPage,
});

function CoconutProductPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const waUrl = buildWhatsAppUrl({
    category: "Mature Semi-Husked Coconuts (Pollachi)",
    message:
      "Inquiry for bulk Pollachi coconuts: 550-650g semi-husked in 25-nut mesh bags. Please share current FOB Cochin/Chennai or CIF pricing per container.",
  });

  return (
    <article className="min-h-screen bg-slate-50 text-slate-900">
      <nav aria-label="Breadcrumb" className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-xs text-slate-500 sm:px-6">
          <Link to="/" className="hover:text-blue-700">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-blue-700">Products</Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">Mature Coconut Exporter in India</span>
        </div>
      </nav>

      <header className="bg-gradient-to-br from-[#10291D] via-[#2d2109] to-[#173B28] text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-400">
            <ShieldCheck className="h-4 w-4" />
            CDB-Registered Coconut Line — Pollachi &amp; Kerala Origin
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl max-w-4xl leading-tight">
            Mature Coconut Exporter in India: Pollachi Semi-Husked Brown Coconuts
          </h1>
          <Link to="/contact" search={{ product: "Mature brown coconuts" }} hash="inquiry" className="sg-button sg-button-on-dark mt-5">
            Request a Quote <ArrowRight size={17} />
          </Link>
          <p className="mt-6 text-lg text-slate-200 max-w-3xl leading-relaxed">
            <strong>Sheshaan Global is a CDB-registered exporter of mature Indian coconuts</strong>,
            sourced from Pollachi (Tamil Nadu) and Kerala orchards and shipped to importers across
            the Middle East, Europe and North America.
          </p>

          <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-3">
            <img
              src={OG_IMAGE.replace(SITE_URL, "")}
              alt="Mature brown coconuts in PP mesh bags — Sheshaan Global"
              width={900}
              height={600}
              loading="eager"
              decoding="async"
              className="aspect-[3/2] w-full max-w-2xl object-cover"
            />
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#1fae53]"
            >
              <Phone className="h-4 w-4" />
              Request Coconut Quote on WhatsApp ({company.whatsapp})
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
        <section>
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Commercial Coconut Export Specifications
            </h2>
            <p className="mt-3 text-base text-slate-700 leading-relaxed bg-blue-50/80 border-l-4 border-[#173B28] p-4 rounded-r-lg">
              <strong>Logistics Snapshot:</strong> Each 40ft High Cube container carries 2,100 mesh
              bags of 25 semi-husked nuts — 52,500 nuts, about 28 Metric Tons. Transit setpoint is
              +12C to +14C at 75-80% RH, with Cochin, Chennai and JNPT as the dispatch ports.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-600">
              Need the full empirical spec sheet — moisture, purity, crop calendar, 20/40ft load
              matrix and container calculator?
            </p>
            <Link
              to="/products/$category/$slug"
              params={{ category: "fresh-fruits", slug: "mature-coconut-exporter-india" }}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 hover:border-[#173B28] hover:text-[#173B28]"
            >
              Open Full Coconut Spec Sheet <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-slate-100 px-6 py-4 border-b border-slate-200">
              <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider">
                Technical Data Sheet — HS 08011200
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-700">
                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-600 border-b border-slate-200">
                  <tr>
                    <th scope="col" className="px-6 py-3 font-bold w-1/3">Parameter</th>
                    <th scope="col" className="px-6 py-3 font-bold">Standard Specification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th scope="row" className="px-6 py-4 font-semibold text-slate-900 bg-slate-50/50">HS Code</th>
                    <td className="px-6 py-4 font-mono">08011200 (Fresh, Semi-Husked Coconuts)</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-6 py-4 font-semibold text-slate-900 bg-slate-50/50">Geographic Origin</th>
                    <td className="px-6 py-4">Pollachi (Tamil Nadu) &amp; Palakkad (Kerala), India</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-6 py-4 font-semibold text-slate-900 bg-slate-50/50">Calibration Weights</th>
                    <td className="px-6 py-4">Grade A: 550g-650g | Grade AA: 650g+ (Heavy Copra)</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-6 py-4 font-semibold text-slate-900 bg-slate-50/50">Standard Packing</th>
                    <td className="px-6 py-4">25 Nuts per PP Woven Mesh Bag (~13-15 kg/bag) or 50 Nuts Bag</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-6 py-4 font-semibold text-slate-900 bg-slate-50/50">Container Capacity</th>
                    <td className="px-6 py-4 font-semibold text-slate-900">40ft HC: 2,100 mesh bags — 52,500 nuts, ~28 MT | 20ft: 14-15 MT</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-6 py-4 font-semibold text-slate-900 bg-slate-50/50">Transit Setpoint</th>
                    <td className="px-6 py-4 font-mono text-xs">+12C to +14C | 75-80% Relative Humidity</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-6 py-4 font-semibold text-slate-900 bg-slate-50/50">Dispatch Ports</th>
                    <td className="px-6 py-4">Cochin Port (Kerala), Chennai Port, JNPT (Nhava Sheva)</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-6 py-4 font-semibold text-slate-900 bg-slate-50/50">Registration</th>
                    <td className="px-6 py-4">Coconut Development Board (CDB), DGFT IEC &amp; GST registered; NPPO phytosanitary, fumigation &amp; COO per shipment</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Frequently Asked Questions: Coconut Export
          </h2>
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
            {FAQS.map((faq, idx) => (
              <div key={faq.question} className="p-6">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  aria-expanded={openFaq === idx}
                  aria-controls={`coconut-faq-${idx}`}
                  className="flex w-full items-center justify-between text-left font-semibold text-slate-900 focus:outline-none"
                >
                  <span className="text-base sm:text-lg">{faq.question}</span>
                  <ChevronDown className={`h-5 w-5 text-slate-500 transition-transform ${openFaq === idx ? "rotate-180 text-blue-600" : ""}`} />
                </button>
                {openFaq === idx && (
                  <div id={`coconut-faq-${idx}`} className="mt-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </article>
  );
}
