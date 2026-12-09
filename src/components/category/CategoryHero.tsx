import { Link } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";
import type { CategoryConfig } from "@/lib/category-content";
import { trackTradeEvent } from "@/lib/analytics";
import { sheshaanImage } from "@/lib/sheshaan-images";
import { BROCHURE_URL } from "@/lib/site";

export function CategoryHero({
  config,
  onOpenQuote,
}: {
  config: CategoryConfig;
  onOpenQuote: () => void;
}) {
  const heroImg = sheshaanImage(config.heroImage);

  return (
    <section className="cat-hero">
      <div className="sg-container cat-hero-grid">
        <div className="cat-hero-copy">
          <nav className="sg-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <Link to="/products">Products</Link> /{" "}
            <span aria-current="page">{config.heading}</span>
          </nav>
          <p className="sg-mock-label">{config.eyebrow}</p>
          <h1>{config.heading}</h1>
          <p className="cat-hero-subtitle">{config.subtitle}</p>
          <p className="cat-hero-desc">{config.heroDescription}</p>
          <div className="sg-actions">
            <button
              type="button"
              className="sg-button"
              onClick={() => {
                trackTradeEvent("request_quote_click", {
                  source: "category_hero",
                  category: config.heading,
                });
                onOpenQuote();
              }}
            >
              Request a Quotation <ArrowRight size={17} aria-hidden="true" />
            </button>
            <a
              href={BROCHURE_URL}
              download
              className="sg-button sg-button-outline"
              onClick={() =>
                trackTradeEvent("catalogue_download", {
                  source: "category_hero",
                  category: config.heading,
                })
              }
            >
              <Download size={17} aria-hidden="true" /> Download Product Catalogue
            </a>
          </div>
        </div>
        <figure className="cat-hero-media">
          <img {...heroImg} fetchPriority="high" />
        </figure>
      </div>
    </section>
  );
}
