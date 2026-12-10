/**
 * Empirical commodity catalogue — re-exported from `data/products.ts` (single
 * source of truth). This module keeps the historical import path
 * (`@/lib/empirical-products`) working for all existing consumers.
 */
export type {
  CategorySlug,
  ProductCategory,
  EmpiricalSpecifications,
  LogisticsParameters,
  HarvestSeasonality,
  ExportCommodity,
} from "../../data/products.ts";

export {
  CATEGORIES,
  PRODUCTS_CATALOG,
  RAW_COMMODITIES,
  CATEGORY_SLUG_ALIASES,
  getCategoryBySlug,
  getProductsByCategory,
  getProductByCategoryAndSlug,
  getProductBySlugOrLegacy,
} from "../../data/products.ts";
