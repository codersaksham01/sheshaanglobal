import { company } from "./company";

export const SITE_URL = company.website;
export const SITE_NAME = company.name;
export const SITE_UPDATED = "2026-12-10";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-sheshaan-global-1200x630.png`;

export function absoluteUrl(path = "/") {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function seoTitle(title: string) {
  return title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
}

export function buildCanonicalUrl(path = "/") {
  const clean = path === "/" ? "/" : path.replace(/\/+$/, "");
  return `${SITE_URL}${clean}`;
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function buildPageHead({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = `${SITE_NAME} — Indian Agricultural Commodities Exporter`,
  type = "website",
  keywords,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "product" | "article";
  keywords?: string;
  noindex?: boolean;
}) {
  const canonical = buildCanonicalUrl(path);
  const fullImage = absoluteUrl(image);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(keywords ? [{ name: "keywords", content: keywords }] : []),
      {
        name: "robots",
        content: noindex
          ? "noindex, follow"
          : "index, follow, max-image-preview:large, max-snippet:-1",
      },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "en_US" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: canonical },
      { property: "og:image", content: fullImage },
      ...(fullImage === DEFAULT_OG_IMAGE
        ? [
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
          ]
        : []),
      { property: "og:image:alt", content: imageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@sheshaanglobal" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: fullImage },
    ],
    links: [{ rel: "canonical", href: canonical }],
  };
}

export const DEFAULT_KEYWORDS = [
  "Indian agricultural exporter",
  "agri commodity exporter India",
  "onion exporter India",
  "green chillies exporter India",
  "basmati rice exporter India",
  "spices exporter India",
  "pulses exporter India",
  "APEDA exporter",
  "IEC certified exporter",
  "Sheshaan Global",
].join(", ");
