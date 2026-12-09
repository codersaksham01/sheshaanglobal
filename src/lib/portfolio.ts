import type { MasterCommoditySpec } from "./master-catalog-data";
import { CATEGORIES } from "../../data/products.ts";

export const portfolio = [
  {
    name: "Rice",
    filters: "rice",
    slug: "rice",
    examples: "Basmati, non-basmati, parboiled and raw rice",
    image: "basmati-rice-1121",
  },
  {
    name: "Pulses & Legumes",
    filters: "pulses",
    slug: "pulses-legumes",
    examples: "Chickpeas, pigeon peas, lentils, mung beans and urad dal",
    image: "kabuli-chickpeas",
  },
  {
    name: "Whole & Ground Spices",
    filters: "spices",
    slug: "whole-ground-spices",
    examples: "Turmeric, cumin, coriander, black pepper, cardamom and chilli",
    image: "spices-collection",
  },
  {
    name: "Fruits & Vegetables",
    filters: "produce",
    slug: "fruits-vegetables",
    examples: "Onions, potatoes, grapes, pomegranates, ginger, garlic and seasonal produce",
    image: "fresh-red-onion-nashik",
  },
  {
    name: "Nuts & Dry Fruits",
    filters: "nuts",
    slug: "dry-fruits-nuts",
    examples: "Cashews, peanuts, almonds, raisins and makhana",
    image: "cashew-kernels",
  },
  {
    name: "Grains & Cereals",
    filters: "grains",
    slug: "grains-cereals",
    examples: "Wheat, maize, millets and other cereals",
    image: "milling-wheat",
  },
  {
    name: "Oilseeds",
    filters: "oilseeds",
    slug: "oilseeds",
    examples: "Sesame, soybean, mustard, flaxseed and groundnuts",
    image: "mustard-seeds",
  },
  {
    name: "Other Agricultural Commodities",
    filters: "other",
    slug: "other-agricultural-commodities",
    examples: "Jaggery, sugar, tea, coffee and other catalogue products",
    image: "jaggery",
  },
] as const;

export type PortfolioFilter = (typeof portfolio)[number]["filters"];
export type CatalogueCategory = {
  slug: string;
  name: string;
  image: string;
  filter?: PortfolioFilter;
};

export function portfolioLink(filters: PortfolioFilter) {
  return `/products/${portfolio.find((item) => item.filters === filters)?.slug ?? filters}`;
}

const legacyImages: Record<string, string> = {
  "fresh-vegetables": "fresh-red-onion-nashik",
  "fresh-fruits": "alphonso-mango",
  "spices-herbs": "spices-collection",
  "grains-pulses": "milling-wheat",
  "dry-fruits-nuts": "cashew-kernels",
};

export function getCatalogueCategory(slug: string): CatalogueCategory | undefined {
  const category = portfolio.find((item) => item.slug === slug);
  if (category)
    return { slug, name: category.name, image: category.image, filter: category.filters };
  const existing = CATEGORIES.find((item) => item.slug === slug);
  if (existing) return { slug, name: existing.name, image: legacyImages[slug] };
}

export function matchPortfolio(item: MasterCommoditySpec, filter: PortfolioFilter) {
  const isRice = /rice/i.test(item.name);
  const isOilseed = item.category === "Oilseeds";
  const isTeaOrCoffee = /tea|coffee/i.test(item.name);
  return {
    rice: isRice,
    pulses: item.group === "pulse",
    spices: item.group === "spice" && !isTeaOrCoffee,
    produce: item.group === "fruit" || item.group === "vegetable",
    nuts: item.group === "nut",
    grains: item.group === "grain" && !isRice && !isOilseed,
    oilseeds: isOilseed,
    other: (item.group === "other" && !isOilseed) || isTeaOrCoffee,
  }[filter];
}
