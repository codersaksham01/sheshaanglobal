import { ArrowRight, ChevronRight, CircleCheck, Download, MessageCircle } from "lucide-react";
import { trackTradeEvent } from "@/lib/analytics";
import {
  COMMERCIAL_SUPPLY_INFO,
  EXPORT_DOCUMENTATION_LIST,
  type CategoryConfig,
} from "@/lib/category-content";
import { company } from "@/lib/company";
import { PRODUCTS_CATALOG } from "@/lib/empirical-products";
import { portfolio, portfolioLink } from "@/lib/portfolio";
import { sheshaanImage } from "@/lib/sheshaan-images";
import { BROCHURE_URL, buildWhatsAppUrl } from "@/lib/site";

export function TechnicalSpecificationMatrix({ config }: { config: CategoryConfig }) {
  return (
    <section className="cat-band">
      <div className="sg-container cat-section">
        <p className="sg-mock-label">Specification Parameters</p>
        <h2>
          Technical <em>Specification Matrix</em>
        </h2>
        <p className="cat-section-lead">
          Parameters below are reviewed and agreed with the buyer before commercial confirmation.
          Final numerical limits depend on the specific product, grade and destination regulations.
        </p>
        <div
          className="about-table-scroll"
          role="region"
          aria-label="Technical specification parameters"
          tabIndex={0}
        >
          <table className="about-table">
            <thead>
              <tr>
                <th scope="col">Parameter</th>
                <th scope="col">Buyer Confirmation &amp; Scope</th>
              </tr>
            </thead>
            <tbody>
              {config.specMatrix.map((row) => (
                <tr key={row.parameter}>
                  <th scope="row">{row.parameter}</th>
                  <td>{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function CategorySourcingSection({
  config,
  productSlugs,
}: {
  config: CategoryConfig;
  productSlugs: Set<string>;
}) {
  const matchingIntel = PRODUCTS_CATALOG.filter(
    (item) =>
      productSlugs.has(item.slug) ||
      (item.legacySlug ? productSlugs.has(item.legacySlug) : false) ||
      item.categoryName.toLowerCase().includes(config.heading.split(" ")[0].toLowerCase()),
  ).slice(0, 8);

  return (
    <section>
      <div className="sg-container cat-section">
        <p className="sg-mock-label">Origin &amp; Seasonality</p>
        <h2>
          Agricultural Sourcing &amp; <em>Crop Availability</em>
        </h2>
        <p className="cat-section-lead">{config.sourcingSummary}</p>

        {matchingIntel.length > 0 && (
          <div
            className="about-table-scroll"
            role="region"
            aria-label="Category sourcing and harvest schedule"
            tabIndex={0}
          >
            <table className="about-table">
              <caption>
                Indicative harvest periods and producing clusters. Subject to seasonal crop
                conditions and commercial confirmation.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Commodity</th>
                  <th scope="col">Producing Region</th>
                  <th scope="col">Harvest Period</th>
                  <th scope="col">Availability Notes</th>
                </tr>
              </thead>
              <tbody>
                {matchingIntel.map((item) => (
                  <tr key={item.sku}>
                    <th scope="row">
                      <a href={`/products/${item.categorySlug}/${item.slug}`}>{item.name}</a>
                    </th>
                    <td>{item.originCluster}</td>
                    <td>{item.harvestCalendar.harvestWindow}</td>
                    <td>
                      Peak: {item.harvestCalendar.peakExportMonths.join(", ")} ·{" "}
                      {item.harvestCalendar.priceVolatilityNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <a href="/trade-intelligence" className="sg-text-link">
          View Full Crop Calendar &amp; Trade Intelligence{" "}
          <ArrowRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export function PackagingSection({ config }: { config: CategoryConfig }) {
  const packingPhoto = sheshaanImage("company/bulk-packaging.webp");

  return (
    <section className="cat-band">
      <div className="sg-container cat-section">
        <p className="sg-mock-label">Packaging &amp; Bulk Supply</p>
        <h2>
          Export Packaging <em>Configured for Transit</em>
        </h2>
        <div className="cat-split">
          <div>
            <p className="cat-section-lead">{config.packagingSummary}</p>
            <p className="cat-note">
              Custom packaging and private labelling are subject to product characteristics,
              commercial feasibility and minimum order requirements.
            </p>
            <div
              className="about-table-scroll"
              role="region"
              aria-label="Category packaging options"
              tabIndex={0}
            >
              <table className="about-table">
                <thead>
                  <tr>
                    <th scope="col">Packaging Type</th>
                    <th scope="col">Indicative Capacity</th>
                    <th scope="col">Applicable Products</th>
                  </tr>
                </thead>
                <tbody>
                  {config.packagingRows.map((row) => (
                    <tr key={row.type}>
                      <th scope="row">{row.type}</th>
                      <td>{row.capacity}</td>
                      <td>{row.applicableProducts}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <a href="/packaging" className="sg-text-link">
              View Packaging &amp; Labelling Guide <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
          <figure className="about-context-photo">
            <img {...packingPhoto} loading="lazy" decoding="async" />
            <figcaption>Illustrative palletized agricultural export packaging</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export function CategoryQualitySection({ config }: { config: CategoryConfig }) {
  const qualityPhoto = sheshaanImage("company/quality-inspection.webp");

  return (
    <section>
      <div className="sg-container cat-section">
        <p className="sg-mock-label">Quality Assurance</p>
        <h2>
          Quality Verification &amp; <em>Inspection</em>
        </h2>
        <div className="cat-split">
          <figure className="about-context-photo">
            <img {...qualityPhoto} loading="lazy" decoding="async" />
            <figcaption>Illustrative third-party laboratory testing and inspection</figcaption>
          </figure>
          <div>
            <p className="cat-section-lead">{config.qualitySummary}</p>
            <ul className="about-checklist">
              {config.qualityPoints.map((point) => (
                <li key={point}>
                  <CircleCheck size={16} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="cat-note">
              Testing scope is agreed per transaction based on destination regulations; third-party
              inspections are coordinated with independent agencies when required.
            </p>
            <div className="cat-links-row">
              <a href="/quality" className="sg-text-link">
                Quality Assurance Approach <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a href="/trade-compliance" className="sg-text-link">
                Trade Compliance &amp; Registrations <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CommercialInformation() {
  return (
    <section className="cat-band">
      <div className="sg-container cat-section">
        <div className="cat-commercial-grid">
          <div>
            <p className="sg-mock-label">Commercial Terms</p>
            <h2>
              Commercial <em>Supply Information</em>
            </h2>
            <p className="cat-section-lead">
              Terms vary by commodity, season and destination and are confirmed in writing prior to
              order execution.
            </p>
            <div
              className="about-table-scroll"
              role="region"
              aria-label="Commercial supply information"
              tabIndex={0}
            >
              <table className="about-table">
                <tbody>
                  {COMMERCIAL_SUPPLY_INFO.map(([label, value]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <p className="sg-mock-label">Export Documentation</p>
            <h2>
              Applicable <em>Trade Documents</em>
            </h2>
            <p className="cat-section-lead">
              Required documents vary by commodity, importing country, shipment mode and commercial
              agreement.
            </p>
            <dl className="cat-doc-list">
              {EXPORT_DOCUMENTATION_LIST.map(([name, purpose]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{purpose}</dd>
                </div>
              ))}
            </dl>
            <a href="/trade-compliance" className="sg-text-link">
              View Trade Compliance Guide <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CategoryFAQ({ config }: { config: CategoryConfig }) {
  if (!config.faqs.length) return null;
  return (
    <section>
      <div className="sg-container cat-section">
        <p className="sg-mock-label">Procurement FAQ</p>
        <h2>
          Frequently Asked <em>Questions</em>
        </h2>
        <div className="about-faq">
          {config.faqs.map(({ q, a }) => (
            <details key={q}>
              <summary>
                <span>{q}</span>
                <ChevronRight size={16} aria-hidden="true" />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const CATEGORY_IMG_MAP = {
  rice: "rice",
  pulses: "pulses-legumes",
  spices: "spices",
  produce: "fruits-vegetables",
  nuts: "nuts-dry-fruits",
  grains: "grains-cereals",
  oilseeds: "oilseeds",
  other: "other-commodities",
} as const;

export function RelatedCategories({ config }: { config: CategoryConfig }) {
  const related = config.relatedFilters
    .map((f) => portfolio.find((item) => item.filters === f))
    .filter((item): item is (typeof portfolio)[number] => Boolean(item));

  if (!related.length) return null;

  return (
    <section className="cat-band">
      <div className="sg-container cat-section">
        <p className="sg-mock-label">Explore More Commodities</p>
        <h2>
          Related Agricultural <em>Categories</em>
        </h2>
        <div className="about-categories">
          {related.map((item) => (
            <a key={item.filters} href={portfolioLink(item.filters)}>
              <img
                {...sheshaanImage(`products/${CATEGORY_IMG_MAP[item.filters]}.webp`)}
                loading="lazy"
                decoding="async"
              />
              <div>
                <h3>{item.name}</h3>
                <p>{item.examples}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CategoryInquiryCTA({
  config,
  onOpenQuote,
}: {
  config: CategoryConfig;
  onOpenQuote: () => void;
}) {
  const waHref = buildWhatsAppUrl({
    category: config.heading,
    message: `I would like to request a bulk export quotation for ${config.heading}.`,
  });

  return (
    <section className="cat-final-cta">
      <div className="sg-container cat-section cat-cta-inner">
        <div>
          <p className="sg-mock-label">Export Desk</p>
          <h2>{config.ctaHeading}</h2>
          <p className="cat-section-lead">{config.ctaDescription}</p>
          <p className="cat-cta-contact">
            Direct Export Desk: <a href={`mailto:${company.email}`}>{company.email}</a> ·{" "}
            <a href={`tel:+${company.phoneRaw}`}>{company.phone}</a> · {company.city},{" "}
            {company.country}
          </p>
        </div>
        <div className="cat-cta-actions">
          <button
            type="button"
            className="sg-button"
            onClick={() => {
              trackTradeEvent("request_quote_click", {
                source: "category_bottom_cta",
                category: config.heading,
              });
              onOpenQuote();
            }}
          >
            Request a Quotation <ArrowRight size={16} aria-hidden="true" />
          </button>
          <a
            href={BROCHURE_URL}
            download
            className="sg-button sg-button-outline"
            onClick={() =>
              trackTradeEvent("catalogue_download", {
                source: "category_bottom_cta",
                category: config.heading,
              })
            }
          >
            <Download size={16} aria-hidden="true" /> Download Product Catalogue
          </a>
          <a href={`mailto:${company.email}`} className="sg-button sg-button-outline">
            Contact Export Team
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="sg-button sg-button-outline"
            onClick={() =>
              trackTradeEvent("whatsapp_click", {
                source: "category_bottom_cta",
                category: config.heading,
              })
            }
          >
            <MessageCircle size={16} aria-hidden="true" /> WhatsApp Business Inquiry
          </a>
        </div>
      </div>
    </section>
  );
}
