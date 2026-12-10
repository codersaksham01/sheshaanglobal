import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, FlaskConical, Lock, PackageSearch } from "lucide-react";
import { company } from "@/lib/company";
import { buildBreadcrumbJsonLd, buildPageHead, SITE_URL } from "@/lib/seo";

const TITLE = "Company Policies & Sample Terms | Sheshaan Global";
const DESC =
  "About Sheshaan Global, quality control process, sample policy and privacy policy — an Indian agricultural commodity merchant exporter based in Pune.";

const HEAD = buildPageHead({
  title: TITLE,
  description: DESC,
  path: "/company-policies",
  noindex: true,
});

const BREADCRUMB = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Company Policies", path: "/company-policies" },
]);

export const Route = createFileRoute("/company-policies")({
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
  component: CompanyPoliciesPage,
});

const SECTIONS = [
  {
    id: "about-us",
    Icon: Building2,
    title: "About Us",
    body: [
      "Sheshaan Global is an India-based agricultural export house supplying fresh produce, grains, pulses, spices and coconut products to international buyers.",
      "Current focus categories are onions, fresh green chillies, basmati and non-basmati rice and coconuts. Alongside these, the catalogue covers rice, pulses, spices, nuts, grains, oilseeds and fresh produce.",
      "The company holds GST registration, a DGFT Importer-Exporter Code (IEC) and Coconut Development Board (CDB) registration. Shipment-specific certificates are arranged per order.",
      "Procurement is coordinated with farmer networks and packhouse partners across Maharashtra, Gujarat, Tamil Nadu and other producing states, with grading, packing and dispatch confirmed per lot.",
    ],
  },
  {
    id: "quality-control",
    Icon: FlaskConical,
    title: "Quality Control Process",
    list: [
      "Sourcing audit — produce is procured only from mapped farms and approved packhouses with traceable lot records.",
      "Incoming inspection — every lot is checked for size, colour, moisture, foreign matter and damage before it is accepted.",
      "Grading & sorting — manual and mechanical grading to the buyer's agreed specification (e.g. 55–65 mm onions).",
      "Laboratory testing — pesticide residue, moisture and microbiological testing through accredited third-party labs where required by the destination market.",
      "Packing verification — packing material, net weight and labelling are verified against the proforma invoice and buyer artwork.",
      "Pre-shipment inspection — container stuffing photographs, temperature/ventilation settings and seal numbers are shared with the buyer.",
      "Documentation check — phytosanitary certificate, Certificate of Origin, fumigation certificate and Bill of Lading are cross-verified before release.",
    ],
  },
  {
    id: "sample-policy",
    Icon: PackageSearch,
    title: "Sample Policy",
    body: [
      "Samples are available to serious buyers for most commodities in our catalogue. Sample sizes are typically 250 g to 1 kg depending on the product and destination regulations.",
      "Sample material is offered free of cost; courier and air freight charges are borne by the buyer and can be billed to the buyer's courier account.",
      "Perishable items such as fresh onions, green chillies, bananas and grapes may be represented by photographs, videos and inspection reports instead of physical samples where quarantine rules restrict small consignments.",
      "Sample dispatch is arranged once the sample is confirmed; courier charges are billed to the buyer and can be adjusted against the first commercial order.",
      "For private label enquiries, mock-up packaging can be shared digitally before physical samples are produced.",
    ],
  },
  {
    id: "terms-of-use",
    Icon: Building2,
    title: "Terms of Use",
    body: [
      "Use the website and catalogue to review products and prepare a trade inquiry. Product examples and specifications are reference information. Confirm the applicable grade, packaging and destination requirements with the export desk.",
      "Submitting an inquiry starts a quotation review. Product availability, pricing, payment terms, delivery and documents are confirmed for the proposed order in the commercial offer and order confirmation.",
      `Questions about product information or a quotation can be sent to ${company.email}.`,
    ],
  },
  {
    id: "privacy-policy",
    Icon: Lock,
    title: "Privacy Policy",
    body: [
      "We collect only the information you voluntarily provide through our inquiry form, email or WhatsApp — typically your name, company, country, email address, phone number and requirement details.",
      "This information is used solely to respond to your inquiry, prepare quotations, arrange samples and manage shipments. We do not sell, rent or trade your data.",
      "Inquiry submissions made through the website form are processed by our form delivery provider and forwarded to our official email addresses. Analytics and translation services used on this site may set cookies in your browser.",
      "Data is retained only as long as necessary for our commercial relationship and for statutory export record-keeping obligations under Indian law.",
      `You may request access to, correction of, or deletion of your personal data at any time by writing to ${company.email}. We respond to such requests within a reasonable period.`,
      "By using this website or contacting us, you consent to this policy. Any updates will be published on this page.",
    ],
  },
];

function CompanyPoliciesPage() {
  return (
    <main className="sg-home sg-enterprise">
      <section className="sg-container sg-section">
        <nav className="sg-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <Link to="/more-info">More Info</Link> /{" "}
          <span aria-current="page">Company Policies</span>
        </nav>
        <h1>Company, Quality &amp; Policies</h1>
        <p className="sg-lead">
          About Sheshaan Global, the quality control process, sample policy, terms of use and
          privacy policy.
        </p>
      </section>

      <section className="sg-container sg-section">
        <div className="space-y-10">
          {SECTIONS.map((s) => {
            const Icon = s.Icon;
            return (
              <article key={s.id} id={s.id}>
                <h2>
                  <Icon size={18} aria-hidden="true" /> {s.title}
                </h2>
                {s.body && (
                  <div className="space-y-3">
                    {s.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                )}
                {s.list && (
                  <ol className="about-checklist">
                    {s.list.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ol>
                )}
              </article>
            );
          })}
        </div>

        <div className="sg-split mt-10" aria-label="Policy questions">
          <div>
            <h2>Questions About These Policies?</h2>
            <p>
              Write to <a href={`mailto:${company.email}`}>{company.email}</a> or call{" "}
              <a href={`tel:+${company.phoneRaw}`}>{company.phone}</a> — Mon–Sat, 9:30 AM – 7:00
              PM IST.
            </p>
          </div>
          <div className="sg-actions">
            <Link to="/more-info" className="sg-button sg-button-outline">
              Back to More Info
            </Link>
            <Link to="/contact" className="sg-button">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
