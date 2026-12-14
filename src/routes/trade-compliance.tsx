import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ShieldCheck,
  FileCheck2,
  CheckCircle2,
  FileText,
  Phone,
  ArrowRight,
  ChevronDown,
  Award,
  Microscope,
} from "lucide-react";
import { CompanyDocuments } from "@/components/CompanyDocuments";
import {
  BLUE,
  ORANGE,
  NAVY,
  ORGANIZATION_JSONLD,
  buildFaqPageSchema,
  buildWhatsAppUrl,
} from "@/lib/site";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const CANONICAL_URL = `${SITE_URL}/trade-compliance`;
const TITLE = "Agricultural Trade Documentation | Sheshaan Global";
const DESCRIPTION =
  "Review company registrations and documentation to discuss before an agricultural commodity shipment.";

const COMPLIANCE_FAQS = [
  {
    question: "What statutory export licenses does Sheshaan Global hold in India?",
    answer:
      "Company documents available to view include the DGFT Importer-Exporter Code (IEC), Coconut Development Board registration and GST registration.",
  },
  {
    question: "How is phytosanitary clearance managed for export consignments?",
    answer:
      "A phytosanitary certificate is arranged when the commodity and importing country require it. The export team confirms the applicable process before dispatch.",
  },
  {
    question: "What pre-shipment laboratory testing is available for overseas buyers?",
    answer:
      "We coordinate independent inspection and testing with world-leading certification bodies (SGS, Bureau Veritas, Geo-Chem, and TUV). Tests cover EU-MRL pesticide residue screening, Aflatoxin B1/total aflatoxin, heavy metals, microbial pathogens (Salmonella, E. coli), moisture content, and DNA purity for Basmati rice.",
  },
  {
    question: "What fumigation standards are followed for shipping containers?",
    answer:
      "Containers are fumigated by government-accredited pest management agencies using Methyl Bromide (MBr) or Aluminium Phosphide (Phosphine) in accordance with the destination country's quarantine guidelines (e.g., AFAS for Australia, ISPM-15 for wooden packaging, standard phytosanitary fumigation for GCC and Europe).",
  },
];

const FAQ_JSONLD = buildFaqPageSchema(COMPLIANCE_FAQS);

export const Route = createFileRoute("/trade-compliance")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "agricultural export trade compliance India, APEDA certificate exporter, DGFT IEC license, FSSAI central food export, phytosanitary certificate India, pre shipment SGS inspection",
      },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: CANONICAL_URL },
      { property: "og:image", content: "https://www.sheshaanglobal.com/assets/logo.png" },
    ],
    links: [{ rel: "canonical", href: CANONICAL_URL }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(ORGANIZATION_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(FAQ_JSONLD) },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Trade Compliance", item: CANONICAL_URL },
          ],
        }),
      },
    ],
  }),
  component: TradeCompliancePage,
});

function TradeCompliancePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const waUrl = buildWhatsAppUrl({
    category: "Statutory Compliance & Lab Reports",
    message:
      "Inquiry regarding APEDA certificates, SGS inspection reports, and destination import documentation.",
  });

  return (
    <div className="min-h-screen bg-white text-[#202923]">
      <header className="border-b border-[#E2E5DF] bg-[#F7F5EE] py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-xs text-[#59625C]"
          >
            <Link to="/" className="hover:text-[#0B3D29] underline underline-offset-4">
              Home
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#0B3D29]">Trade Compliance</span>
          </nav>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#987526]">
            Statutory Transparency &amp; Governance
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B3D29] sm:text-4xl lg:text-5xl max-w-4xl leading-tight">
            Indian Agricultural Trade Compliance &amp; Export Documentation
          </h1>
          <p className="mt-4 text-base text-[#59625C] max-w-3xl leading-relaxed">
            <strong className="text-[#202923]">
              We confirm documentation requirements before dispatch.
            </strong>{" "}
            Applicable certificates and laboratory reports depend on the commodity, destination
            regulations and agreed commercial terms.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/contact" hash="inquiry" className="sg-button">
              Request Corporate Documents <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sg-button sg-button-outline"
            >
              WhatsApp Compliance Desk
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
        <section>
          <h2 className="sg-enterprise-heading">Company Registrations</h2>
          <p className="mt-2 text-[#59625C]">
            These company registrations are separate from shipment-specific food safety,
            phytosanitary and laboratory certificates arranged per order.
          </p>
          <CompanyDocuments />
          <p className="mt-5 text-sm text-[#59625C]">
            Use the registration numbers on the documents to check the{" "}
            <a className="underline" href="https://services.gst.gov.in/services/searchtp">
              GST taxpayer register
            </a>{" "}
            and{" "}
            <a className="underline" href="https://www.dgft.gov.in/CP/?opt=view-any-iec">
              DGFT IEC lookup
            </a>
            . For Coconut Development Board registration, request a current copy from the trade
            desk.
          </p>
        </section>

        {/* FAQs */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B3D29] sm:text-3xl">
            Frequently Asked Questions: Trade Compliance &amp; Testing
          </h2>
          <div className="divide-y divide-[#E2E5DF] rounded-md border border-[#E2E5DF] bg-white">
            {COMPLIANCE_FAQS.map((faq, idx) => (
              <div key={faq.question} className="p-6">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  aria-expanded={openFaq === idx}
                  className="flex w-full items-center justify-between text-left font-semibold text-[#0B3D29] focus:outline-none"
                >
                  <span className="text-base sm:text-lg">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-[#59625C] transition-transform ${openFaq === idx ? "rotate-180 text-[#987526]" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                {openFaq === idx && (
                  <div className="mt-3 text-sm text-[#59625C] leading-relaxed border-t border-[#E2E5DF] pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
