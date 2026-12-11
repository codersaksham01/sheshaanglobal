import { useEffect, useMemo, useState } from "react";
import { getCategoryConfig } from "@/lib/category-content";
import { getProductsByCategory } from "@/lib/empirical-products";
import { MASTER_COMMODITIES } from "@/lib/master-catalog-data";
import { matchPortfolio, type CatalogueCategory } from "@/lib/portfolio";
import { sheshaanImage } from "@/lib/sheshaan-images";
import { getProductBySlug } from "@/lib/site";
import { CategoryHero } from "./category/CategoryHero";
import { CategoryOverview } from "./category/CategoryOverview";
import { CatalogueToolbar, type SortMode, type ViewMode } from "./category/CatalogueToolbar";
import { CommodityProductCard } from "./category/CommodityProductCard";
import { ProductInquiryDrawer } from "./category/ProductInquiryDrawer";
import { MultiProductInquiry } from "./category/MultiProductInquiry";
import {
  CategoryFAQ,
  CategoryInquiryCTA,
  CategoryQualitySection,
  CategorySourcingSection,
  CommercialInformation,
  PackagingSection,
  RelatedCategories,
  TechnicalSpecificationMatrix,
} from "./category/CategorySections";
import type { CategoryProductItem, MultiInquiryItem } from "./category/types";

const STORAGE_KEY = "sg_procurement_list_v1";

function deriveProductForms(text: string): string[] {
  const forms: string[] = [];
  if (/\bwhole\b/i.test(text)) forms.push("Whole");
  if (/\bsplit|dal|dehusked\b/i.test(text)) forms.push("Split");
  if (/\braw|natural\b/i.test(text)) forms.push("Raw");
  if (/\bparboiled|sella|steam|processed|dehydrated|roasted|milled\b/i.test(text))
    forms.push("Processed");
  if (/\bpowder|ground|flour\b/i.test(text)) forms.push("Powder");
  if (/\bkernel|nut\b/i.test(text)) forms.push("Kernels");
  if (/\bfresh\b/i.test(text)) forms.push("Fresh");
  return forms;
}

