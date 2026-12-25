import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";
import { BROCHURE_URL, EMAIL, PHONE, PHONE_RAW } from "@/lib/site";
import logo from "@/assets/official-logo.png";
import { portfolio, portfolioLink } from "@/lib/portfolio";

export const corporateLinks = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Products", "/products"],
  ["Export Capabilities", "/export-process"],
  ["Certifications", "/quality#certifications"],
  ["Global Markets", "/global-export-markets"],
  ["Resources", "/trade-intelligence"],
  ["Contact", "/contact"],
];

const hiddenInNavbar = new Set(["Export Capabilities", "Certifications", "Global Markets"]);
const navbarLinks = corporateLinks.filter(([label]) => !hiddenInNavbar.has(label));

export function SiteNavbar() {
  const mobile = useRef<HTMLDetailsElement>(null);
  const products = useRef<HTMLDetailsElement>(null);
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobile.current) mobile.current.open = false;
    if (products.current) products.current.open = false;
  }, [location.href]);

  return (
    <header
      className={[
        "sg-header",
        isScrolled ? "sg-glass" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        const open = [products.current, mobile.current].find((item) => item?.open);
        if (open) {
          open.open = false;
          open.querySelector("summary")?.focus();
        }
      }}
    >
      <a className="sg-skip" href="#main-content">
        Skip to content
      </a>
      <div className="sg-utility">
        <div className="sg-container">
          <span>Indian Agricultural Commodities Exporter</span>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={`tel:+${PHONE_RAW}`}>{PHONE}</a>
          <a href={BROCHURE_URL} download>
            Download Catalogue
          </a>
        </div>
      </div>
      <div className="sg-nav-inner">
        <Link to="/" className="sg-brand" aria-label="Sheshaan Global home">
          <img
            src={logo}
            alt="Sheshaan Global — Agricultural Exports Worldwide"
            width="230"
            height="78"
          />
        </Link>
        <nav className="sg-nav" aria-label="Main navigation">
          {navbarLinks.map(([label, href]) =>
            label === "Products" ? (
              <details
                key={href}
                ref={products}
                className="sg-products-menu"
                data-active={location.pathname.startsWith("/products") || undefined}
              >
                <summary>
                  Products <ChevronDown size={13} aria-hidden="true" />
                </summary>
                <div className="sg-mega">
                  {portfolio.map((item) => (
                    <a key={item.filters} href={portfolioLink(item.filters)}>
                      <strong>{item.name}</strong>
                      <span>{item.examples}</span>
                    </a>
                  ))}
                  <div className="sg-mega-feature">
                    <strong>Featured commodities</strong>
                    <a href="/products/grains-pulses/basmati-rice-exporter-india">Indian Basmati rice</a>
                    <a href="/products/fresh-onions-exporter-india">Fresh Nashik onions</a>
                    <a href="/products/pulses-lentils-exporter">Pulses and lentils</a>
                  </div>
                  <a className="sg-text-link" href="/products">
                    View full catalogue
                  </a>
                </div>
              </details>
            ) : (
              <a
                key={href}
                href={href}
                aria-current={location.pathname === href.split("#")[0] ? "page" : undefined}
              >
                {label}
              </a>
            ),
          )}
        </nav>
        <a className="sg-button sg-nav-quote" href="/contact#inquiry">
          Request a Quote <ArrowRight size={15} aria-hidden="true" />
        </a>
        <details className="sg-mobile-nav" ref={mobile}>
          <summary aria-label="Toggle navigation">
            <Menu size={24} />
          </summary>
          <nav aria-label="Mobile navigation">
            {navbarLinks.map(([label, href]) =>
              label === "Products" ? (
                <details key={href} className="sg-mobile-products">
                  <summary>
                    Products <ChevronDown size={16} />
                  </summary>
                  {portfolio.map((item) => (
                    <a key={item.filters} href={portfolioLink(item.filters)}>
                      {item.name}
                    </a>
                  ))}
                  <a href="/products">View full catalogue</a>
                </details>
              ) : (
                <a key={href} href={href}>
                  {label}
                </a>
              ),
            )}
            <a className="sg-button" href="/contact#inquiry">
              Request a Quote <ArrowRight size={15} aria-hidden="true" />
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
