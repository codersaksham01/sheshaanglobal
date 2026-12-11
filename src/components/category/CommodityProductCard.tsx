import { ArrowRight, Check, Plus } from "lucide-react";
import { trackTradeEvent } from "@/lib/analytics";
import type { CategoryProductItem } from "./types";
import type { ViewMode } from "./CatalogueToolbar";

export function CommodityProductCard({
  item,
  categoryName,
  fallbackImage,
  view,
  inInquiry,
  onRequestQuote,
  onToggleInquiry,
}: {
  item: CategoryProductItem;
  categoryName: string;
  fallbackImage: string;
  view: ViewMode;
  inInquiry: boolean;
  onRequestQuote: (item: CategoryProductItem) => void;
  onToggleInquiry: (item: CategoryProductItem) => void;
}) {
  const imageSrc = item.image || fallbackImage;

  return (
    <article className={view === "list" ? "cat-card cat-card-list" : "cat-card"}>
      <a
        href={item.href}
        className="cat-card-media"
        onClick={() =>
          trackTradeEvent("product_view", {
            product: item.name,
            sku: item.sku,
            category: categoryName,
          })
        }
      >
        <img
          src={imageSrc}
          alt={`${item.name} (${item.hsCode || "HS confirmed per product"}) — ${item.origin || "India"} — Sheshaan Global`}
          width="600"
          height="400"
          loading="lazy"
          decoding="async"
        />
      </a>

      <div className="cat-card-body">
        <div className="cat-card-head">
          <h3>
            <a
              href={item.href}
              onClick={() =>
                trackTradeEvent("product_view", {
                  product: item.name,
                  sku: item.sku,
                  category: categoryName,
                })
              }
            >
              {item.name}
            </a>
          </h3>
          {item.tradeName && <p className="cat-card-tradename">{item.tradeName}</p>}
        </div>

        <p className="cat-card-desc">{item.description}</p>

        <dl className="cat-card-specs">
          <div>
            <dt>Origin</dt>
            <dd>{item.origin}</dd>
          </div>
          <div>
            <dt>Grades / Varieties</dt>
            <dd>{item.grades || "Specifications available upon request"}</dd>
          </div>
          <div>
            <dt>Packaging</dt>
            <dd>{item.packaging || "Specifications available upon request"}</dd>
          </div>
          <div>
            <dt>HS Code</dt>
            <dd>{item.hsCode || "Confirmed per product"}</dd>
          </div>
        </dl>

        <div className="cat-card-actions">
          <a
            href={item.href}
            className="cat-card-spec-link"
            onClick={() =>
              trackTradeEvent("product_view", {
                product: item.name,
                sku: item.sku,
                category: categoryName,
              })
            }
          >
            View Specifications <ArrowRight size={14} aria-hidden="true" />
          </a>
          <div className="cat-card-btns">
            <button
              type="button"
              className="sg-button cat-btn-sm"
              onClick={() => {
                trackTradeEvent("request_quote_click", {
                  source: "category_card",
                  product: item.name,
                  sku: item.sku,
                });
                onRequestQuote(item);
              }}
            >
              Request Quote
            </button>
            <button
              type="button"
              className={
                inInquiry
                  ? "sg-button sg-button-outline cat-btn-sm cat-btn-added"
                  : "sg-button sg-button-outline cat-btn-sm"
              }
              aria-pressed={inInquiry}
              onClick={() => onToggleInquiry(item)}
            >
              {inInquiry ? (
                <>
                  <Check size={14} aria-hidden="true" /> Added
                </>
              ) : (
                <>
                  <Plus size={14} aria-hidden="true" /> Add to Inquiry
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
