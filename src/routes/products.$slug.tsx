import { CategoryPage } from "@/components/CategoryPage";
import { getCategoryConfig } from "@/lib/category-content";
import { getCatalogueCategory, matchPortfolio } from "@/lib/portfolio";
import { sheshaanImage } from "@/lib/sheshaan-images";
import { createFileRoute, Link, Outlet, notFound, useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  MessageCircle,
  Mail,
  ShieldCheck,
  Package,
  Award,
  ChevronRight,
  FileText,
  Eye,
  Loader2,
  Anchor,
  ClipboardCheck,
  Factory,
  Globe2,
  Layers3,
  Timer,
  Truck,
  Warehouse,
  Copy,
  Check,
} from "lucide-react";
import { toast } from "sonner";
import {
  BLUE,
  ORANGE,
  NAVY,
  WHATSAPP_DISPLAY,
  EMAIL,
  BROCHURE_URL,
  MAILTO_URL,
  ALL_PRODUCTS,
  REGIONS,
  ORGANIZATION_JSONLD,
  getProductBySlug,
  buildWhatsAppUrl,
  type Product,
} from "@/lib/site";
import { getProductBySlugOrLegacy, type ExportCommodity } from "@/lib/empirical-products";
import {
  getMasterCommodityBySlug,
  MASTER_COMMODITIES,
  type MasterCommoditySpec,
} from "@/lib/master-catalog-data";
import { absoluteUrl, SITE_NAME, SITE_URL } from "@/lib/seo";
import { company } from "@/lib/company";

/**
 * Empirical slugs that also have a dedicated static landing page. Those static
 * pages are the canonical versions; the dynamic spec page cross-canonicals to
 * them and keeps itself as a deep internal link target.
 */
export const STATIC_PRODUCT_LANDINGS: Record<string, string> = {
  "fresh-onion-exporter-india": "/products/fresh-onions-exporter-india",
  "green-chilli-exporter-india": "/products/green-chillies-exporter",
  "mature-coconut-exporter-india": "/products/coconut-exporter-india",
  "basmati-rice-exporter-india": "/products/indian-basmati-rice",
  "split-pulses-dal-exporter-india": "/products/pulses-lentils-exporter",
  "cumin-seeds-jeera-exporter-india": "/products/spices-masalas-exporter",
};

/** Compact FAQ fallback for legacy catalogue products without empirical data. */
function legacyFaqs(p: Product): Array<{ q: string; a: string }> {
  const varieties = p.varieties.slice(0, 4).join(", ");
  return [
    {
      q: `What varieties of ${p.name} are available?`,
      a: `${p.name} is offered in ${varieties || "export-grade"}. Exact lot availability and calibration are confirmed against the season at order.`,
    },
    {
      q: `What packing options apply to ${p.name}?`,
      a: p.packing.length
        ? `Packing options include ${p.packing.join(", ")}. Custom and private-label packing for bulk buyers is supported.`
        : "Packing is agreed per order — export-grade PP, jute or carton formats.",
    },
    {
      q: `Which documents ship with ${p.name}?`,
      a: "Commercial invoice, packing list, Certificate of Origin, Phytosanitary Certificate, Fumigation Certificate and Bill of Lading, with SGS / Geo-Chem / Bureau Veritas inspection where the destination requires it.",
    },
    {
      q: `How do I get a ${p.name} quotation?`,
      a: `Send the grade, packing, quantity and destination port to ${company.email} or the WhatsApp line; the export desk responds on working days, within 24 hours.`,
    },
  ];
}

/** Record-based FAQs so each commodity page answers its own specifics instead of
 *  a shared generic template. */
