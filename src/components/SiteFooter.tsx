import { LanguageSwitcher } from "./LanguageSwitcher";
import logo from "@/assets/logo.png";
import { BROCHURE_URL, EMAIL, PHONE, PHONE_RAW, SOCIAL_AND_TRADE_PROFILES } from "@/lib/site";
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
          <p className="mt-3 text-xs text-white/70">
            GST · DGFT IEC · Coconut Development Board (CDB) Registered
          </p>
        </div>
        <div>
          <h2>Quick Links</h2>
          {corporateLinks.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </div>
        <div>
          <h2>Our Products</h2>
          {portfolio.map((item) => (
            <a key={item.filters} href={portfolioLink(item.filters)}>
              {item.name}
            </a>
          ))}
        </div>
        <div>
          <h2>Export Support</h2>
          <a href="/export-process">Sourcing &amp; Procurement</a>
          <a href="/quality">Quality &amp; Inspection</a>
          <a href="/packaging">Packaging &amp; Labelling</a>
          <a href="/trade-compliance">Export Documentation</a>
          <a href="/export-process">Shipment Coordination</a>
        </div>
        <div>
          <h2>Contact Us</h2>
          <p className="sg-footer-location">Pune, Maharashtra, India</p>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={`tel:+${PHONE_RAW}`}>{PHONE}</a>
          <a className="sg-button" href="/contact#inquiry">
            Request a Quote
          </a>
          <a href={BROCHURE_URL} download>
            Download Catalogue
          </a>
          <a href="/quality#certifications">GST, IEC and CDB registrations</a>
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
