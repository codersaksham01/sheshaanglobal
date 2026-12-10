import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ShieldCheck, Phone, ArrowRight, ChevronDown } from "lucide-react";
import { ORGANIZATION_JSONLD, buildFaqPageSchema, buildWhatsAppUrl } from "@/lib/site";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { company } from "@/lib/company";

const CANONICAL_URL = `${SITE_URL}/products/green-chillies-exporter`;
const OG_IMAGE = `${SITE_URL}/assets/products/green-chilli-g4.jpg`;
const TITLE = "Green Chilli Exporter in India | G4 & Teja Cold-Chain | Sheshaan Global";
const DESCRIPTION =
  "Indian green chilli exporter: G4 & Teja pods, 7-10cm, residue-tested 3.8kg/5kg cartons, 14-15 MT per 40ft reefer via JNPT, air cargo from BOM/DEL. IEC & GST registered.";

const PRODUCT_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": `${CANONICAL_URL}#product`,
  name: "Fresh Green Chillies (G4 & Teja, India)",
  image: [OG_IMAGE],
  description:
    "Fresh G4 & Teja green chillies, 7-10cm pods with intact calyx, packed in 3.8kg/5kg ventilated cartons. 14-15 MT per 40ft reefer; pre-cooled at +7C; +7 to +10C transit.",
  sku: "SG-VEG-CHL",
  mpn: "07096010",
  category: "Fresh Vegetables > Chillies",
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
    { "@type": "PropertyValue", name: "HS Code", value: "07096010" },
    { "@type": "PropertyValue", name: "Origin", value: "Nashik & Pune (Maharashtra), Guntur (Andhra Pradesh)" },
    { "@type": "PropertyValue", name: "Varieties", value: "G4, Teja S17, Bullet, Picador/Jalapeno" },
    { "@type": "PropertyValue", name: "Standard Packing", value: "3.8kg & 5kg ventilated corrugated cartons" },
  ],
};

const FAQS = [
  {
    question: "What is the Minimum Order Quantity (MOQ) for green chilli exports?",
    answer:
      "Sea shipments start at one 40ft High Cube reefer container, roughly 14-15 MT in 3.8kg/5kg cartons. A 20ft reefer carries about 7.5 MT. Air freight to Dubai, London or Singapore can start at 1,000 kg (1 MT) palletized.",
  },
  {
    question: "What temperature and humidity are maintained during green chilli transit?",
    answer:
      "Lots are pre-cooled to +7C after harvest and shipped at +7C to +10C with 85-90% relative humidity to hold turgidity and avoid chilling injury.",
  },
  {
    question: "Which quality and residue tests are performed on chilli lots?",
    answer:
      "Lots are hand-sorted (0% yellow/red pods, broken tips under 1%) and screened for pesticide residues against EU MRL and GCC MOCCAE limits at NABL-accredited labs. Shipments ship with a Phytosanitary Certificate, Certificate of Origin and inspection report.",
  },
  {
    question: "What are the ocean and air transit times for green chillies?",
    answer:
      "Air shipments from Mumbai (BOM) reach Dubai (DXB) in about 3.5 hours and London (LHR) in about 9 hours. Sea shipments from JNPT reach Jebel Ali in 3-4 days and Dammam in 5-6 days.",
  },
];

const FAQ_JSONLD = buildFaqPageSchema(FAQS);

export const Route = createFileRoute("/products/green-chillies-exporter")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "green chillies exporter in india, G4 green chilli supplier, teja chillies export, fresh chillies JNPT cold chain, Indian green chillies wholesale",
      },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "product" },
      { property: "og:url", content: CANONICAL_URL },
      { property: "og:image", content: OG_IMAGE },
      {
        property: "og:image:alt",
        content: "G4 green chillies — Sheshaan Global",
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
              name: "Green Chilli Exporter in India",
              item: CANONICAL_URL,
            },
          ],
        }),
      },
    ],
  }),
  component: GreenChilliesPage,
});

function GreenChilliesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const waUrl = buildWhatsAppUrl({
    category: "Fresh Green Chillies (G4 / Teja)",
    message:
      "Inquiry for export-grade fresh green chillies: please share current FOB/CIF rates, carton packaging and available reefer/air schedules.",
  });

  return (
    <article className="min-h-screen bg-slate-50 text-slate-900">
      <nav aria-label="Breadcrumb" className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-xs text-slate-500 sm:px-6">
          <Link to="/" className="hover:text-blue-700">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-blue-700">Products</Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">Green Chilli Exporter in India</span>
        </div>
      </nav>

      <header className="bg-gradient-to-br from-[#10291D] via-[#062f1c] to-[#173B28] text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
            Pre-Cooled Cold-Chain &amp; NPPO Phytosanitary per Shipment
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl max-w-4xl leading-tight">
            Fresh Green Chilli Exporter in India: G4 &amp; Teja Lines (HS 07096010)
          </h1>
          <Link to="/contact" search={{ product: "Fresh green chillies" }} hash="inquiry" className="sg-button sg-button-on-dark mt-5">
            Request a Quote <ArrowRight size={17} />
          </Link>
          <p className="mt-6 text-lg text-slate-200 max-w-3xl leading-relaxed">
            <strong>Sheshaan Global exports fresh green chillies</strong> — G4, Teja and Guntur
            lines harvested in Maharashtra and Andhra Pradesh, packed in ventilated cartons and
            shipped on the JNPT reefer service or by air to Gulf and European importers.
          </p>

          <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-3">
            <img
              src={OG_IMAGE.replace(SITE_URL, "")}
              alt="G4 green chillies — Sheshaan Global"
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
              Request Chilli Export Quote on WhatsApp ({company.whatsapp})
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
        <section>
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Commercial Green Chilli Export Specifications
            </h2>
            <p className="mt-3 text-base text-slate-700 leading-relaxed bg-blue-50/80 border-l-4 border-[#173B28] p-4 rounded-r-lg">
              <strong>Procurement facts:</strong> Fresh green chillies ship in 3.8kg and 5kg
              ventilated corrugated cartons. A 40ft reefer takes 14-15 MT at +7C to +10C; a 20ft
              takes 7.5 MT. Air cargo departs daily from Mumbai (BOM) in 1-3 MT lots.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-600">
              Need the full empirical spec sheet — moisture, purity, crop calendar, 20/40ft load
              matrix and container calculator?
            </p>
            <Link
              to="/products/$category/$slug"
              params={{ category: "fresh-vegetables", slug: "green-chilli-exporter-india" }}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 hover:border-[#173B28] hover:text-[#173B28]"
            >
              Open Full Chilli Spec Sheet <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-slate-100 px-6 py-4 border-b border-slate-200">
              <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider">
                Technical Data Sheet — HS 07096010
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-700">
                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-600 border-b border-slate-200">
                  <tr>
                    <th scope="col" className="px-6 py-3 font-bold w-1/3">Parameter</th>
                    <th scope="col" className="px-6 py-3 font-bold">Export Standard</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th scope="row" className="px-6 py-4 font-semibold text-slate-900 bg-slate-50/50">HS Code</th>
                    <td className="px-6 py-4 font-mono">07096010 (Fresh Green Chillies)</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-6 py-4 font-semibold text-slate-900 bg-slate-50/50">Major Varieties</th>
                    <td className="px-6 py-4">G4 (long, bright green, pungent), Teja S17, Bullet, Kiran, Picador / Jalapeno</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-6 py-4 font-semibold text-slate-900 bg-slate-50/50">Pod Length Calibration</th>
                    <td className="px-6 py-4">7 to 9 cm, 9 to 11 cm, 10 to 12 cm, intact green calyx and stalk</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-6 py-4 font-semibold text-slate-900 bg-slate-50/50">Packaging</th>
                    <td className="px-6 py-4">3.8kg net (4.2kg gross) and 5kg 5-ply ventilated corrugated cartons, food-grade liners</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-6 py-4 font-semibold text-slate-900 bg-slate-50/50">Cold Chain Setpoint</th>
                    <td className="px-6 py-4 font-mono text-xs">Pre-cooled at +7C | Transit +7C to +10C | 85-90% RH</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-6 py-4 font-semibold text-slate-900 bg-slate-50/50">Dispatch Modes</th>
                    <td className="px-6 py-4">40ft reefer 14-15 MT via JNPT / 20ft 7.5 MT | Air cargo 1-3 MT lots from BOM / DEL</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-6 py-4 font-semibold text-slate-900 bg-slate-50/50">Registration &amp; Documents</th>
                    <td className="px-6 py-4">DGFT IEC &amp; GST registered; NPPO phytosanitary, EU MRL lab test, Certificate of Origin per shipment</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Frequently Asked Questions: Green Chilli Exports
          </h2>
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
            {FAQS.map((faq, idx) => (
              <div key={faq.question} className="p-6">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  aria-expanded={openFaq === idx}
                  aria-controls={`chilli-faq-${idx}`}
                  className="flex w-full items-center justify-between text-left font-semibold text-slate-900 focus:outline-none"
                >
                  <span className="text-base sm:text-lg">{faq.question}</span>
                  <ChevronDown className={`h-5 w-5 text-slate-500 transition-transform ${openFaq === idx ? "rotate-180 text-blue-600" : ""}`} />
                </button>
                {openFaq === idx && (
                  <div id={`chilli-faq-${idx}`} className="mt-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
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