function empiricalFaqs(emp: ExportCommodity): Array<{ q: string; a: string }> {
  const ports = emp.logistics.gatewayPorts.join(", ");
  const faqs: Array<{ q: string; a: string }> = [
    {
      q: `Where is ${emp.name} sourced from?`,
      a: `${emp.name} is procured from the ${emp.originCluster} cluster, graded to ${emp.specs.primaryGrade} with moisture ${emp.specs.moistureTolerance} and ${emp.specs.purityAdmixture}.`,
    },
    {
      q: `How is ${emp.name} packed and what fits one container?`,
      a: `Standard packing is ${emp.logistics.standardPackaging}. A 20ft FCL takes ${emp.logistics.container20ft}; a 40ft HC takes ${emp.logistics.container40ft}.`,
    },
    {
      q: `Which ports ship ${emp.name} from?`,
      a: `Shipments load from ${ports}. Incoterms: FOB, CFR and CIF, with L/C at sight, DP/CAD or 30/70 TT payment terms.`,
    },
    {
      q: `What documents accompany a ${emp.name} export?`,
      a: `Commercial invoice and packing list, Phytosanitary Certificate, Certificate of Origin, Fumigation Certificate, Bill of Lading, and SGS / Geo-Chem / Bureau Veritas inspection certificate where required by the destination.`,
    },
  ];
  if (emp.certifications.length > 0) {
    faqs.push({
      q: `Which registrations back the ${emp.name} export line?`,
      a: `The export desk is ${emp.certifications.slice(0, 4).join("; ")}-registered. Current crop year and lot certificates are shared per order.`,
    });
  }
  faqs.push({
    q: `When is ${emp.name} at peak availability?`,
    a: `Peak export months: ${emp.harvestCalendar.peakExportMonths.join(", ")}. Harvest runs ${emp.harvestCalendar.harvestWindow}; off-peak months (${emp.harvestCalendar.leanMonths.join(", ")}) see thinner supply and higher prices.`,
  });
  faqs.push({
    q: `How do I request a ${emp.name} quotation?`,
    a: `Send the grade, packing, quantity and destination port to ${company.email} or the WhatsApp line ${company.whatsapp}. The export desk responds on working days, within 24 hours.`,
  });
  return faqs;
}
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ContainerLoadingCalculator } from "@/components/ContainerLoadingCalculator";
import { SpecSheetDownloadModal } from "@/components/SpecSheetDownloadModal";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const category = getCatalogueCategory(params.slug);
    if (category) return { category };
    const empirical = getProductBySlugOrLegacy(params.slug);
    const product =
      getProductBySlug(params.slug) ??
      (empirical ? getProductBySlug(empirical.legacySlug ?? "") : undefined);
    const master = !product && !empirical ? getMasterCommodityBySlug(params.slug) : undefined;
    if (!product && !empirical && master?.slug !== params.slug) throw notFound();
    if (master && !product && !empirical) {
      const resolvedImg = sheshaanImage(master.slug).src;
      return {
        product: {
          slug: master.slug,
          name: master.name,
          hsCode: master.hsCode,
          tagline: master.productForm,
          img: resolvedImg,
          gallery: resolvedImg ? [resolvedImg] : [],
          description: master.coreSpecs,
          varieties: master.varieties
            .split(/[,;]/)
            .map((v) => v.trim())
            .filter(Boolean),
          packing: [],
          standards: master.complianceNotes
            ? [master.complianceNotes]
            : [
                "DGFT IEC & GST Registered",
                "Phytosanitary Certificate (NPPO India)",
                "Fumigation Certificate",
              ],
          group: master.category,
        } satisfies Product,
        empirical,
      };
    }
    const resolvedProduct: Product = product ?? {
      slug: empirical!.slug,
      name: empirical!.name,
      hsCode: empirical!.hsCode,
      tagline: empirical!.h1Headline,
      img: empirical!.image,
      gallery: [empirical!.image],
      description: empirical!.executiveSummary,
      varieties: empirical!.varieties,
      packing: [empirical!.logistics.standardPackaging],
      standards: empirical!.certifications,
      group: empirical!.categoryName,
    };
    return { product: resolvedProduct, empirical };
  },
  head: ({ loaderData, match, matches }) => {
    if (matches[matches.length - 1]?.routeId !== match.routeId) return {};
    if (!loaderData) {
      return {
        meta: [
          { title: "Product not found — Sheshaan Global" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    if (loaderData.category) {
      const category = loaderData.category;
      const config = getCategoryConfig(category.slug, category.filter);
      const url = `${SITE_URL}/products/${config.slug}`;
      const heroImg = sheshaanImage(config.heroImage);
      const categoryItems = category.filter
        ? MASTER_COMMODITIES.filter((item) => matchPortfolio(item, category.filter!))
        : [];
      return {
        meta: [
          { title: config.seoTitle },
          { name: "description", content: config.metaDescription },
          { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
          { property: "og:title", content: config.seoTitle },
          { property: "og:description", content: config.metaDescription },
          { property: "og:type", content: "website" },
          { property: "og:url", content: url },
          { property: "og:image", content: `${SITE_URL}${heroImg.src}` },
          { property: "og:image:alt", content: heroImg.alt },
          { name: "twitter:card", content: "summary_large_image" },
        ],
        links: [{ rel: "canonical", href: url }],
        scripts: [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Products",
                  item: `${SITE_URL}/products`,
                },
                { "@type": "ListItem", position: 3, name: config.heading, item: url },
              ],
            }),
          },
          ...(categoryItems.length > 0
            ? [
                {
                  type: "application/ld+json",
                  children: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "ItemList",
                    name: `${config.heading} Export Catalogue`,
                    numberOfItems: categoryItems.length,
                    itemListElement: categoryItems.map((item, i) => ({
                      "@type": "ListItem",
                      position: i + 1,
                      name: `${item.name} (HS ${item.hsCode})`,
                      url: `${SITE_URL}/products/${item.slug}`,
                    })),
                  }),
                },
              ]
            : []),
        ],
      };
    }
    const p = loaderData.product;
    const emp = loaderData.empirical;
    const url = emp
      ? `${SITE_URL}/products/${emp.categorySlug}/${emp.slug}`
      : `${SITE_URL}/products/${p.slug}`;
    const staticLanding = emp ? STATIC_PRODUCT_LANDINGS[emp.slug] : undefined;
    const canonicalHref = staticLanding ? `${SITE_URL}${staticLanding}` : url;
    const previewImage = p.gallery[0] || p.img || "/logo.png";
    const img = absoluteUrl(previewImage);
    const primaryVariety = p.varieties[0]?.split("(")[0]?.trim() || "Export Grade";
    const title =
      emp?.seoTitle ?? `${p.name} Exporter from India | ${primaryVariety} | ${SITE_NAME}`;
    const desc =
      emp?.metaDescription ??
      `${p.name} (${p.group}) exported in bulk from India${p.hsCode ? ` (HS ${p.hsCode})` : ""}. Varieties: ${p.varieties.slice(0, 3).join(", ")}. Discuss grades, packaging, quality verification and request an FOB/CIF quotation.`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        {
          name: "keywords",
          content: `${p.name} exporter India, ${p.name} wholesale, ${p.name} supplier, Sheshaan Global, ${p.varieties.join(", ")}`,
        },
        { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "product" },
        { property: "og:url", content: url },
        { property: "og:image", content: img },
        {
          property: "og:image:alt",
          content: `${p.name} product photo — Sheshaan Global`,
        },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
        { name: "twitter:image", content: img },
      ],
      links: [{ rel: "canonical", href: canonicalHref }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(ORGANIZATION_JSONLD),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "@id": `${url}/#product`,
            name: `Export Grade ${emp?.name ?? p.name}`,
            description: emp?.executiveSummary ?? p.description,
            sku: emp?.sku ?? (p.hsCode ? `HS-${p.hsCode}` : p.slug),
            mpn: emp?.hsCode ?? p.hsCode ?? "",
            image: (p.gallery.length ? p.gallery : [p.img || "/logo.png"]).map((g) =>
              absoluteUrl(g),
            ),
            category: emp ? `${emp.categoryName} > ${emp.name}` : p.name,
            brand: { "@type": "Brand", name: SITE_NAME },
            countryOfOrigin: { "@type": "Country", name: "India" },
            offers: {
              "@type": "Offer",
              priceCurrency: "INR",
              price: 0,
              availability: "https://schema.org/InStock",
              url: url,
              seller: { "@id": `${SITE_URL}/#corporation` },
            },
            additionalProperty: [
              {
                "@type": "PropertyValue",
                name: "HS Code",
                value: emp?.hsCode ?? p.hsCode ?? "",
              },
              {
                "@type": "PropertyValue",
                name: "Variety",
                value: (emp?.varieties ?? p.varieties).join(" / "),
              },
              {
                "@type": "PropertyValue",
                name: "Calibrated Size",
                value: emp?.specs.primaryGrade ?? "Export Grade",
              },
              {
                "@type": "PropertyValue",
                name: "Packaging",
                value:
                  emp?.logistics.standardPackaging ??
                  (p.packing.length
                    ? p.packing.join(", ")
                    : "Export-grade PP, jute, or carton packing per buyer specification"),
              },
              {
                "@type": "PropertyValue",
                name: "Loading Capacity",
                value: emp?.logistics.container40ft ?? "Confirmed per packing & container",
              },
              {
                "@type": "PropertyValue",
                name: "Port of Loading",
                value:
                  emp?.logistics.gatewayPorts.join(", ") ?? "Nhava Sheva (JNPT), Mumbai, India",
              },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
              { "@type": "ListItem", position: 2, name: "Products", item: SITE_URL + "/products" },
              ...(emp
                ? [
                    {
                      "@type": "ListItem",
                      position: 3,
                      name: emp.categoryName,
                      item: `${SITE_URL}/products/${emp.categorySlug}`,
                    },
                    { "@type": "ListItem", position: 4, name: emp.name, item: url },
                  ]
                : [{ "@type": "ListItem", position: 3, name: p.name, item: url }]),
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: (emp ? empiricalFaqs(emp) : legacyFaqs(p)).map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
      ],
    };
  },
  component: CatalogueRoute,

  notFoundComponent: () => (
    <main className="grid min-h-[70vh] place-items-center bg-slate-50 px-6 text-center">
      <div>
        <h1 className="font-display text-4xl font-bold text-slate-900">Product not found</h1>
        <p className="mt-3 text-slate-600">
          The product you are looking for is not listed under this URL.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold text-white"
            style={{ background: BLUE }}
          >
            Browse Product Catalogue
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800"
          >
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
        </div>
      </div>
    </main>
  ),
});

