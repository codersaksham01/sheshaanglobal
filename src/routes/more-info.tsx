import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Check, Copy, Mail, MessageCircle, Search } from "lucide-react";
import { company } from "@/lib/company";
import { buildWhatsAppUrl } from "@/lib/site";
import { buildBreadcrumbJsonLd, buildPageHead } from "@/lib/seo";

const TITLE = "Agricultural Buyer Terms & Trade Policy | Sheshaan Global";
const DESC =
  `Buyer terms and communication policy for ${company.name}: 50/50 payment structure, quotation validity, loading ports, samples and fraud-prevention rules. Operating base ${company.location}.`;
const HEAD = buildPageHead({
  title: TITLE,
  description: DESC,
  path: "/more-info",
});

const BREADCRUMB = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "More Info", path: "/more-info" },
]);

const SANA = { name: "Sana Zeba Bakshi", role: "Founder & Chief Executive Officer", email: "sanazeba@sheshaanglobal.com", handles: "Commercial decisions, annual contracts, distributor agreements and corporate matters." };
const JUNED = { name: "Juned Barade", role: "Chief Operating Officer — Trade Exhibitions", email: "junedbarade@sheshaanglobal.com", handles: "Export operations, quality coordination, shipment handover and international trade fairs." };
const SAKSHAM = { name: "Saksham Singh", role: "Business Development", email: "sakshamsingh@sheshaanglobal.com", handles: "Supply queries, order execution, CHA coordination, partnerships and buyer follow-ups." };

type PolicyCategory =
  | "Scope & Business"
  | "Payment & Pricing"
  | "Inquiries & Quotations"
  | "Logistics & Orders"
  | "Governance & Trust"
  | "Contacts & Office";

type Block =
  | { kind: "p"; text: string }
  | { kind: "list"; label?: string; items: string[] }
  | { kind: "note"; label: string; text: string };

interface PolicySection {
  id: string;
  title: string;
  category: PolicyCategory;
  badge?: string;
  summary: string;
  blocks: Block[];
}

