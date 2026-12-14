import { company } from "./company";

export const SITE_URL = company.website;
export const SITE_NAME = company.name;
export const SITE_UPDATED = "2026-12-09";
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
  noindex = false,
  publishedTime,
  modifiedTime,
  keywords,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "product" | "article";
  noindex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string[];
}) {
  const canonical = buildCanonicalUrl(path);
  const fullImage = absoluteUrl(image);
  const meta: Record<string, unknown>[] = [
    { title },
    { name: "description", content: description },
    {
      name: "robots",
      content: noindex
        ? "noindex, nofollow, noarchive, nosnippet"
        : "index, follow, max-image-preview:large, max-snippet:-1",
    },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: canonical },
    { property: "og:image", content: fullImage },
    { property: "og:image:alt", content: imageAlt },
    { property: "og:site_name", content: SITE_NAME },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: fullImage },
  ];

  if (publishedTime) {
    meta.push({ property: "article:published_time", content: publishedTime });
  }
  if (modifiedTime) {
    meta.push({ property: "article:modified_time", content: modifiedTime });
  }
  if (keywords && keywords.length > 0) {
    meta.push({ name: "keywords", content: keywords.join(", ") });
  }

  return {
    meta,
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
