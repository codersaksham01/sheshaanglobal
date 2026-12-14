import { getProductBySlugOrLegacy } from "./empirical-products.ts";
import { MASTER_COMMODITIES } from "./master-catalog-data.ts";
import { getCatalogueCategory } from "./portfolio.ts";

export const canonicalPathAliases = new Map([
  ["/products/indian-basmati-rice", "/products/grains-pulses/basmati-rice-exporter-india"],
  ["/markets/export-to-uae", "/export-to/uae"],
  ["/markets/uae", "/export-to/uae"],
]);

function productPath(slug: string, allowCategory: boolean) {
  if (allowCategory && getCatalogueCategory(slug)) return `/products/${slug}`;
  const commodity = getProductBySlugOrLegacy(slug);
  if (commodity) return `/products/${commodity.categorySlug}/${commodity.slug}`;
  if (MASTER_COMMODITIES.some((item) => item.slug === slug)) return `/products/${slug}`;
}

export function getSearchRedirect(url: URL) {
  const path = url.pathname.replace(/\/+$/, "") || "/";
  if (path === "/" && url.searchParams.has("cat")) {
    const slug = url.searchParams
      .get("cat")!
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    url.pathname = productPath(slug, true) ?? "/products";
    url.searchParams.delete("cat");
    return true;
  }

  const productAlias = path.match(/^\/products\/([a-z0-9-]+)$/);
  const target =
    canonicalPathAliases.get(path) ?? (productAlias && productPath(productAlias[1], true));
  if (target && target !== url.pathname) {
    url.pathname = target;
    return true;
  }
  return false;
}
