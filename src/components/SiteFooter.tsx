import { LanguageSwitcher } from "./LanguageSwitcher";
import logo from "@/assets/logo.png";
import { BROCHURE_URL, EMAIL, PHONE, PHONE_RAW, SOCIAL_AND_TRADE_PROFILES } from "@/lib/site";
import { company } from "@/lib/company";
import { portfolio, portfolioLink } from "@/lib/portfolio";
import { corporateLinks } from "./SiteNavbar";

const socialChannels = new Set(["LinkedIn", "Instagram", "Facebook", "X (Twitter)", "YouTube"]);

export function SiteFooter() {
  return (
    <footer className="sg-footer">
      <div className="sg-container sg-footer-grid">
        <div>
          <a className="sg-footer-brand" href="/">
            <img src={logo} alt="" width="74" height="60" />
            <strong>Sheshaan Global</strong>
          </a>
          <p>
            Indian merchant exporter of agricultural commodities for importers, distributors and
            food manufacturers. FOB / CIF via JNPT, Mundra &amp; Chennai.
          </p>
          <div className="sg-footer-social" aria-label="Official social channels">
            {SOCIAL_AND_TRADE_PROFILES.filter(({ name }) => socialChannels.has(name)).map(
              ({ name, url, label }) => (
                <a key={url} href={url} aria-label={label}>
                  {name === "X (Twitter)" ? "X" : name}
                </a>
              ),
            )}
          </div>
        </div>
        <div>
          <h2>Quick Links</h2>
          {corporateLinks
            .filter(([label]) => label !== "Home")
            .map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
        </div>
        <div>
          <h2>Products</h2>
          {portfolio.map((item) => (
            <a key={item.filters} href={portfolioLink(item.filters)}>
              {item.name}
            </a>
          ))}
        </div>
        <div>
          <h2>Contact</h2>
          <p className="sg-footer-location">{company.location}</p>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={`tel:+${PHONE_RAW}`}>{PHONE}</a>
          <a className="sg-button" href="/contact#inquiry">
            Request a Quote
          </a>
          <a href={BROCHURE_URL} download>
            Download Catalogue
          </a>
          <h2 className="sg-footer-reg">Registrations</h2>
          <p className="sg-footer-reg-list">
            <span>GST</span>
            <span>DGFT IEC</span>
            <span>Coconut Development Board (CDB)</span>
          </p>
        </div>
      </div>
      <div className="sg-container sg-footer-bottom">
        <span>© {new Date().getFullYear()} Sheshaan Global</span>
        <a href="/company-policies#privacy-policy">Privacy Policy</a>
        <a href="/company-policies#terms-of-use">Terms of Use</a>
        <a href="/company-policies#sample-policy">Sample Policy</a>
        <a href="/company-policies">Company Policies</a>
        <LanguageSwitcher />
      </div>
    </footer>
  );
}