const SECTIONS: PolicySection[] = [
  {
    id: "about-sheshaan-global",
    title: "About Sheshaan Global",
    category: "Scope & Business",
    badge: "Company Overview",
    summary: "India-based agricultural commodity merchant exporter operating out of Pune.",
    blocks: [
      {
        kind: "p",
        text: `${company.name} is an India-based exporter and supplier of agricultural commodities: rice, pulses, spices, fresh produce and nuts. Sourcing is coordinated with farmer networks and packhouse partners across Maharashtra, Gujarat, Tamil Nadu and other producing states.`,
      },
      {
        kind: "list",
        items: [
          `Operating base: ${company.location}`,
          `Registrations: ${company.registrationsSummary}`,
          `Gateway ports: ${company.gatewayPorts.join(", ")}`,
        ],
      },
      {
        kind: "p",
        text: "Buyers are requested to review these terms before initiating or confirming an order.",
      },
    ],
  },
  {
    id: "scope-of-business",
    title: "Scope of Business",
    category: "Scope & Business",
    badge: "Trade Scope",
    summary: "Agricultural commodities only; supply terms set per buyer requirement.",
    blocks: [
      {
        kind: "p",
        text: "The company deals strictly in agricultural commodities and related agri-products. Sourcing, quotation, documentation, logistics coordination and export services are provided against each buyer's requirement, subject to availability and prevailing market conditions.",
      },
      {
        kind: "list",
        label: "Primary product categories:",
        items: [
          "Fresh onions",
          "Fresh green chillies",
          "Basmati and non-basmati rice",
          "Brown husked coconuts",
          "Spices & masalas",
          "Pulses, grains and fresh fruits & vegetables",
        ],
      },
    ],
  },
  {
    id: "payment-terms",
    title: "Payment Terms",
    category: "Payment & Pricing",
    badge: "Commercial Policy",
    summary: "Initial and trial orders: 50% advance + 50% at loading. No LC on trial orders.",
    blocks: [
      {
        kind: "note",
        label: "Initial / trial orders",
        text: "Standard terms are 50% advance payment and 50% at the time of loading. Where mutually agreed, the balance may be settled against the shipping bill or shipping documents.",
      },
      {
        kind: "note",
        label: "Letter of Credit",
        text: "Letter of Credit (LC) terms are not accepted for initial or trial orders.",
      },
      {
        kind: "note",
        label: "Established buyers",
        text: "After completed initial transactions, more flexible payment arrangements may be discussed, subject to mutual agreement, transaction history and written confirmation by Sheshaan Global before they apply.",
      },
    ],
  },
  {
    id: "inquiry-and-quotation-policy",
    title: "Inquiry & Quotation Policy",
    category: "Inquiries & Quotations",
    badge: "RFQ Guidelines",
    summary: "Complete specifications in the first inquiry shorten quotation turnaround.",
    blocks: [
      {
        kind: "p",
        text: "For an accurate first quotation, provide: product and specification, quantity or MOQ, destination port, preferred packaging, quality or grade, payment terms, required certifications, target shipment timeline and any specific documentation requirements.",
      },
      {
        kind: "list",
        label: "Quotation preparation time:",
        items: [
          "Standard inquiries: up to 2 working days.",
          "Multi-product or special-spec inquiries: up to 5 working days.",
        ],
      },
    ],
  },
  {
    id: "quotation-validity",
    title: "Quotation Validity",
    category: "Payment & Pricing",
    badge: "2 Calendar Days",
    summary: "Quotations are valid for 2 calendar days from issue unless stated otherwise.",
    blocks: [
      {
        kind: "p",
        text: "Commodity prices, freight, exchange rates and availability change frequently. After the validity period expires, quoted prices may be revised without prior notice. To hold the quoted terms, confirm the order within 2 calendar days from issue.",
      },
    ],
  },
  {
    id: "pricing-and-market-conditions",
    title: "Pricing & Market Conditions",
    category: "Payment & Pricing",
    badge: "Market Dynamic",
    summary: "Prices reflect market conditions at the time of quotation, not a permanent commitment.",
    blocks: [
      {
        kind: "p",
        text: "A quotation is prepared against prevailing market conditions: commodity prices, availability, sourcing and logistics costs, packaging, quality specifications, route, applicable government charges and exchange rates. A material change in any of these may vary the final price.",
      },
    ],
  },
  {
    id: "official-communication-channels",
    title: "Official Communication Channels",
    category: "Contacts & Office",
    badge: "Fraud Prevention",
    summary: "Communicate only through the verified official domain and @sheshaanglobal.com addresses.",
    blocks: [
      {
        kind: "list",
        items: [
          `Official website: ${company.website}`,
          `General inquiries: ${company.email}`,
          `WhatsApp: ${company.whatsapp}`,
          "Authorized email domain: @sheshaanglobal.com",
        ],
      },
      {
        kind: "p",
        text: "All business communication through these channels is routed to the designated desk.",
      },
    ],
  },
  {
    id: "department-and-management-contacts",
    title: "Department & Management Contacts",
    category: "Contacts & Office",
    badge: "Executive Directory",
    summary: "Route communication to the desk that owns your requirement.",
    blocks: [
      {
        kind: "list",
        label: "Direct lines:",
        items: [
          `Export Desk — ${company.email} (first point of contact for quotations, samples, documents and shipment tracking)`,
          `${SAKSHAM.name} — ${SAKSHAM.email} — ${SAKSHAM.handles}`,
          `${JUNED.name} — ${JUNED.email} — ${JUNED.handles}`,
          `${SANA.name} — ${SANA.email} — ${SANA.handles}`,
        ],
      },
      {
        kind: "list",
        label: "Phone & WhatsApp (official numbers only):",
        items: [
          `Phone: ${company.phone} — tel:+${company.phoneRaw}`,
          `WhatsApp: ${company.whatsapp} — +${company.whatsappRaw}`,
        ],
      },
    ],
  },
  {
    id: "supply-related-queries",
    title: "Supply-Related Queries",
    category: "Logistics & Orders",
    badge: "Operational Routing",
    summary: "Route supply, execution and CHA matters to the Business Development desk.",
    blocks: [
      {
        kind: "p",
        text: `Supply-related, order-execution, CHA and shipment-coordination matters go to ${SAKSHAM.email}. Use the general inquiry address for initial product questions; operational requests routed there are forwarded to the execution desk, which delays the response.`,
      },
    ],
  },
  {
    id: "cha-and-logistics-coordination",
    title: "CHA & Logistics Coordination",
    category: "Logistics & Orders",
    badge: "Customs & Port",
    summary: "A designated Customs House Agent executes export clearance at the gateway ports.",
    blocks: [
      {
        kind: "p",
        text: `Export clearance is executed through a designated Customs House Agent (CHA) at ${company.gatewayPorts.join(", ")}. CHA-related queries, documentation coordination and port matters are handled through the Business Development desk, in line with the agreed Incoterm and shipment requirements.`,
      },
    ],
  },
  {
    id: "shipment-and-vessel-transparency",
    title: "Shipment & Vessel Transparency",
    category: "Logistics & Orders",
    badge: "Vessel Planning",
    summary: "Vessel, stuffing and seal information is shared with the buyer before release.",
    blocks: [
      {
        kind: "list",
        label: "Shared with the buyer before vessel release:",
        items: [
          "Available vessel and voyage details",
          "Container stuffing photographs",
          "Container and seal numbers",
          "Verified draft shipping documents",
        ],
      },
    ],
  },
  {
    id: "buyer-information-and-inquiry-requirements",
    title: "Buyer Information & Inquiry Requirements",
    category: "Inquiries & Quotations",
    badge: "Inquiry Checklist",
    summary: "One complete inquiry replaces several rounds of clarification.",
    blocks: [
      {
        kind: "note",
        label: "Fastest-response formula",
        text: "Product + Quantity/MOQ + Destination Port + Quality/Grade + Packaging + Payment Terms + Required Certifications + Shipment Requirement.",
      },
      {
        kind: "p",
        text: "An incomplete inquiry may require clarification and lengthens quotation preparation.",
      },
    ],
  },
  {
    id: "product-certifications-and-documentation",
    title: "Product Certifications & Documentation",
    category: "Inquiries & Quotations",
    badge: "Compliance",
    summary: "State certification and inspection requirements at the inquiry stage.",
    blocks: [
      {
        kind: "p",
        text: "Where a destination requires product certifications, inspection documents, laboratory reports or specific export documentation, state the requirement in the inquiry. Combined requests with special documentation allow up to 5 working days for verification and coordination.",
      },
    ],
  },
  {
    id: "samples-policy",
    title: "Samples",
    category: "Logistics & Orders",
    badge: "Sample Policy",
    summary: "Samples are arranged after the requirement is verified, not on every inquiry.",
    blocks: [
      {
        kind: "list",
        label: "Sample guidelines:",
        items: [
          "Samples are not dispatched automatically on every inquiry.",
          "An online meeting may be arranged first to verify the requirement, specification and commercial terms.",
          "For initial orders, sample arrangements follow acceptance of the applicable payment and commercial terms.",
          "Sample sizes are typically 250 g to 1 kg; courier charges are borne by the buyer.",
          "Perishable items may be represented by photographs, videos and inspection reports where quarantine rules restrict small consignments.",
        ],
      },
    ],
  },
  {
    id: "order-confirmation",
    title: "Order Confirmation",
    category: "Logistics & Orders",
    badge: "Commercial PO",
    summary: "An order is confirmed only when six conditions are met in writing.",
    blocks: [
      {
        kind: "list",
        label: "Confirmation conditions:",
        items: [
          "Product specifications mutually agreed",
          "Quantity and destination confirmed",
          "Price accepted within the quotation validity period",
          "Payment terms mutually accepted",
          "Required documentation and commercial conditions clarified",
          "Advance payment or other agreed confirmation requirement fulfilled",
        ],
      },
      {
        kind: "note",
        label: "Notice",
        text: "Verbal discussions and preliminary inquiries do not constitute a confirmed purchase order unless acknowledged in writing by Sheshaan Global.",
      },
    ],
  },
  {
    id: "lead-follow-up-and-inquiry-closure",
    title: "Lead Follow-Up & Inquiry Closure",
    category: "Inquiries & Quotations",
    badge: "7-Day Rule",
    summary: "Inquiries inactive for 7 days after a quotation may be closed.",
    blocks: [
      {
        kind: "p",
        text: "If no confirmation or response is received for 7 consecutive days after a quotation is issued, the inquiry may be considered closed for commercial follow-up. A closed inquiry can be reopened on a new confirmation or updated requirement, subject to prevailing prices and availability.",
      },
    ],
  },
  {
    id: "daily-market-pricing",
    title: "Daily Market Pricing",
    category: "Payment & Pricing",
    badge: "Price Updates",
    summary: "Commodity price updates are shared through the official WhatsApp group.",
    blocks: [
      {
        kind: "p",
        text: "Prices move with crop arrival, weather, mandi conditions and international demand. Buyers who need current indicative pricing can request access to the official Sheshaan Global WhatsApp group via the WhatsApp link on this page. Updates in the group are indicative and remain subject to quotation validity and final commercial confirmation.",
      },
    ],
  },
  {
    id: "long-term-business-relationships",
    title: "Long-Term Business Relationships",
    category: "Governance & Trust",
    badge: "Partnership Programme",
    summary: "Repeat buyers can move to programmed, seasonal supply terms.",
    blocks: [
      {
        kind: "list",
        label: "Available after established transactions:",
        items: [
          "Larger order volumes and dedicated packhouse allocation",
          "Recurring monthly programmed shipments",
          "More flexible payment structures",
          "Long-term seasonal supply arrangements",
          "Customized commercial and packaging terms",
        ],
      },
      {
        kind: "p",
        text: "All arrangements are subject to mutual agreement and written confirmation.",
      },
    ],
  },
  {
    id: "business-ethics-and-professional-conduct",
    title: "Business Ethics & Professional Conduct",
    category: "Governance & Trust",
    badge: "Ethics Code",
    summary: "Professionalism is expected in both directions.",
    blocks: [
      {
        kind: "list",
        items: [
          "Transparent communication",
          "Honest commercial information",
          "Timely coordination and loading",
          "Proper export documentation",
          "Professional ethical conduct",
          "Respect for commercial commitments",
        ],
      },
      {
        kind: "p",
        text: "The same standards of punctuality and good-faith communication are expected from buyers and partners.",
      },
    ],
  },
  {
    id: "fraud-prevention-and-official-domain-policy",
    title: "Fraud Prevention & Official Domain Policy",
    category: "Governance & Trust",
    badge: "Critical Alert",
    summary: "Verify senders and bank instructions before paying.",
    blocks: [
      {
        kind: "list",
        label: "Before making any payment, verify:",
        items: [
          `The official website is ${company.website} — no other domain`,
          "Emails come from the @sheshaanglobal.com domain only",
          "Bank details match the account previously confirmed in writing",
          "Suspicious quotations, invoices or bank-detail changes are confirmed by phone with the authorized team before action",
        ],
      },
      {
        kind: "note",
        label: "Do not pay third parties",
        text: "Do not make payments to any third party or unauthorized account without independently verifying the instructions with the management contacts listed above.",
      },
    ],
  },
  {
    id: "website-privacy-and-technical-information",
    title: "Website Privacy & Technical Information",
    category: "Governance & Trust",
    badge: "Privacy First",
    summary: "Minimal data collection; no advertising cookies.",
    blocks: [
      {
        kind: "list",
        items: [
          "The website does not use advertising cookies or third-party profiling.",
          "Inquiry data is used to respond to the inquiry, prepare quotations and manage shipments.",
          "Business communication runs through the official channels listed above.",
        ],
      },
    ],
  },
  {
    id: "office-address",
    title: "Office Address",
    category: "Contacts & Office",
    badge: "Pune, India",
    summary: "Operating base in Camp, Pune; visits by prior arrangement.",
    blocks: [
      {
        kind: "note",
        label: "Operating base",
        text: `${company.name} — ${company.location}. Visits are arranged in advance through the official contact channels.`,
      },
    ],
  },
  {
    id: "office-availability",
    title: "Office Availability",
    category: "Contacts & Office",
    badge: "Business Hours",
    summary: "Mon–Sat, 9:30 AM – 7:00 PM IST; replies on working days, within 24 hours.",
    blocks: [
      {
        kind: "p",
        text: "The desk is active Monday to Saturday, 9:30 AM – 7:00 PM IST. Response times vary with port loadings, farm sourcing and documentation work. Where no reply arrives, the team is working on your quotation, documentation or shipment — follow up on the same channel.",
      },
    ],
  },
  {
    id: "website-and-administration",
    title: "Website & Administration",
    category: "Contacts & Office",
    badge: "Digital Operations",
    summary: "Website technical matters are handled by the Business Development desk.",
    blocks: [
      {
        kind: "p",
        text: `The website and its digital systems are administered by ${SAKSHAM.name} and the business execution team. Technical or administrative matters on the site are routed through ${SAKSHAM.email}.`,
      },
    ],
  },
  {
    id: "accuracy-of-commercial-information",
    title: "Accuracy of Commercial Information",
    category: "Governance & Trust",
    badge: "Legal Notice",
    summary: "Catalogue figures are reference data; only issued quotations are binding.",
    blocks: [
      {
        kind: "p",
        text: "Product specifications, prices, availability and shipment schedules are subject to verification and final confirmation. Sheshaan Global may correct typographical, technical, pricing or documentation errors where identified.",
      },
      {
        kind: "note",
        label: "Official commitment",
        text: "Only a quotation or commercial confirmation formally issued by an authorized representative of Sheshaan Global is an official commercial commitment.",
      },
    ],
  },
  {
    id: "buyer-responsibility",
    title: "Buyer Responsibility",
    category: "Governance & Trust",
    badge: "Import Compliance",
    summary: "The buyer owns destination-side import compliance.",
    blocks: [
      {
        kind: "list",
        label: "Buyer responsibilities:",
        items: [
          "Import requirements, tariffs and licenses in the destination country",
          "Destination regulatory mandates, including required certifications (Phyto, Halal, etc.)",
          "Product specification and packaging / labelling compliance at destination",
          "Payment compliance and bank routing",
          "Customs clearance procedures on the destination side",
        ],
      },
      {
        kind: "p",
        text: "The buyer should independently confirm that the product and documentation meet the destination's import requirements.",
      },
    ],
  },
  {
    id: "acceptance-of-terms",
    title: "Acceptance of Terms",
    category: "Governance & Trust",
    badge: "Binding Agreement",
    summary: "Inquiring or ordering means these terms have been read and accepted.",
    blocks: [
      {
        kind: "p",
        text: "By submitting an inquiry, requesting a quotation or placing an order, the buyer acknowledges having reviewed these terms and agrees to conduct the transaction on the mutually confirmed commercial terms. Any deviation from these terms must be expressly agreed and confirmed in writing by an authorized representative of Sheshaan Global.",
      },
    ],
  },
  {
    id: "contact-us",
    title: "Contact & Formal Commitment",
    category: "Contacts & Office",
    badge: "Official Contacts",
    summary: "Official contact directory, signed by the Founder & CEO.",
    blocks: [
      {
        kind: "list",
        label: "Contact directory:",
        items: [
          `Website — ${company.website}`,
          `General inquiries — ${company.email}`,
          `Phone — ${company.phone} / WhatsApp — ${company.whatsapp}`,
          `Business execution & partnerships — ${SAKSHAM.name}, ${SAKSHAM.email}`,
          `Trade fairs & visits — ${JUNED.name}, ${JUNED.email}`,
          `Founder & CEO — ${SANA.name}, ${SANA.email}`,
          `Operating base — ${company.location}`,
        ],
      },
      {
        kind: "note",
        label: "Our commitment",
        text: "International trade is a long-term relationship, not a one-off transaction. Sheshaan Global works on transparent sourcing, verified quality, punctual loading and honest commercial information.",
      },
      {
        kind: "p",
        text: `— ${SANA.name}, CEO & Founder, Sheshaan Global`,
      },
    ],
  },
];

