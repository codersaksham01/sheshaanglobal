import { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { aboutSections, sourcingRegions } from "@/lib/about-content";
import { company } from "@/lib/company";
import { CATEGORIES, PRODUCTS_CATALOG } from "@/lib/empirical-products";
import { CERTIFICATES } from "@/lib/site";

export function AboutSectionNav() {
  const [active, setActive] = useState<string>("overview");
  useEffect(() => {
    function update() {
      const current = [...aboutSections]
        .reverse()
        .find(
          ([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 200,
        );
      setActive(current?.[0] ?? "overview");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <nav className="about-nav" aria-label="About page sections">
      <div className="sg-container">
        <ul>
          {aboutSections.map(([id, name]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? "location" : undefined}>
                {name}
              </a>
            </li>
          ))}
        </ul>
        <label>
          Jump to section{" "}
          <select
            value={active}
            onChange={(e) => {
              setActive(e.target.value);
              window.location.hash = e.target.value;
            }}
          >
            {aboutSections.map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>
    </nav>
  );
}

export function SourcingMap() {
  const [selected, setSelected] = useState(0);
  const [name, , , detail] = sourcingRegions[selected];
  return (
    <div className="about-map-layout">
      <figure>
        <div className="about-map">
          <img
            src="/images/sheshaan/graphics/india-sourcing-map.svg"
            alt="Map of India"
            width="480"
            height="500"
            loading="lazy"
          />
          {sourcingRegions.map(([label, lon, lat], i) => (
            <button
              key={label}
              aria-label={`Map marker for ${label}`}
              aria-pressed={i === selected}
              aria-controls="sourcing-region-detail"
              style={{
                left: `${(((lon - 67) * 15) / 480) * 100}%`,
                top: `${(((38 - lat) * 16) / 500) * 100}%`,
              }}
              type="button"
              onClick={() => setSelected(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <figcaption>
          Natural Earth, India point-of-view boundary. Markers show indicative sourcing regions.
        </figcaption>
      </figure>
      <div>
        <div className="about-region-list" role="group" aria-label="Sourcing regions">
          {sourcingRegions.map(([label], i) => (
            <button
              key={label}
              aria-pressed={i === selected}
              aria-controls="sourcing-region-detail"
              type="button"
              onClick={() => setSelected(i)}
            >
              {i + 1}. {label}
            </button>
          ))}
        </div>
        <div id="sourcing-region-detail" className="about-region-detail" aria-live="polite">
          <span className="about-region-tag">Indicative origin cluster</span>
          <h3>{name}</h3>
          <p>{detail}</p>
          <p className="about-region-note">
            Sheshaan Global coordinates procurement with regional suppliers and processors; we do
            not own farms or processing plants. Specific lot origin is confirmed prior to order.
          </p>
          <a href="/trade-intelligence" className="sg-text-link">
            View Full Trade Intelligence <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const states = [
  "Andhra Pradesh",
  "Chhattisgarh",
  "Gujarat",
  "Haryana",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
];
const priorityCommodities = [
  "fresh-onion-exporter-india",
  "green-chilli-exporter-india",
  "mature-coconut-exporter-india",
  "nashik-table-grapes-exporter-india",
  "fresh-pomegranate-exporter-india",
  "cumin-seeds-jeera-exporter-india",
  "turmeric-finger-powder-exporter-india",
  "green-cardamom-exporter-india",
  "coriander-seeds-dhania-exporter-india",
  "black-pepper-exporter-india",
];
const indexedCommodities = [
  ...priorityCommodities.flatMap((slug) =>
    PRODUCTS_CATALOG.filter((product) => product.slug === slug),
  ),
  ...PRODUCTS_CATALOG.filter((product) => !priorityCommodities.includes(product.slug)),
];
const emptyFilters = { product: "", category: "", state: "", month: "" };

export function CommodityIntelligence() {
  const [filters, setFilters] = useState(emptyFilters);
  const [limit, setLimit] = useState(10);
  const query = filters.product.trim().toLowerCase();
  const rows = indexedCommodities.filter(
    (product) =>
      (!filters.category || product.categorySlug === filters.category) &&
      (!filters.state ||
        product.originCluster.toLowerCase().includes(filters.state.toLowerCase())) &&
      (!filters.month || product.harvestCalendar.peakExportMonths.includes(filters.month)) &&
      (!query ||
        [product.name, product.hsCode, ...product.varieties].some((value) =>
          value.toLowerCase().includes(query),
        )),
  );
  function update(key: keyof typeof emptyFilters, value: string) {
    setFilters((previous) => ({ ...previous, [key]: value }));
    setLimit(10);
  }
  return (
    <div className="about-intel">
      <div className="about-filters">
        <label>
          Commodity or HS code
          <input
            type="search"
            value={filters.product}
            onChange={(e) => update("product", e.target.value)}
          />
        </label>
        <label>
          Category
          <select value={filters.category} onChange={(e) => update("category", e.target.value)}>
            <option value="">All categories</option>
            {CATEGORIES.map(({ slug, name }) => (
              <option key={slug} value={slug}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Sourcing state
          <select value={filters.state} onChange={(e) => update("state", e.target.value)}>
            <option value="">All states</option>
            {states.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label>
          Peak export month
          <select value={filters.month} onChange={(e) => update("month", e.target.value)}>
            <option value="">Any month</option>
            {months.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
      </div>
      <div
        className="about-table-scroll"
        role="region"
        aria-label="Commodity planning table"
        tabIndex={0}
      >
        <table className="about-table">
          <caption>
            Indicative crop calendar and packing references{" "}
            <span className="about-scroll-hint">· Scroll horizontally to see all columns</span>
          </caption>
          <thead>
            <tr>
              {[
                "Commodity",
                "HS code",
                "Origin",
                "Harvest period",
                "Indicative 40ft load",
                "Packing",
              ].map((name) => (
                <th key={name} scope="col">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, limit).map((item) => (
              <tr key={item.sku}>
                <th scope="row">
                  <a href={`/products/${item.categorySlug}/${item.slug}`}>{item.name}</a>
                </th>
                <td>{item.hsCode}</td>
                <td>{item.originCluster}</td>
                <td>{item.harvestCalendar.harvestWindow}</td>
                <td>{item.logistics.container40ft}</td>
                <td>{item.logistics.standardPackaging}</td>
              </tr>
            ))}
            {!rows.length && (
              <tr>
                <td colSpan={6}>No commodities match the filters.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="about-table-actions">
        <span role="status">
          Showing {Math.min(limit, rows.length)} of {rows.length} commodities · 2026 indicative
          reference
        </span>
        {rows.length > limit && (
          <button
            type="button"
            className="sg-button sg-button-outline"
            onClick={() => setLimit(limit + 10)}
          >
            Show More
          </button>
        )}
        <button
          type="button"
          className="sg-button sg-button-outline"
          onClick={() => {
            setFilters(emptyFilters);
            setLimit(10);
          }}
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
}

const authorities: Record<string, { title: string; url: string }> = {
  gst: { title: "GST taxpayer lookup", url: "https://services.gst.gov.in/services/searchtp" },
  iec: { title: "DGFT IEC lookup", url: "https://www.dgft.gov.in/CP/?opt=view-any-iec" },
  cdb: { title: "Coconut Development Board", url: "https://coconutboard.gov.in/" },
};
const documents = CERTIFICATES.filter(({ id }) => Object.hasOwn(authorities, id));

export function CertificateInspector() {
  const [selected, select] = useState(documents[0]?.id);
  const [zoom, setZoom] = useState(100);
  const [loaded, setLoaded] = useState<string>();
  const [failed, setFailed] = useState<string>();
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const record = documents.find(({ id }) => id === selected);
  if (!record)
    return (
      <p>
        Registration previews are unavailable.{" "}
        <a href={`mailto:${company.email}`}>Request a copy</a>.
      </p>
    );
  return (
    <div className="about-inspector">
      <div
        className="about-document-menu"
        role="tablist"
        aria-label="Choose a company registration"
        onKeyDown={(e) => {
          const idx = documents.findIndex(({ id }) => id === selected);
          if (idx === -1) return;
          if (e.key === "ArrowDown" || e.key === "ArrowRight") {
            e.preventDefault();
            const next = documents[(idx + 1) % documents.length];
            select(next.id);
            setZoom(100);
          } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
            e.preventDefault();
            const prev = documents[(idx - 1 + documents.length) % documents.length];
            select(prev.id);
            setZoom(100);
          }
        }}
      >
        {documents.map(({ id, name, issuer }) => (
          <button
            type="button"
            role="tab"
            key={id}
            aria-selected={selected === id}
            aria-pressed={selected === id}
            onClick={() => {
              select(id);
              setZoom(100);
            }}
          >
            <strong>{name}</strong>
            <span>{issuer}</span>
          </button>
        ))}
      </div>
      <div className="about-document-panel">
        {failed === record.id ? (
          <p>Preview unavailable. Open the document below.</p>
        ) : (
          <button
            type="button"
            className="about-document-preview"
            aria-label={`Enlarge ${record.fullName}`}
            onClick={() => {
              setOpen(true);
              dialog.current?.showModal();
            }}
          >
            {loaded !== record.id && <span role="status">Loading scan…</span>}
            <img
              key={record.id}
              ref={(image) => {
                if (image?.complete && image.naturalWidth) setLoaded(record.id);
              }}
              src={record.img}
              alt={`Scan of ${record.fullName}`}
              loading="lazy"
              onLoad={() => setLoaded(record.id)}
              onError={() => setFailed(record.id)}
            />
          </button>
        )}
        <div>
          <h3>{record.fullName}</h3>
          <p>{record.issuer}</p>
          {record.issuedOn && (
            <p>
              Issued <time dateTime={record.issuedOn}>{record.issuedOn}</time>
            </p>
          )}
          <p>
            {record.categories.includes("All")
              ? "Company registration"
              : `Scope: ${record.categories.join(", ")}`}
          </p>
          <div className="about-document-actions">
            <a href={record.file} target="_blank" rel="noreferrer">
              View document
            </a>
            <a href={record.file} download>
              Download scan
            </a>
            <a href={authorities[record.id].url} target="_blank" rel="noreferrer">
              {authorities[record.id].title}
            </a>
            <a
              href={`mailto:${company.email}?subject=${encodeURIComponent(`Certified copy request – ${record.name}`)}`}
            >
              Request certified copy
            </a>
          </div>
        </div>
      </div>
      <dialog
        ref={dialog}
        className="about-document-dialog"
        aria-labelledby="about-document-title"
        onClose={() => {
          setZoom(100);
          setOpen(false);
        }}
      >
        <div className="about-dialog-bar">
          <h3 id="about-document-title">{record.fullName}</h3>
          <button
            className="sg-button sg-button-outline"
            type="button"
            aria-label="Close document preview"
            onClick={() => dialog.current?.close()}
          >
            <X size={18} />
          </button>
        </div>
        {open &&
          (record.file.endsWith(".pdf") ? (
            <object data={record.file} type="application/pdf" aria-label={record.fullName}>
              <a href={record.file}>Open PDF</a>
            </object>
          ) : (
            <>
              <label className="about-zoom">
                Zoom
                <input
                  type="range"
                  min={100}
                  max={250}
                  step={25}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                />
                <output>{zoom}%</output>
              </label>
              <div className="about-document-view" tabIndex={0}>
                <img src={record.img} alt={record.fullName} style={{ width: `${zoom}%` }} />
              </div>
            </>
          ))}
      </dialog>
    </div>
  );
}