function CatalogueRoute() {
  const data = Route.useLoaderData();
  if (data.category) return <CategoryPage category={data.category} />;
  return <ProductPage key={data.product.slug} product={data.product} empirical={data.empirical} />;
}

function ProductPage({ product, empirical }: { product: Product; empirical?: ExportCommodity }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [active, setActive] = useState(0);
  const masterSpec =
    getMasterCommodityBySlug(product.slug) ??
    (empirical ? getMasterCommodityBySlug(empirical.slug) : undefined);
  const [activeTab, setActiveTab] = useState<"overview" | "packing" | "documents" | "markets">(
    "overview",
  );
  const [previewOpen, setPreviewOpen] = useState(false);
  const [inProcurementList, setInProcurementList] = useState(false);

  const skuKey = empirical?.sku ?? masterSpec?.sku ?? product.slug;
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("sg_procurement_list_v1");
      if (raw) {
        const list = JSON.parse(raw) as Array<{ sku: string }>;
        if (Array.isArray(list)) {
          setInProcurementList(list.some((item) => item.sku === skuKey));
        }
      }
    } catch {
      // ignore storage errors
    }
  }, [skuKey]);

  function toggleProcurementList() {
    try {
      const raw = sessionStorage.getItem("sg_procurement_list_v1");
      const list: Array<{
        sku: string;
        name: string;
        hsCode: string;
        quantity: string;
        unit: string;
        grade: string;
        packaging: string;
      }> = raw ? JSON.parse(raw) : [];
      const exists = list.some((item) => item.sku === skuKey);
      const next = exists
        ? list.filter((item) => item.sku !== skuKey)
        : [
            ...list,
            {
              sku: skuKey,
              name: product.name,
              hsCode: empirical?.hsCode ?? product.hsCode ?? "",
              quantity: "24",
              unit: "Metric tonnes (MT)",
              grade: product.varieties[0] ?? "",
              packaging: product.packing[0] ?? "",
            },
          ];
      sessionStorage.setItem("sg_procurement_list_v1", JSON.stringify(next));
      setInProcurementList(!exists);
      toast.success(
        !exists
          ? `${product.name} added to your Procurement List`
          : `${product.name} removed from your Procurement List`,
      );
    } catch {
      // ignore storage errors
    }
  }
  const otherProducts = ALL_PRODUCTS.filter((item) => item.slug !== product.slug);
  const sameGroup = otherProducts.filter((item) => item.group === product.group);
  const related = (sameGroup.length ? sameGroup : otherProducts).slice(0, 4);

  const waUrl = buildWhatsAppUrl({ category: product.name });
  const brochureUrl = BROCHURE_URL;
  const brochureName = "Sheshaan-Global-Product-Catalogue-2026-2027.pdf";
  const specs = getProductSpecs(product);
  const documents = [
    "Commercial Invoice",
    "Packing List",
    "Certificate of Origin",
    "Phytosanitary Certificate",
    "Fumigation Certificate",
    "Bill of Lading",
    "Health Certificate if required",
  ];
  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "packing", label: "Packing" },
    { id: "documents", label: "Documents" },
    { id: "markets", label: "Markets" },
  ] as const;
  if (pathname.includes("/export-to/")) return <Outlet />;

  return (
    <main className="min-h-screen bg-white font-sans text-slate-900">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-6 pt-8">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Link to="/" className="hover:text-[#173B28]">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/products" className="hover:text-[#173B28]">
            Products
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-semibold text-slate-800">{product.name}</span>
        </div>
      </div>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl gap-12 overflow-x-clip px-6 pb-16 pt-8 lg:grid-cols-2">
        {/* Gallery */}
        <div className="min-w-0">
          <div
            key={active}
            className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-xl"
          >
            {product.gallery[active] ? (
              <img
                src={product.gallery[active]}
                alt={`${product.name} (HS ${empirical?.hsCode ?? product.hsCode}) — ${empirical?.originCluster ?? "India"}`}
                width={900}
                height={900}
                loading={active === 0 ? "eager" : "lazy"}
                fetchPriority={active === 0 ? "high" : "auto"}
                decoding="async"
                className="aspect-square w-full object-cover"
              />
            ) : (
              <ProductGraphic name={product.name} group={product.group} />
            )}
          </div>
          {product.gallery.length > 0 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.gallery.map((g, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`aspect-square overflow-hidden rounded-xl border-2 transition-all ${
                    active === i
                      ? "border-[#806023] shadow-md"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={g}
                    alt={`${product.name} product photo (${i + 1}) — ${empirical?.originCluster ?? "India"}`}
                    width={180}
                    height={180}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="min-w-0">
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#0B3D29] sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2.5 text-lg font-medium text-[#987526]">{product.tagline}</p>
          {(empirical?.hsCode || product.hsCode) && (
            <div className="mt-4 inline-flex items-center gap-2 rounded border border-[#E2E5DF] bg-[#F7F5EE] px-3.5 py-1.5 text-xs font-semibold text-[#28332D]">
              HS Code{" "}
              <span className="font-mono font-bold text-[#0B3D29]">
                {empirical?.hsCode ?? product.hsCode}
              </span>
            </div>
          )}
          <p className="mt-6 text-[#28332D] leading-relaxed">
            {empirical?.executiveSummary ?? product.description}
          </p>

          {/* Wholesale MOQ & Container Loadability Callout */}
          <div className="mt-6 rounded-xl border border-[#E2E5DF] bg-[#F7F5EE] p-4">
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#987526]">
              Wholesale MOQ &amp; Container Loadability
            </div>
            <div className="mt-1.5 text-sm font-bold text-[#0B3D29]">
              Standard Commercial MOQ: 1 x FCL (
              {empirical?.logistics.container40ft ?? `${specs.container} • ~25–29 MT Net Load`})
            </div>
            <div className="mt-1 text-xs text-[#59625C]">
              20ft Load: {empirical?.logistics.container20ft ?? "14–25 MT per 20ft FCL"} • Ports of
              Loading: {empirical?.logistics.gatewayPorts.join(", ") ?? company.gatewayPorts.join(", ")}
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              {
                icon: ClipboardCheck,
                label: "Inspection",
                value: "SGS / Geo-Chem / Bureau Veritas",
              },
              { icon: Timer, label: "Lead time", value: specs.leadTime },
              { icon: Truck, label: "Mode", value: specs.mode },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-[#E2E5DF] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B3D29]/30 hover:shadow-sm"
              >
                <s.icon className="h-5 w-5 text-[#0B3D29]" />
                <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#987526]">
                  {s.label}
                </div>
                <div className="mt-1 text-sm font-semibold text-[#202923]">{s.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/contact"
              search={{ product: product.name }}
              hash="inquiry"
              className="sg-button"
            >
              Request a Quote <ArrowRight size={17} />
            </Link>
            <button
              type="button"
              onClick={toggleProcurementList}
              aria-pressed={inProcurementList}
              className="sg-button sg-button-outline"
            >
              {inProcurementList ? "Added to Procurement List" : "+ Add to Procurement List"}
            </button>
          </div>

          {/* Varieties */}
          <div className="mt-8">
            <div className="text-xs font-bold uppercase tracking-widest text-slate-500">
              Varieties
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.varieties.map((v) => (
                <span
                  key={v}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
                >
                  {v}
                </span>
              ))}
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded bg-[#0B3D29] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#092E20] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3D29]"
            >
              <MessageCircle className="h-4 w-4 text-[#e1c17c]" aria-hidden /> Inquire on WhatsApp{" "}
              ({company.whatsapp})
            </a>
            <SpecSheetDownloadModal
              productName={product.name}
              hsCode={empirical?.hsCode ?? product.hsCode}
              pdfUrl={brochureUrl}
              buttonLabel="Download Technical Export Spec Sheet (PDF)"
            />
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              aria-haspopup="dialog"
              className="inline-flex items-center gap-2 rounded border border-[#0B3D29] bg-white px-5 py-3 text-sm font-semibold text-[#0B3D29] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F7F5EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3D29]"
            >
              <Eye className="h-4 w-4" aria-hidden /> Preview Brochure
            </button>
            <a
              href={MAILTO_URL}
              className="inline-flex items-center gap-2 rounded border border-[#E2E5DF] bg-white px-5 py-3 text-sm font-semibold text-[#28332D] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B3D29]/40 hover:bg-[#F7F5EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3D29]"
            >
              <Mail className="h-4 w-4" aria-hidden /> Email Us
            </a>
          </div>
          <nav
            aria-label="Related procurement resources"
            className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-200 pt-4 text-xs font-semibold text-[#0B3D29]"
          >
            <Link to="/products" className="hover:underline">
              All Product Categories
            </Link>
            <Link to="/quality" className="hover:underline">
              Quality &amp; Inspection
            </Link>
            <Link to="/packaging" className="hover:underline">
              Export Packaging
            </Link>
            <Link to="/trade-compliance" className="hover:underline">
              Trade Compliance
            </Link>
            <Link to="/trade-intelligence" className="hover:underline">
              Crop Calendar &amp; Trade Intelligence
            </Link>
            <Link to="/export-process" className="hover:underline">
              Export Process
            </Link>
            <Link to="/global-export-markets" className="hover:underline">
              Global Export Markets
            </Link>
          </nav>
          <nav
            aria-label="Target export markets"
            className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#59625C]"
          >
            <span className="font-semibold text-[#987526]">Key Importing Markets:</span>
            {REGIONS.slice(0, 6).map((region) => (
              <Link
                key={region.slug}
                to="/export-to/$region"
                params={{ region: region.slug }}
                className="hover:text-[#0B3D29] hover:underline"
              >
                {region.name}
              </Link>
            ))}
          </nav>

          {/* Brochure preview dialog */}
          <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
            <DialogContent className="max-h-[92vh] max-w-4xl overflow-hidden p-0 sm:rounded-2xl">
              <DialogHeader className="border-b border-slate-100 px-5 py-4 text-left">
                <DialogTitle className="flex items-center gap-2 font-display text-lg font-bold text-[#0B3D29]">
                  <FileText className="h-5 w-5 text-[#987526]" aria-hidden />
                  {product.name} — Product Brochure Preview
                </DialogTitle>
                <DialogDescription className="text-xs text-[#59625C]">
                  Browse the {product.name.toLowerCase()} brochure below or download the PDF to keep
                  a copy.
                </DialogDescription>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <a
                    href={brochureUrl}
                    download={brochureName}
                    className="inline-flex items-center gap-1.5 rounded bg-[#0B3D29] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#092E20]"
                  >
                    <Download className="h-4 w-4" aria-hidden /> Download PDF
                  </a>
                  <a
                    href={brochureUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded border border-[#E2E5DF] bg-white px-3.5 py-2 text-xs font-semibold text-[#28332D] hover:border-[#0B3D29] hover:text-[#0B3D29]"
                  >
                    <Eye className="h-4 w-4" aria-hidden /> Open in new tab
                  </a>
                </div>
              </DialogHeader>
              <div className="relative h-[70vh] bg-white">
                <object
                  data={brochureUrl}
                  type="application/pdf"
                  aria-label={`${product.name} Brochure`}
                  className="h-full w-full"
                >
                  <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
                    <p className="text-sm text-slate-600">
                      PDF preview is not supported in this browser window.
                    </p>
                    <a href={brochureUrl} download={brochureName} className="sg-button">
                      <Download className="h-4 w-4" aria-hidden /> Download PDF Brochure
                    </a>
                  </div>
                </object>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </section>

      {/* B2B CRO Trust Block: Lot Verification & Inspection Options */}
      <section className="mx-auto max-w-7xl space-y-8 px-6 pb-12">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[#E2E5DF] bg-[#F7F5EE] p-6 lg:col-span-5">
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#987526]">
              Pre-Shipment Lot &amp; Document Verification
            </div>
            <h2 className="mt-2 font-display text-lg font-bold text-[#0B3D29]">
              Lot Photos, Lab COA &amp; Stuffing Documentation
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#28332D]">
              Lot photographs, third-party laboratory Certificates of Analysis (moisture, purity or
              residue parameters) and container stuffing records can be arranged according to the
              agreed commercial contract.
            </p>
            <a
              href={buildWhatsAppUrl({
                category: `${product.name} (Lot Photos, COA & FCL Quote)`,
                message: `Please share current lot details, available inspection/COA options, and FOB/CIF FCL quotation for ${product.name}${empirical?.hsCode ?? product.hsCode ? ` (HS ${empirical?.hsCode ?? product.hsCode})` : ""}.`,
              })}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded bg-[#0B3D29] px-4 py-2.5 text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#092E20]"
            >
              Request Lot Details &amp; FCL Quote →
            </a>
          </div>

          <div className="rounded-xl border border-[#E2E5DF] bg-white p-6 lg:col-span-7">
            <div className="text-xs font-bold uppercase tracking-widest text-[#987526]">
              Third-Party Inspection &amp; Phytosanitary Coordination
            </div>
            <h2 className="mt-1 font-display text-lg font-bold text-[#0B3D29]">
              Independent Verification &amp; Export Clearance Options
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                {
                  badge: "SGS",
                  title: "SGS Inspected",
                  sub: "Pre-Shipment Weight & Grade Audit",
                },
                {
                  badge: "GEO-CHEM",
                  title: "Geo-Chem Labs",
                  sub: "Pesticide MRL & Purity Assay",
                },
                {
                  badge: "BUREAU VERITAS",
                  title: "Bureau Veritas",
                  sub: "Container Stuffing & Seal Survey",
                },
                {
                  badge: "GOVT. PHYTO",
                  title: "NPPO India",
                  sub: "Official Phytosanitary & Fumigation",
                },
              ].map((seal) => (
                <div
                  key={seal.badge}
                  className="rounded-lg border border-[#E2E5DF] bg-[#F7F5EE]/60 p-3.5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B3D29]/30 hover:bg-white hover:shadow-sm"
                >
                  <div className="inline-block rounded bg-[#0B3D29] px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-[#e1c17c]">
                    {seal.badge}
                  </div>
                  <div className="mt-2 text-xs font-bold text-[#202923]">{seal.title}</div>
                  <div className="mt-0.5 text-[11px] leading-snug text-[#59625C]">{seal.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <ContainerLoadingCalculator
          productName={product.name}
          hsCode={empirical?.hsCode ?? product.hsCode}
          container20ftText={empirical?.logistics.container20ft}
          container40ftText={empirical?.logistics.container40ft}
        />
      </section>

      {/* Premium product intelligence */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                  activeTab === t.id
                    ? "border-transparent text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-[#173B28]"
                }`}
                style={activeTab === t.id ? { background: BLUE } : undefined}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-7">
              <div
                className="text-xs font-bold uppercase tracking-[0.24em]"
                style={{ color: ORANGE }}
              >
                Buyer Specification Sheet
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold text-slate-900">
                {product.name} export readiness
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Use this quick specification view to shortlist products before requesting FOB, CFR
                or CIF pricing.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { icon: Factory, k: "Origin", v: specs.origin },
                  { icon: ClipboardCheck, k: "Inspection", v: specs.inspection },
                  { icon: Warehouse, k: "Shelf life", v: specs.shelfLife },
                  {
                    icon: Anchor,
                    k: "Loading ports",
                    v: empirical?.logistics.gatewayPorts.join(", ") ?? company.gatewayPorts.join(", "),
                  },
                ].map((item) => (
                  <div key={item.k} className="rounded-2xl border border-slate-200 bg-white p-4">
                    <item.icon className="h-5 w-5" style={{ color: BLUE }} />
                    <div className="mt-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {item.k}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-slate-800">{item.v}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              {activeTab === "overview" && (
                <div>
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    Commercial overview
                  </h3>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <InfoList title="Primary varieties" items={product.varieties} />
                    <InfoList title="Export standards" items={product.standards} />
                  </div>
                </div>
              )}
              {activeTab === "packing" && (
                <div>
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    Packing and container planning
                  </h3>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <InfoList title="Packing options" items={product.packing} />
                    <InfoList
                      title="Shipment capability"
                      items={[
                        specs.mode,
                        specs.container,
                        "Private label on request",
                        "Pre-shipment photos shared",
                      ]}
                    />
                  </div>
                </div>
              )}
              {activeTab === "documents" && (
                <div>
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    Documents per shipment
                  </h3>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {documents.map((d) => (
                      <div
                        key={d}
                        className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700"
                      >
                        <FileText className="h-4 w-4" style={{ color: ORANGE }} />
                        {d}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {activeTab === "markets" && (
                <div>
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    Priority export markets
                  </h3>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {REGIONS.slice(0, 8).map((r) => (
                      <Link
                        key={r.slug}
                        to="/products/$slug/export-to/$region"
                        params={{ slug: product.slug, region: r.slug }}
                        className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 hover:border-[#173B28] hover:bg-white"
                      >
                        <span>
                          <span className="mr-2">{r.flag}</span>
                          {product.name} to {r.short}
                        </span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          style={{ color: BLUE }}
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Packing + Standards */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <div
                className="grid h-11 w-11 place-items-center rounded-xl"
                style={{ background: `${BLUE}15`, color: BLUE }}
              >
                <Package className="h-6 w-6" />
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900">Packing Options</h2>
            </div>
            <ul className="mt-6 space-y-3">
              {product.packing.map((p) => (
                <li key={p} className="flex items-start gap-3 text-slate-700">
                  <div
                    className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full"
                    style={{ background: ORANGE }}
                  />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-xs text-slate-600">
              Custom packaging & private label supported for bulk buyers.
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <div
                className="grid h-11 w-11 place-items-center rounded-xl"
                style={{ background: `${ORANGE}15`, color: ORANGE }}
              >
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900">Export Standards</h2>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {product.standards.map((s) => (
                <div
                  key={s}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-700"
                >
                  <Award className="h-4 w-4 flex-shrink-0" style={{ color: BLUE }} />
                  {s}
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl p-4 text-xs text-white" style={{ background: NAVY }}>
              Documentation: Phytosanitary, COO, Health Cert, Fumigation, Invoice & Packing List
              provided per shipment.
            </div>
            <Link
              to="/trade-compliance"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#173B28] hover:text-[#173B28]"
            >
              <ShieldCheck className="h-4 w-4" style={{ color: ORANGE }} />
              View Company Registrations &amp; Compliance
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Master Technical Commodity Specification Block */}
      {masterSpec && <MasterTechnicalSpecSection masterSpec={masterSpec} />}

      {/* Empirical B2B Specification Sheet, Container Matrix, Harvest Calendar & GEO Block */}
      {empirical && <EmpiricalB2BWireframeSection empirical={empirical} />}

      {/* Related */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-3xl font-bold text-slate-900">Related Products</h2>
          <Link
            to="/products"
            className="hidden text-sm font-semibold hover:underline sm:block"
            style={{ color: BLUE }}
          >
            View all →
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((r) => (
            <Link
              key={r.slug}
              to="/products/$slug"
              params={{ slug: r.slug }}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={r.img}
                  alt={`${r.name} export product — Sheshaan Global`}
                  width={360}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="flex items-center justify-between px-4 py-4">
                <div className="font-display text-sm font-semibold text-slate-900">{r.name}</div>
                <div
                  className="grid h-8 w-8 place-items-center rounded-full transition-colors group-hover:bg-[#173B28] group-hover:text-white"
                  style={{ background: `${BLUE}12`, color: BLUE }}
                >
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ — with FAQPage JSON-LD in head() */}
      <FaqAccordion
        heading={`Frequently asked about ${product.name}`}
        faqs={empirical ? empiricalFaqs(empirical) : legacyFaqs(product)}
      />

      {/* Export markets — internal linking */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        <h2 className="font-display text-2xl font-bold text-slate-900">Export {product.name} to</h2>
        <p className="mt-2 text-sm text-slate-600">
          Region-specific pages with ports, incoterms and transit times.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {REGIONS.map((r) => (
            <Link
              key={r.slug}
              to="/export-to/$region"
              params={{ region: r.slug }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#173B28] hover:text-[#173B28]"
            >
              <span className="text-base leading-none">{r.flag}</span> {product.name} to {r.short}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ))}
        </div>
      </section>

      {/* Footer band */}
      <section className="py-14 text-white" style={{ background: NAVY }}>
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Ready to place an order?</h2>
          <p className="mt-3 text-white/70">
            Talk to our export team about {product.name} — pricing, packing and shipment terms.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-lg"
            >
              <MessageCircle className="h-4 w-4" style={{ color: "#25D366" }} /> WhatsApp{" "}
              {WHATSAPP_DISPLAY}
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white"
            >
              <Mail className="h-4 w-4" /> {EMAIL}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function FaqAccordion({
  heading,
  faqs,
}: {
  heading: string;
  faqs: Array<{ q: string; a: string }>;
}) {
  return (
    <section className="mx-auto max-w-4xl px-6 pb-4">
      <h2 className="font-display text-3xl font-bold text-slate-900">{heading}</h2>
      <div className="mt-6 divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white shadow-sm">
        {faqs.map((f, i) => (
          <details key={f.q} className="group p-6">
            <summary
              className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-slate-900"
              aria-controls={`faq-panel-${i}`}
              aria-expanded="false"
              onClick={(e) => {
                const details = e.currentTarget.parentElement as HTMLDetailsElement;
                e.currentTarget.setAttribute("aria-expanded", String(details.open));
              }}
            >
              {f.q}
              <ChevronRight className="mt-1 h-4 w-4 flex-shrink-0 text-slate-400 transition-transform group-open:rotate-90" />
            </summary>
            <div id={`faq-panel-${i}`} className="mt-3 text-sm text-slate-600">
              {f.a}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

function ProductGraphic({ name, group }: { name: string; group?: string }) {
  return (
    <div className="grid aspect-square w-full place-items-center bg-[radial-gradient(circle_at_28%_18%,rgba(255,138,0,0.16),transparent_32%),linear-gradient(135deg,#f8fafc,#e2e8f0)] p-8 text-center">
      <div>
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-white text-[#173B28] shadow-sm">
          <Package className="h-10 w-10" />
        </div>
        <div className="mt-5 text-xs font-bold uppercase tracking-wider text-slate-500">
          {group ?? "Product"}
        </div>
        <div className="mt-2 font-display text-xl font-bold text-slate-700">{name}</div>
      </div>
    </div>
  );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{title}</div>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-slate-600">
            <span
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ background: ORANGE }}
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function getProductSpecs(product: Product) {
  const name = product.name.toLowerCase();
  const isFresh =
    /fresh|onion|chill|vegetable|fruit|banana|grape|mango|lemon|orange|tomato|okra|coconut/.test(
      name,
    );
  const isSpice =
    /spice|masala|cumin|turmeric|chilli|pepper|cardamom|fenugreek|ginger|garlic|curry/.test(name);
  const isGrain = /rice|wheat|maize|pulse|lentil|dal|chickpea|soyabean/.test(name);
  return {
    leadTime: isFresh ? "3-7 days after PI" : "7-14 days after PI",
    mode: isFresh ? "Reefer / ambient sea, air" : "Ambient sea and air",
    container: isFresh ? "20' / 40' reefer or ventilated container" : "20' / 40' dry container",
    origin: isSpice
      ? "Origin belts across Gujarat, Rajasthan, Kerala and Maharashtra"
      : isGrain
        ? "Verified mills and processors across India"
        : "Mapped farms and approved packhouses across India",
    inspection: isSpice
      ? "Sortex, moisture and residue checks"
      : isFresh
        ? "Size, colour, damage and shelf-life checks"
        : "Purity, moisture and foreign-matter checks",
    shelfLife: isFresh
      ? "Product dependent, handled for export transit"
      : "6-12 months when stored correctly",
  };
}

const CALENDAR_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function EmpiricalB2BWireframeSection({ empirical }: { empirical: ExportCommodity }) {
  return (
    <section className="border-b border-slate-200 bg-white py-16">
      <div className="mx-auto max-w-7xl space-y-12 px-6">
        {/* Protocol 3: High Information-Gain Text Block for AI Answer Engines */}
        <div className="rounded-3xl border-l-4 border-[#173B28] bg-slate-50 p-6 sm:p-8">
          <div className="text-xs font-bold uppercase tracking-widest text-[#173B28]">
            Export Dossier • {empirical.certifications.slice(0, 3).join(" • ")}
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
            Executive Export Summary: {empirical.name} (HS {empirical.hsCode})
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
            {empirical.geoExtractBlock}
          </p>
        </div>

        {/* Empirical Technical Specification Data Sheet Table */}
        <div>
          <div className="text-xs font-bold uppercase tracking-widest" style={{ color: ORANGE }}>
            Laboratory &amp; Physical Calibration Parameters
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold text-slate-900">
            Empirical Technical Specification Data Sheet — {empirical.name}
          </h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-900 text-xs font-bold uppercase tracking-wider text-white">
                <tr>
                  <th className="w-1/3 px-6 py-4">Technical Parameter</th>
                  <th className="px-6 py-4">Export Specification Benchmark</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <th className="bg-slate-50/70 px-6 py-3.5 font-semibold text-slate-900">
                    Harmonized System (HS) Code
                  </th>
                  <td className="px-6 py-3.5 font-mono font-bold text-[#173B28]">
                    {empirical.hsCode}
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-6 py-3.5 font-semibold text-slate-900">
                    Origin Cluster
                  </th>
                  <td className="px-6 py-3.5 text-slate-700">{empirical.originCluster}</td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-6 py-3.5 font-semibold text-slate-900">
                    Primary Grade / Calibration
                  </th>
                  <td className="px-6 py-3.5 font-semibold text-slate-900">
                    {empirical.specs.primaryGrade}
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-6 py-3.5 font-semibold text-slate-900">
                    Moisture Tolerance
                  </th>
                  <td className="px-6 py-3.5 text-slate-700">
                    {empirical.specs.moistureTolerance}
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-6 py-3.5 font-semibold text-slate-900">
                    Purity / Admixture
                  </th>
                  <td className="px-6 py-3.5 text-slate-700">{empirical.specs.purityAdmixture}</td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-6 py-3.5 font-semibold text-slate-900">
                    Broken / Defect Tolerance
                  </th>
                  <td className="px-6 py-3.5 text-slate-700">
                    {empirical.specs.brokenOrDefectLimit}
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-6 py-3.5 font-semibold text-slate-900">
                    20ft / 40ft FCL Stuffing Capacity
                  </th>
                  <td className="px-6 py-3.5 font-semibold text-slate-900">
                    {empirical.logistics.container20ft} | {empirical.logistics.container40ft}
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-6 py-3.5 font-semibold text-slate-900">
                    Transit Climate Control
                  </th>
                  <td className="px-6 py-3.5 text-slate-700">
                    {empirical.logistics.transitClimateControl}
                  </td>
                </tr>
                <tr>
                  <th className="bg-slate-50/70 px-6 py-3.5 font-semibold text-slate-900">
                    Gateway Export Ports
                  </th>
                  <td className="px-6 py-3.5 text-slate-700">
                    {empirical.logistics.gatewayPorts.join(" • ")}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 12-Month Harvest Seasonality Calendar */}
        <div>
          <div className="text-xs font-bold uppercase tracking-widest" style={{ color: ORANGE }}>
            Crop Year &amp; Procurement Timing
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
            Harvest &amp; Export Availability Calendar
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Sowing: <strong>{empirical.harvestCalendar.sowingWindow}</strong> | Harvest:{" "}
            <strong>{empirical.harvestCalendar.harvestWindow}</strong>
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-6 lg:grid-cols-12">
            {CALENDAR_MONTHS.map((m) => {
              const isPeak = empirical.harvestCalendar.peakExportMonths.includes(m);
              const isLean = empirical.harvestCalendar.leanMonths.includes(m);
              return (
                <div
                  key={m}
                  className={`rounded-xl border p-3 text-center ${
                    isPeak
                      ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                      : isLean
                        ? "border-amber-300 bg-amber-50 text-amber-900"
                        : "border-slate-200 bg-slate-50 text-slate-700"
                  }`}
                >
                  <div className="text-xs font-bold uppercase">{m}</div>
                  <div className="mt-1 text-[10px] font-semibold">
                    {isPeak ? "Peak Export" : isLean ? "Lean" : "Available"}
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-slate-600">
            {empirical.harvestCalendar.priceVolatilityNote}
          </p>
        </div>
      </div>
    </section>
  );
}

function MasterTechnicalSpecSection({ masterSpec }: { masterSpec: MasterCommoditySpec }) {
  const [copied, setCopied] = useState(false);

  const copySpec = () => {
    const text = [
      `SHESHAAN GLOBAL — COMMODITY SPECIFICATION SHEET`,
      `Commodity: ${masterSpec.name} (SKU: ${masterSpec.sku})`,
      `HS Code: ${masterSpec.hsCode} | Category: ${masterSpec.category}`,
      `Product Form: ${masterSpec.productForm}`,
      `Common Export Grades: ${masterSpec.exportGrades}`,
      `Verified Varieties: ${masterSpec.varieties}`,
      `Core Specifications to Agree: ${masterSpec.coreSpecs}`,
      `Illustrative Contract Targets: ${masterSpec.contractTargets}`,
      `Indicative Export Markets: ${masterSpec.exportRegions}`,
      `Regulatory & Compliance Notes: ${masterSpec.complianceNotes}`,
      `Export Desk: ${company.email} | ${company.phone}`,
    ].join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success(`Copied specifications for ${masterSpec.name}`, {
      description: "Ready to paste into contracts, RFQs, or commercial emails.",
    });
    setTimeout(() => setCopied(false), 3000);
  };

  const waUrl = buildWhatsAppUrl({
    category: `${masterSpec.name} (HS ${masterSpec.hsCode})`,
    message: `Hello Sheshaan Global, I am requesting quotation and technical specs for ${masterSpec.name} (HS ${masterSpec.hsCode}). Specification Targets: ${masterSpec.contractTargets}.`,
  });

  return (
    <section className="border-b border-slate-200 bg-slate-50/70 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#173B28]">
              <span>Official Commercial Specification</span>
              <span>•</span>
              <span>{masterSpec.sku}</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
              Technical Export Specifications &amp; Quality Targets
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Commercial export standard reference for procurement directors, QA inspectors, and
              customs brokers.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={copySpec}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copied ? "Copied" : "Copy Spec"}
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              RFQ via WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-xs">
            <tbody className="divide-y divide-slate-100">
              <tr>
                <th className="w-1/4 bg-slate-50/80 px-6 py-3.5 font-bold text-slate-900">
                  Product Form &amp; Processing
                </th>
                <td className="px-6 py-3.5 text-slate-700 font-medium">{masterSpec.productForm}</td>
              </tr>
              <tr>
                <th className="bg-slate-50/80 px-6 py-3.5 font-bold text-slate-900">
                  Common Export Grades
                </th>
                <td className="px-6 py-3.5 text-slate-700">{masterSpec.exportGrades}</td>
              </tr>
              <tr>
                <th className="bg-slate-50/80 px-6 py-3.5 font-bold text-slate-900">
                  Verified Varieties / Sourcing Lines
                </th>
                <td className="px-6 py-3.5 text-slate-700">{masterSpec.varieties}</td>
              </tr>
              <tr>
                <th className="bg-slate-50/80 px-6 py-3.5 font-bold text-slate-900">
                  Core Specifications to Agree
                </th>
                <td className="px-6 py-3.5 text-slate-700">{masterSpec.coreSpecs}</td>
              </tr>
              <tr>
                <th className="bg-slate-50/80 px-6 py-3.5 font-bold text-slate-900">
                  Illustrative Contract Targets
                </th>
                <td className="px-6 py-3.5 font-semibold text-[#173B28]">
                  {masterSpec.contractTargets}
                </td>
              </tr>
              <tr>
                <th className="bg-slate-50/80 px-6 py-3.5 font-bold text-slate-900">
                  Indicative Global Export Markets
                </th>
                <td className="px-6 py-3.5 text-slate-700">{masterSpec.exportRegions}</td>
              </tr>
              <tr>
                <th className="bg-slate-50/80 px-6 py-3.5 font-bold text-amber-900">
                  Commercial &amp; Regulatory Notes
                </th>
                <td className="px-6 py-3.5 text-amber-900 bg-amber-50/30 font-medium leading-relaxed">
                  {masterSpec.complianceNotes}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