const HIGHLIGHTS: { title: string; highlight: string; lines: string[] }[] = [
  {
    title: "Payment Structure",
    highlight: "50% advance + 50% at loading",
    lines: [
      "Initial & trial orders: 50% advance + 50% at loading.",
      "Balance against shipping bill / docs where mutually agreed.",
      "No LC for initial or trial shipments.",
    ],
  },
  {
    title: "Quotation Turnaround",
    highlight: "2–5 working days",
    lines: [
      "Standard inquiries: within 2 working days.",
      "Multi-product or complex specs: up to 5 working days.",
      "Quotation validity: 2 calendar days from issue.",
    ],
  },
  {
    title: "Loading Ports",
    highlight: company.gatewayPorts.join(", "),
    lines: [
      ...company.gatewayPorts,
      "Air cargo from BOM, DEL and MAA for sample and trial lots.",
    ],
  },
  {
    title: "Accepted Incoterms",
    highlight: "FOB, CIF, CFR",
    lines: [
      "Primary: FOB, CIF, CFR.",
      "EXW, FCA or DDP on agreement.",
      "CHA coordination at the agreed port of loading.",
    ],
  },
  {
    title: "Private Label & Packaging",
    highlight: "Buyer artwork supported",
    lines: [
      "Private-label packing for retail chains and distributors.",
      "Mesh bags, cartons, jute, flexi-bags and vacuum packs.",
      "Buyer artwork and multi-lingual label support.",
    ],
  },
  {
    title: "Governance & Transparency",
    highlight: "Official channels only",
    lines: [
      "Fraud prevention: verify domain and bank instructions.",
      "Stuffing photos and seal numbers shared before release.",
      "Direct escalation to the founder & executive desk.",
    ],
  },
];

