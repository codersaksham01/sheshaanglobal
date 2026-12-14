import { sheshaanImage } from "@/lib/sheshaan-images";
import { ArrowRight, ChevronRight } from "lucide-react";

const regions = [
  {
    name: "Middle East",
    href: "/markets/middle-east",
    commodities: "Rice, onions and spices",
    detail: "Confirm destination labelling and produce documents with the importer.",
  },
  {
    name: "Africa",
    href: "/markets/africa",
    commodities: "Rice, pulses and grains",
    detail: "Confirm the import permit, grade and packaging requirements for the destination.",
  },
  {
    name: "Europe",
    href: "/markets/export-to-uk-europe",
    commodities: "Spices, rice and pulses",
    detail: "Agree product specifications and any required residue tests before procurement.",
  },
  {
    name: "South Asia",
    href: "/export-to/bangladesh",
    commodities: "Grains, pulses and produce",
    detail:
      "Check the applicable import requirements and delivery point before requesting a quote.",
  },
  {
    name: "Southeast Asia",
    href: "/markets/export-to-southeast-asia",
    commodities: "Rice, spices and coconut",
    detail: "Confirm food labelling and any crop-specific documentation with the importer.",
  },
  {
    name: "Americas",
    href: "/exports/spices-exporter-to-usa-new-york",
    commodities: "Spices, rice and pulses",
    detail: "Discuss testing, lot records and product labels for the intended end use.",
  },
];

export function MarketRegions({ compact = false }: { compact?: boolean }) {
  if (compact)
    return (
      <div className="sg-mock-markets">
        <div>
          <p className="sg-mock-label">Global Markets</p>
          <h2>Serving Buyers Across the World</h2>
          <p>
            We supply Indian agricultural commodities for bulk international procurement. Explore
            target markets for buyer guidance.
          </p>
        </div>
        <img
          {...sheshaanImage("graphics/global-markets-map.svg")}

          loading="lazy"
          width="720"
          height="290"
        />
        <div>
          <h3>Target Markets</h3>
          <ul>
            {regions.map(({ name, href }) => (
              <li key={name}>
                <a href={href}>
                  {name}
                  <ChevronRight size={15} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p className="sg-market-note">Regional guides for prospective buyers.</p>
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
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
