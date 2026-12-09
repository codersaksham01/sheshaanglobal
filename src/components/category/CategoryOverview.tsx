import { ClipboardCheck, FileCheck2, Package, Sprout } from "lucide-react";
import type { CategoryConfig } from "@/lib/category-content";

const TRUST_ICONS = [Sprout, Package, ClipboardCheck, FileCheck2] as const;

export function CategoryOverview({ config }: { config: CategoryConfig }) {
  return (
    <>
      <section className="cat-trust-strip" aria-label="Commercial capabilities">
        <div className="sg-container cat-trust-grid">
          {config.trustStrip.map((item, idx) => {
            const Icon = TRUST_ICONS[idx];
            return (
              <div key={item.title} className="cat-trust-item">
                <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="cat-overview-band">
        <div className="sg-container cat-section cat-overview-grid">
          <div>
            <p className="sg-mock-label">Category Overview</p>
            <h2>
              {config.heading} <em>Procurement &amp; Supply</em>
            </h2>
          </div>
          <div className="cat-overview-copy">
            {config.overviewParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