const CATEGORY_ORDER: PolicyCategory[] = [
  "Scope & Business",
  "Payment & Pricing",
  "Inquiries & Quotations",
  "Logistics & Orders",
  "Governance & Trust",
  "Contacts & Office",
];

function MoreInfoPage() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | PolicyCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (text: string, key: string) => {
    if (typeof window !== "undefined" && navigator?.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SECTIONS.filter((s) => {
      if (selectedCategory !== "All" && s.category !== selectedCategory) return false;
      if (!q) return true;
      const hay = `${s.title} ${s.summary} ${s.category} ${s.badge ?? ""}`.toLowerCase();
      return hay.includes(q) || s.id.replace(/-/g, " ").includes(q);
    });
  }, [selectedCategory, searchQuery]);

  const waUrl = buildWhatsAppUrl({
    category: "Terms & Trade Policy",
    message: "Hello Sheshaan Global. I have read the buyer terms and trade policy and would like to discuss an order.",
  });

  return (
    <main className="sg-home sg-enterprise">
      <section className="sg-container sg-section">
        <nav className="sg-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <span aria-current="page">More Info</span>
        </nav>
        <h1>Buyer Terms &amp; Trade Policy</h1>
        <p className="sg-lead">
          {company.name} is an India-based agricultural commodity exporter. Review the payment,
          quotation, logistics and communication rules below before placing or confirming an order.
        </p>
        <div className="sg-actions">
          <a href="#payment-terms" className="sg-button sg-button-outline">
            Payment Terms
          </a>
          <a href="#fraud-prevention-and-official-domain-policy" className="sg-button sg-button-outline">
            Fraud Prevention
          </a>
          <a href="#contact-us" className="sg-button">
            Contact Directory
          </a>
        </div>
      </section>

      <section className="sg-container sg-section" aria-label="Trade highlights">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((t) => (
            <article key={t.title} className="about-document-panel" style={{ gridTemplateColumns: "1fr" }}>
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h2>{t.title}</h2>
                  <span className="text-xs font-semibold text-[#6E4413]">{t.highlight}</span>
                </div>
                <ul className="about-checklist">
                  {t.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sg-container sg-section" aria-label="Policy index">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2>Policy Index — 28 Sections</h2>
            <p>Search by keyword (payment, LC, validity, samples, CHA) or filter by category.</p>
          </div>
          <div className="relative min-w-[260px] max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C6660]" />
            <input
              type="text"
              placeholder="Search policy sections..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-[#E3E1D6] bg-[#FFFDF7] py-2 pl-9 pr-4 text-sm text-[#1A241F] placeholder-[#5C6660] focus:border-[#173B28] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-[#E3E1D6] pt-4">
          {(["All", ...CATEGORY_ORDER] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#173B28] text-white"
                    : "bg-[#F8F6EF] text-[#5C6660] hover:bg-[#E3E1D6]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {(searchQuery || selectedCategory !== "All") && (
          <div className="mt-4 flex items-center justify-between text-xs text-[#5C6660]">
            <span>
              Showing <strong>{filteredSections.length}</strong> of {SECTIONS.length} sections
              {selectedCategory !== "All" && ` in "${selectedCategory}"`}
              {searchQuery && ` matching "${searchQuery}"`}
            </span>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="font-medium text-[#6E4413] hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}

        <div className="mt-6 space-y-6">
          {filteredSections.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#E3E1D6] bg-white p-10 text-center">
              <p>No matching sections. Clear the search or category filter.</p>
            </div>
          ) : (
            filteredSections.map((sec) => (
              <article
                key={sec.id}
                id={sec.id}
                className="rounded-xl border border-[#E3E1D6] bg-[#FFFDF7] p-6 md:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3E1D6] pb-4">
                  <h3>
                    <span className="mr-2 inline-block w-8 text-right text-xs font-bold text-[#6E4413]">
                      {String(SECTIONS.indexOf(sec) + 1).padStart(2, "0")}
                    </span>
                    {sec.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#F8F6EF] px-3 py-1 text-xs text-[#5C6660]">
                      {sec.category}
                    </span>
                    {sec.badge && (
                      <span className="rounded-full border border-[#E3E1D6] bg-[#F8F6EF] px-3 py-1 text-xs font-semibold text-[#6E4413]">
                        {sec.badge}
                      </span>
                    )}
                  </div>
                </div>
                <p className="mt-3 text-sm text-[#5C6660]">{sec.summary}</p>
                <div className="mt-4 space-y-4">
                  {sec.blocks.map((b, bi) => {
                    if (b.kind === "p") return <p key={bi}>{b.text}</p>;
                    if (b.kind === "list")
                      return (
                        <div key={bi}>
                          {b.label && <p className="mb-2 text-sm font-semibold">{b.label}</p>}
                          <ul className="about-checklist">{b.items.map((it) => <li key={it}>{it}</li>)}</ul>
                        </div>
                      );
                    return (
                      <div key={bi} className="about-document-panel" style={{ gridTemplateColumns: "1fr" }}>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-[#6E4413]">{b.label}</p>
                          <p className="mt-1 text-sm">{b.text}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {sec.id === "office-address" && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      onClick={() => handleCopy(company.location, "address")}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#E3E1D6] bg-white px-3 py-1.5 text-xs font-semibold text-[#5C6660] hover:bg-[#F8F6EF]"
                    >
                      {copiedKey === "address" ? (
                        <>
                          <Check className="h-3.5 w-3.5" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" /> Copy Address
                        </>
                      )}
                    </button>
                    <a
                      href="https://maps.google.com/?q=Sheshaan+Global+Pune"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#E3E1D6] bg-white px-3 py-1.5 text-xs font-semibold text-[#6E4413] hover:bg-[#F8F6EF]"
                    >
                      View on Map
                    </a>
                  </div>
                )}
              </article>
            ))
          )}
        </div>

        <div className="sg-split mt-12">
          <div>
            <h2>Need Sourcing &amp; Quality Details?</h2>
            <p>
              The full company profile, inspection stages, lab protocols, sample guidelines and
              privacy policy are in the company policies page.
            </p>
          </div>
          <div className="sg-actions">
            <Link to="/company-policies" className="sg-button">
              Open Company &amp; Policies
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-sm"
            style={{ background: "linear-gradient(135deg, #25D366, #128C7E)" }}
          >
            <MessageCircle className="h-4 w-4" /> Discuss terms on WhatsApp
          </a>
          <a
            href={`mailto:${company.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#E3E1D6] bg-white px-5 py-2.5 text-sm font-semibold text-[#1A241F] hover:bg-[#F8F6EF]"
          >
            <Mail className="h-4 w-4" /> {company.email}
          </a>
          <a
            href={`mailto:${SAKSHAM.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#E3E1D6] bg-white px-5 py-2.5 text-sm font-semibold text-[#6E4413] hover:bg-[#F8F6EF]"
          >
            <Mail className="h-4 w-4" /> Supply Desk: {SAKSHAM.email}
          </a>
          <Link to="/contact" className="sg-button">
            Send an RFQ inquiry
          </Link>
        </div>
      </section>
    </main>
  );
}

export const Route = createFileRoute("/more-info")({
  head: () => ({
    meta: HEAD.meta,
    links: HEAD.links,
    scripts: [{ type: "application/ld+json", children: JSON.stringify(BREADCRUMB) }],
  }),
  component: MoreInfoPage,
});
