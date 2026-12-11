import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ShieldCheck, Phone, ArrowRight, ChevronDown } from "lucide-react";
import {
  ORGANIZATION_JSONLD,
  buildFaqPageSchema,
  buildWhatsAppUrl,
} from "@/lib/site";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { company } from "@/lib/company";

const CANONICAL_URL = `${SITE_URL}/products/spices-masalas-exporter`;
const OG_IMAGE = `${SITE_URL}/assets/products/cumin-seeds-jeera.jpg`;
const TITLE = "Spices & Masalas Exporter in India | Unjha Cumin & Sangli Turmeric";
const DESCRIPTION =
  "Whole & ground Indian spices: Unjha cumin 99.5% sortex, Sangli turmeric curcumin 3-5%, Guntur red chilli & coriander. ETO-free steam-sterilized, EU MRL compliant. 25-50kg sacks via Mundra & JNPT.";

const PRODUCT_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": `${CANONICAL_URL}#product`,
  name: "Indian Whole & Ground Spices (Cumin, Turmeric, Red Chilli, Coriander)",
  image: [OG_IMAGE],
  "description":
    "Export quality Indian spices sourced directly from Unjha, Sangli, Guntur, and Idukki. Machine cleaned, sortex graded, ETO-free whole spices and micro-pulverized spice powders packed in vacuum-sealed bags and multi-ply paper sacks.",
  "sku": "SG-IND-SPIC-09093100",
  "mpn": "09093100",
  "category": "Spices & Herbs",
  "brand": { "@type": "Brand", "name": SITE_NAME },
  "countryOfOrigin": { "@type": "Country", "name": "India" },
  "offers": {
    "@type": "Offer",
    priceCurrency: "INR",
    price: 0,
    availability: "https://schema.org/InStock",
    url: CANONICAL_URL,
    seller: { "@id": `${SITE_URL}/#corporation` },
  },
  "additionalProperty": [
    { "@type": "PropertyValue", name: "HS Codes", value: "090931 (Cumin), 091030 (Turmeric), 090421 (Chilli), 090921 (Coriander)" },
    { "@type": "PropertyValue", name: "Quality Standards", value: "Machine Cleaned (99%), Sortex Cleaned (99.5%), ETO-Free / Steam Sterilized" },
    { "@type": "PropertyValue", name: "Packaging", value: "25kg / 50kg Multi-Wall Paper Sacks, Jute Bags, 1kg-5kg Vacuum Pouches" },
  ],
};

const FAQS = [
  {
    question: "What spice varieties and purities do you supply?",
    answer:
      "We supply Unjha Cumin seeds (Machine Cleaned 99% & Sortex 99.5%), Sangli/Salem Turmeric fingers and powder (Curcumin 3% to 5%), Guntur S4/Teja whole dried red chillies, and Eagle-quality Coriander seeds.",
  },
  {
    question: "Are your spices compliant with European (EU-MRL) and US FDA regulations?",
    answer:
      "Yes. Our spices are steam-sterilized (ETO-free) and tested at NABL-accredited labs for pesticide Maximum Residue Limits (MRL), Aflatoxin, Ochratoxin, and Salmonella, fully complying with EU Regulation 396/2005 and US FDA Food Safety Modernization Act standards.",
  },
  {
    question: "What is the Minimum Order Quantity (MOQ) for spices?",
    answer:
      "Our standard MOQ is one 20ft container (1x20ft FCL), carrying 14 to 18 MT of whole seeds or 18 to 22 MT of ground spice powders. Consolidated mixed containers (LCL/multi-commodity FCL) are available upon request.",
  },
];

const FAQ_JSONLD = buildFaqPageSchema(FAQS);

export const Route = createFileRoute("/products/spices-masalas-exporter")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "keywords", content: "spices exporter in india, indian spices wholesale, unjha cumin seeds exporter, sangli turmeric finger supplier, guntur s4 red chilli export, unjha cumin seeds export" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "product" },
      { property: "og:url", content: CANONICAL_URL },
      { property: "og:image", content: OG_IMAGE },
      {
        property: "og:image:alt",
        content: "Unjha cumin seeds (jeera) — Sheshaan Global",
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
            { "@type": "ListItem", position: 3, name: "Spices & Masalas Exporter", item: CANONICAL_URL },
          ],
        }),
      },
    ],
  }),
  component: SpicesProductPage,
});

function SpicesProductPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const waUrl = buildWhatsAppUrl({
    category: "Whole & Ground Indian Spices",
    message: "Inquiry for Bulk Spices Export: Interested in Cumin / Turmeric / Red Chilli / Coriander lots. Please share COA specifications and FOB Mundra / JNPT rates.",
  });

  return (
    <article className="min-h-screen bg-slate-50 text-slate-900">
      <nav aria-label="Breadcrumb" className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-xs text-slate-500 sm:px-6">
          <Link to="/" className="hover:text-blue-700">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-blue-700">Products</Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">Spices &amp; Masalas Exporter</span>
        </div>
      </nav>

      <header className="bg-gradient-to-br from-[#10291D] via-[#331804] to-[#173B28] text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-400">
            <ShieldCheck className="h-4 w-4" />
            IEC &amp; GST Registered • ETO-Free Steam-Sterilized Lines • EU MRL Tested
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl max-w-4xl leading-tight">
            Indian Spices Exporter: Whole &amp; Ground Cumin, Turmeric, Chilli &amp; Coriander
          </h1>
          <Link to="/contact" search={{ product: "Whole & ground spices" }} hash="inquiry" className="sg-button sg-button-on-dark mt-5">
            Request a Quote <ArrowRight size={17} />
          </Link>
          <p className="mt-6 text-lg text-slate-200 max-w-3xl leading-relaxed">
            <strong>Sheshaan Global exports Indian whole &amp; ground spices</strong> — Unjha cumin,
            Sangli turmeric, Guntur S4 chilli and coriander — machine-cleaned and ETO-free, shipped
            in 25kg and 50kg sacks to importers across the Gulf, Europe, the USA and Asia.
          </p>

          <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-3">
            <img
              src={OG_IMAGE.replace(SITE_URL, "")}
              alt="Unjha cumin seeds (jeera) — Sheshaan Global"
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
              Request Spices Price List on WhatsApp ({company.whatsapp})
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
        <section>
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Commercial Spices Export Portfolio
            </h2>
            <p className="mt-3 text-base text-slate-700 leading-relaxed bg-blue-50/80 border-l-4 border-[#173B28] p-4 rounded-r-lg">
              <strong>Quality Guarantee:</strong> All spice consignments are machine cleaned or sortex graded to 99.5% purity with steam sterilization options, packed in nitrogen-flushed or moisture-barrier sacks to maintain volatile oil content during transit.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-600">
              Need the full empirical spec sheet — moisture, purity, crop calendar, 20/40ft load
              matrix and container calculator?
            </p>
            <Link
              to="/products/$category/$slug"
              params={{ category: "spices-herbs", slug: "cumin-seeds-jeera-exporter-india" }}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 hover:border-[#173B28] hover:text-[#173B28]"
            >
              Open Full Cumin Spec Sheet <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-slate-100 px-6 py-4 border-b border-slate-200">
              <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider">
                Technical Data Sheet — Key Spices
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-700">
                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-600 border-b border-slate-200">
                  <tr>
                    <th scope="col" className="px-6 py-3 font-bold w-1/4">Commodity</th>
                    <th scope="col" className="px-6 py-3 font-bold">HS Code</th>
                    <th scope="col" className="px-6 py-3 font-bold">Origin &amp; Grades</th>
                    <th scope="col" className="px-6 py-3 font-bold">Standard Packaging</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <th scope="row" className="px-6 py-4 font-semibold text-slate-900 bg-slate-50/50">Cumin Seeds (Jeera)</th>
                    <td className="px-6 py-4 font-mono text-xs">09093129</td>
                    <td className="px-6 py-4">Unjha (Gujarat) • Machine Cleaned 99%, Sortex 99.5%</td>
                    <td className="px-6 py-4">25kg / 50kg PP &amp; Paper Bags</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-6 py-4 font-semibold text-slate-900 bg-slate-50/50">Turmeric Fingers &amp; Powder</th>
                    <td className="px-6 py-4 font-mono text-xs">09103020 / 09103030</td>
                    <td className="px-6 py-4">Sangli &amp; Salem • Curcumin 3.0% to 5.0%+</td>
                    <td className="px-6 py-4">25kg Jute Bags / Craft Paper Sacks</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-6 py-4 font-semibold text-slate-900 bg-slate-50/50">Dry Red Chilli</th>
                    <td className="px-6 py-4 font-mono text-xs">09042110</td>
                    <td className="px-6 py-4">Guntur (Andhra Pradesh) • S4 Sananam, Teja, Byadgi</td>
                    <td className="px-6 py-4">10kg / 25kg Jute Bags with stem/stemless</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-6 py-4 font-semibold text-slate-900 bg-slate-50/50">Coriander Seeds (Dhania)</th>
                    <td className="px-6 py-4 font-mono text-xs">09092110</td>
                    <td className="px-6 py-4">Ramganj Mandi (Rajasthan) • Eagle, Scooter, Badami</td>
                    <td className="px-6 py-4">25kg PP / Multi-wall Paper Bags</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Frequently Asked Questions: Spices Export
          </h2>
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
            {FAQS.map((faq, idx) => (
              <div key={faq.question} className="p-6">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  aria-expanded={openFaq === idx}
                  aria-controls={`spices-faq-${idx}`}
                  className="flex w-full items-center justify-between text-left font-semibold text-slate-900 focus:outline-none"
                >
                  <span className="text-base sm:text-lg">{faq.question}</span>
                  <ChevronDown className={`h-5 w-5 text-slate-500 transition-transform ${openFaq === idx ? "rotate-180 text-blue-600" : ""}`} />
                </button>
                {openFaq === idx && (
                  <div id={`spices-faq-${idx}`} className="mt-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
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
