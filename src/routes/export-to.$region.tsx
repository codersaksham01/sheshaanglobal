import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowRight,
  MessageCircle,
  Mail,
  Ship,
  ShieldCheck,
  MapPin,
  Download,
  ChevronRight,
  Award,
} from "lucide-react";
import {
  BLUE,
  ORANGE,
  NAVY,
  PHONE,
  EMAIL,
  BROCHURE_URL,
  MAILTO_URL,
  PRODUCTS,
  REGIONS,
  getRegionBySlug,
  buildWhatsAppUrl,
  type Region,
} from "@/lib/site";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/export-to/$region")({
  loader: ({ params }) => {
    const region = getRegionBySlug(params.region);
    if (!region) throw notFound();
    return { region };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Region not found — Sheshaan Global" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const r = loaderData.region;
    const url = `${SITE_URL}/export-to/${params.region}`;
    const title = `Indian Exporter to ${r.name} - Onions, Rice, Spices and More | ${SITE_NAME}`;
    const desc = r.intro;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { name: "keywords", content: r.keywords.join(", ") },
        { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:image", content: DEFAULT_OG_IMAGE },
        { property: "og:image:alt", content: `${SITE_NAME} exports to ${r.name}` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
        { name: "twitter:image", content: DEFAULT_OG_IMAGE },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: `Agricultural exports from India to ${r.name}`,
            provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
            areaServed: { "@type": "Country", name: r.name },
            serviceType: "Agricultural export supply and shipping coordination",
            description: r.hero,
            offers: {
              "@type": "Offer",
              url,
              priceSpecification: {
                "@type": "PriceSpecification",
                priceCurrency: "USD",
                description:
                  "Quotation available on request based on product, quantity, packing, Incoterm and destination port.",
              },
            },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: r.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
              {
                "@type": "ListItem",
                position: 2,
                name: "Export Markets",
                item: SITE_URL + "/#markets",
              },
              { "@type": "ListItem", position: 3, name: r.name, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: RegionPage,
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center bg-slate-50 px-6 text-center">
      <div>
        <div className="font-display text-4xl font-bold text-slate-900">Region not found</div>
        <p className="mt-3 text-slate-600">This export market isn't listed yet.</p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg"
          style={{ background: BLUE }}
        >
          Back to home
        </Link>
      </div>
    </div>
  ),
});

function RegionPage() {
  const { region } = Route.useLoaderData() as { region: Region };
  const topProducts = region.topProducts
    .map((s) => PRODUCTS.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const otherRegions = REGIONS.filter((r) => r.slug !== region.slug);
  const waUrl = buildWhatsAppUrl({
    category: `Exports to ${region.name}`,
    message: `Please share pricing and shipping details for ${region.name}.`,
  });

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-6 pt-8">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Link to="/" className="hover:text-[#173B28]">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span>Export Markets</span>
          <ChevronRight className="h-3 w-3" />
          <span className="font-semibold text-slate-800">{region.name}</span>
        </div>
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-slate-600">
            <span className="text-base leading-none">{region.flag}</span> Export Market
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Indian Exporter to <span style={{ color: BLUE }}>{region.name}</span>
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-slate-600">{region.hero}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white"
              style={{ background: "#0f6b3d" }}
            >
              <MessageCircle className="h-4 w-4" /> Inquire on WhatsApp
            </a>
            <a
              href={BROCHURE_URL}
              download="Sheshaan-Global-Catalogue.pdf"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105"
              style={{ background: ORANGE }}
            >
              <Download className="h-4 w-4" /> Download Catalogue
            </a>
            <a
              href={MAILTO_URL}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm"
            >
              <Mail className="h-4 w-4" /> {EMAIL}
            </a>
          </div>

          {/* Stats strip */}
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {region.ports.map((p) => (
              <div
                key={p}
                className="flex items-center gap-2 rounded border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700"
              >
                <Ship className="h-4 w-4" style={{ color: BLUE }} />
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
            Why buyers in {region.short} choose Sheshaan Global
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {region.advantages.map((a, i) => (
              <div key={a.title} className="rounded-md border border-slate-200 bg-white p-6">
                <div
                  className="grid h-10 w-10 place-items-center rounded-xl"
                  style={{ background: `${BLUE}15`, color: BLUE }}
                >
                  <Award className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">{a.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top products for this region — internal links */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
              Top products exported to {region.short}
            </h2>
            <p className="mt-2 max-w-2xl text-slate-600">
              Priority items shipped to {region.name} — click any product for varieties, packing,
              standards and a downloadable brochure.
            </p>
          </div>
          <Link
            to="/"
            hash="products"
            className="text-sm font-semibold hover:underline"
            style={{ color: BLUE }}
          >
            View all products →
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {topProducts.map((p) => (
            <Link
              key={p.slug}
              to="/products/$slug"
              params={{ slug: p.slug }}
              className="group overflow-hidden rounded-md border border-slate-200 bg-white transition-colors hover:border-[#173B28]"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={p.img}
                  alt={`${p.name} exporter to ${region.name}`}
                  width={520}
                  height={390}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-5">
                <div className="font-display text-lg font-bold text-slate-900">{p.name}</div>
                <div className="mt-1 text-xs text-slate-500">{p.tagline}</div>
                <div
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold"
                  style={{ color: ORANGE }}
                >
                  View {p.name} for {region.short} <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Ports + Incoterms */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <div
                className="grid h-11 w-11 place-items-center rounded-xl"
                style={{ background: `${BLUE}15`, color: BLUE }}
              >
                <MapPin className="h-6 w-6" />
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900">Ports we ship into</h2>
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {region.ports.map((p) => (
                <li
                  key={p}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-700"
                >
                  <Ship className="h-4 w-4" style={{ color: BLUE }} />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <div
                className="grid h-11 w-11 place-items-center rounded-xl"
                style={{ background: `${ORANGE}15`, color: ORANGE }}
              >
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Incoterms & documentation
              </h2>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {region.incoterms.map((i) => (
                <span
                  key={i}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700"
                >
                  {i}
                </span>
              ))}
            </div>
            <div
              className="mt-6 rounded p-4 text-xs text-[#F7F5EE]"
              style={{ background: "#0B3D29" }}
            >
              Docs per shipment: Commercial Invoice • Packing List • Certificate of Origin •
              Phytosanitary Certificate • Fumigation Certificate • Bill of Lading • Health
              Certificate (where applicable).
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-6 py-16">
        <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
          FAQs — Exports to {region.name}
        </h2>
        <div className="mt-8 divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white shadow-sm">
          {region.faqs.map((f) => (
            <details key={f.q} className="group p-6">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-slate-900">
                {f.q}
                <ChevronRight className="mt-1 h-4 w-4 flex-shrink-0 text-slate-400 transition-transform group-open:rotate-90" />
              </summary>
              <p className="mt-3 text-sm text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Other regions internal linking */}
      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-2xl font-bold text-slate-900">Other export markets</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {otherRegions.map((r) => (
              <Link
                key={r.slug}
                to="/export-to/$region"
                params={{ region: r.slug }}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#173B28] hover:text-[#173B28]"
              >
                <span className="text-base leading-none">{r.flag}</span> Export to {r.short}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 text-white" style={{ background: NAVY }}>
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Ready to import from India to {region.short}?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-white/80">
            Get a same-day FOB / CIF quote for your target port. Our export desk speaks English,
            Hindi and Arabic.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white"
              style={{ background: "#0f6b3d" }}
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp {PHONE}
            </a>
            <a
              href={MAILTO_URL}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur"
            >
              <Mail className="h-4 w-4" /> {EMAIL}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