export function CategoryPage({ category }: { category: CatalogueCategory }) {
  const config = getCategoryConfig(category.slug, category.filter);
  const fallbackImg = sheshaanImage(config.heroImage).src;

  const products: CategoryProductItem[] = useMemo(() => {
    if (category.filter) {
      return MASTER_COMMODITIES.filter((item) => matchPortfolio(item, category.filter!)).map(
        (item) => {
          const siteProduct = getProductBySlug(item.slug);
          const packing =
            siteProduct?.packing && siteProduct.packing.length > 0
              ? siteProduct.packing.slice(0, 2).join("; ")
              : undefined;
          return {
            sku: item.sku,
            slug: item.slug,
            name: item.name,
            tradeName: item.varieties ? item.varieties.split(";")[0]?.trim() : undefined,
            description: item.productForm,
            href: `/products/${item.slug}`,
            image: siteProduct?.img || undefined,
            hsCode: item.hsCode,
            origin: "India",
            grades: item.exportGrades,
            packaging: packing,
            productForm: item.productForm,
            forms: deriveProductForms(`${item.name} ${item.productForm} ${item.exportGrades}`),
            varieties: item.varieties,
          };
        },
      );
    }

    return getProductsByCategory(category.slug).map((item) => ({
      sku: item.sku,
      slug: item.slug,
      name: item.name,
      tradeName: item.varieties.slice(0, 2).join(", "),
      description: item.specs.primaryGrade,
      href: `/products/${item.categorySlug}/${item.slug}`,
      image: item.image,
      hsCode: item.hsCode,
      origin: item.originCluster,
      grades: item.varieties.join(", "),
      packaging: item.logistics.standardPackaging,
      productForm: item.specs.primaryGrade,
      forms: deriveProductForms(`${item.name} ${item.specs.primaryGrade}`),
      varieties: item.varieties.join(", "),
    }));
  }, [category.filter, category.slug]);

  const productSlugs = useMemo(() => new Set(products.map((p) => p.slug)), [products]);

  const availableForms = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of products) {
      for (const f of p.forms) counts.set(f, (counts.get(f) ?? 0) + 1);
    }
    return [...counts.entries()].filter(([, count]) => count > 0).map(([form]) => form);
  }, [products]);

  const [search, setSearch] = useState("");
  const [selectedForm, setSelectedForm] = useState("");
  const [sort, setSort] = useState<SortMode>("default");
  const [view, setView] = useState<ViewMode>("grid");

  const [rfqOpen, setRfqOpen] = useState(false);
  const [rfqProduct, setRfqProduct] = useState<CategoryProductItem | undefined>();
  const [multiOpen, setMultiOpen] = useState(false);
  const [inquiryItems, setInquiryItems] = useState<MultiInquiryItem[]>([]);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setInquiryItems(parsed);
      }
    } catch {
      // Ignore unavailable storage
    }
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(inquiryItems));
    } catch {
      // Ignore unavailable storage
    }
  }, [inquiryItems]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = products.filter((item) => {
      if (selectedForm && !item.forms.includes(selectedForm)) return false;
      if (!q) return true;
      return [item.name, item.varieties, item.hsCode, item.sku, item.productForm, item.grades ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });

    if (sort === "name-asc") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sort === "hs-asc") {
      return [...list].sort((a, b) => a.hsCode.localeCompare(b.hsCode));
    }
    return list;
  }, [products, search, selectedForm, sort]);

  function openQuote(product?: CategoryProductItem) {
    setRfqProduct(product);
    setRfqOpen(true);
  }

  function toggleInquiryItem(item: CategoryProductItem) {
    setInquiryItems((prev) => {
      const exists = prev.some((x) => x.sku === item.sku);
      if (exists) return prev.filter((x) => x.sku !== item.sku);
      return [
        ...prev,
        {
          sku: item.sku,
          name: item.name,
          hsCode: item.hsCode,
          quantity: "24",
          unit: "Metric tonnes (MT)",
          grade: item.grades ? (item.grades.split(";")[0]?.trim() ?? "") : "",
          packaging: item.packaging || "",
        },
      ];
    });
  }

  function updateInquiryItem(sku: string, patch: Partial<MultiInquiryItem>) {
    setInquiryItems((prev) => prev.map((x) => (x.sku === sku ? { ...x, ...patch } : x)));
  }

  function removeInquiryItem(sku: string) {
    setInquiryItems((prev) => prev.filter((x) => x.sku !== sku));
  }

  const hasActiveFilters = Boolean(search.trim() || selectedForm || sort !== "default");

  return (
    <main className="sg-cat">
      <CategoryHero config={config} onOpenQuote={() => openQuote(undefined)} />
      <CategoryOverview config={config} />

      <section className="cat-catalogue-section" id="catalogue">
        <div className="sg-container cat-section">
          <CatalogueToolbar
            heading={config.heading}
            totalCount={products.length}
            filteredCount={filteredProducts.length}
            search={search}
            onSearchChange={setSearch}
            availableForms={availableForms}
            selectedForm={selectedForm}
            onFormChange={setSelectedForm}
            sort={sort}
            onSortChange={setSort}
            view={view}
            onViewChange={setView}
            hasActiveFilters={hasActiveFilters}
            onClearFilters={() => {
              setSearch("");
              setSelectedForm("");
              setSort("default");
            }}
            inquiryCount={inquiryItems.length}
            onOpenInquiryList={() => setMultiOpen(true)}
          />

          {filteredProducts.length === 0 ? (
            <div className="cat-empty-state">
              <p>No commodities in {config.heading} match your current search or form filter.</p>
              <button
                type="button"
                className="sg-button sg-button-outline"
                onClick={() => {
                  setSearch("");
                  setSelectedForm("");
                  setSort("default");
                }}
              >
                Reset Catalogue Filters
              </button>
            </div>
          ) : (
            <div className={view === "list" ? "cat-list" : "cat-grid"}>
              {filteredProducts.map((item) => (
                <CommodityProductCard
                  key={item.sku}
                  item={item}
                  categoryName={config.heading}
                  fallbackImage={fallbackImg}
                  view={view}
                  inInquiry={inquiryItems.some((x) => x.sku === item.sku)}
                  onRequestQuote={(p) => openQuote(p)}
                  onToggleInquiry={toggleInquiryItem}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <TechnicalSpecificationMatrix config={config} />
      <CategorySourcingSection config={config} productSlugs={productSlugs} />
      <PackagingSection config={config} />
      <CategoryQualitySection config={config} />
      <CommercialInformation />
      <CategoryFAQ config={config} />
      <RelatedCategories config={config} />
      <CategoryInquiryCTA config={config} onOpenQuote={() => openQuote(undefined)} />

      <ProductInquiryDrawer
        open={rfqOpen}
        onClose={() => setRfqOpen(false)}
        categoryName={config.heading}
        product={rfqProduct}
      />

      <MultiProductInquiry
        open={multiOpen}
        onClose={() => setMultiOpen(false)}
        categoryName={config.heading}
        items={inquiryItems}
        onUpdateItem={updateInquiryItem}
        onRemoveItem={removeInquiryItem}
        onClearAll={() => setInquiryItems([])}
      />
    </main>
  );
}
