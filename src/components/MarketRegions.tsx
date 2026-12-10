import { ChevronRight } from "lucide-react";
import { sheshaanImage } from "@/lib/sheshaan-images";

const regions = [
  {
    name: "Middle East",
    href: "/markets/export-to-uae",
    commodities: "Onions, chillies, rice & coconuts",
    detail: "Jebel Ali, Dammam & Jeddah · 3–8 days",
  },
  {
    name: "Europe & UK",
    href: "/markets/export-to-uk-europe",
    commodities: "Spices, rice & pulses",
    detail: "Rotterdam, Felixstowe & Antwerp · 20–28 days",
  },
  {
    name: "Southeast Asia",
    href: "/markets/export-to-southeast-asia",
    commodities: "Rice, spices & coconut",
    detail: "PSA Singapore & Port Klang · 7–12 days",
  },
  {
    name: "South Asia",
    href: "/export-to/bangladesh",
    commodities: "Grains, pulses & produce",
    detail: "Chittagong & Mongla · 5–8 days",
  },
  {
    name: "East & West Africa",
    href: "/markets/africa",
    commodities: "Rice, pulses & grains",
    detail: "Durban, Mombasa & Tema · 16–24 days",
  },
  {
    name: "Americas",
    href: "/export-to/usa",
    commodities: "Spices, rice & nuts",
    detail: "US East & West Coast · 24–38 days",
  },
];

/* `compact` renders the 3-column editorial Global Markets layout (copy + vector map + key markets list). */
export function MarketRegions({ compact = false }: { compact?: boolean }) {
  const mapImg = sheshaanImage("graphics/global-markets-map.svg");

  if (compact)
    return (
      <div className="sg-mock-markets">
        <style>{`
          .sg-mock-markets {
            display: grid;
            grid-template-columns: 1.05fr 1.55fr 1.05fr;
            gap: clamp(24px, 3vw, 48px);
            align-items: center;
          }
          .sg-mock-markets .sg-mock-lead {
            margin: 12px 0 18px;
            font-size: 15px;
            line-height: 1.65;
            color: var(--sg-muted);
          }
          .sg-mock-markets .sg-markets-map-wrap {
            background: var(--sg-ivory);
            border: 1px solid var(--sg-border);
            border-radius: 3px;
            padding: 18px;
          }
          .sg-mock-markets .sg-markets-map-wrap img {
            width: 100%;
            height: auto;
            display: block;
          }
          .sg-mock-markets .sg-markets-map-cap {
            margin-top: 10px;
            font-size: 12px;
            color: var(--sg-muted);
            text-align: center;
          }
          .sg-mock-markets .sg-markets-list-box {
            border: 1px solid var(--sg-border);
            border-radius: 3px;
            background: var(--sg-card, #fffdf7);
            padding: 18px 20px;
          }
          .sg-mock-markets .sg-markets-list-title {
            font: 700 16px/1.3 var(--sg-serif);
            color: var(--sg-ink);
            margin: 0 0 10px;
            padding-bottom: 10px;
            border-bottom: 1px solid var(--sg-border);
          }
          .sg-mock-markets .sg-markets-dir {
            display: flex;
            flex-direction: column;
          }
          .sg-mock-markets .sg-markets-dir a {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 10px 2px;
            border-top: 1px solid var(--sg-border);
            text-decoration: none;
            color: var(--sg-ink);
            transition: color 0.16s ease;
          }
          .sg-mock-markets .sg-markets-dir a:first-child {
            border-top: 0;
          }
          .sg-mock-markets .sg-markets-dir a:hover h3,
          .sg-mock-markets .sg-markets-dir a:hover svg {
            color: var(--sg-gold-text);
          }
          .sg-mock-markets .sg-markets-dir h3 {
            font: 600 14px/1.3 Inter, Arial, sans-serif;
            color: var(--sg-ink);
            margin: 0;
          }
          .sg-mock-markets .sg-markets-dir .detail {
            display: block;
            font-size: 12px;
            color: var(--sg-muted);
            margin-top: 2px;
            font-variant-numeric: tabular-nums;
          }
          .sg-mock-markets .sg-markets-dir svg {
            color: var(--sg-green);
            flex: none;
          }
          @media (max-width: 1100px) {
            .sg-mock-markets {
              grid-template-columns: 1fr 1fr;
            }
            .sg-mock-markets .sg-markets-intro {
              grid-column: 1 / -1;
            }
          }
          @media (max-width: 767px) {
            .sg-mock-markets {
              grid-template-columns: 1fr;
            }
          }
        `}</style>
        <div className="sg-markets-intro">
          <p className="sg-home-eyebrow">Global Markets</p>
          <h2>Serving Buyers Across the World</h2>
          <p className="sg-mock-lead">
            Our agricultural commodities are exported to importers, wholesale distributors and food
            manufacturers across six major trade corridors — FOB or CIF from JNPT, Mundra and
            Chennai.
          </p>
          <a className="sg-text-link" href="/markets">
            Explore All Export Markets
          </a>
        </div>
        <figure className="sg-markets-map-wrap">
          <img
            src={mapImg.src}
            width={mapImg.width}
            height={mapImg.height}
            loading="lazy"
            decoding="async"
            alt="World map marking the international export corridors served from India by Sheshaan Global"
          />
          <figcaption className="sg-markets-map-cap">
            Active sea &amp; air freight lanes from Indian gateway ports
          </figcaption>
        </figure>
        <div className="sg-markets-list-box">
          <h3 className="sg-markets-list-title">Our Key Markets</h3>
          <div className="sg-markets-dir">
            {regions.map(({ name, href, detail }) => (
              <a key={name} href={href} aria-label={`View market guidance for ${name}`}>
                <span>
                  <h3>{name}</h3>
                  <span className="detail">{detail}</span>
                </span>
                <ChevronRight size={15} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    );
  return (
    <div className="sg-market-directory">
      <figure>
        <img
          className="sg-map"
          {...sheshaanImage("graphics/global-markets-map.svg")}
          loading="lazy"
          width="720"
          height="290"
          alt="World map marking the export corridors served from India"
        />
        <figcaption>
          Planning guides for prospective buyers. Regions shown do not indicate completed shipments.
        </figcaption>
      </figure>
      <ul>
        {regions.map(({ name, href, commodities, detail }) => (
          <li key={name}>
            <div>
              <h3>{name}</h3>
              <span>{commodities}</span>
              <p>{detail}</p>
            </div>
            <a href={href} aria-label={`View market guidance for ${name}`}>
              <span aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
