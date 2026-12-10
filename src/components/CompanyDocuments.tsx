import { CERTIFICATES } from "@/lib/site";

const registrationIds = new Set(["gst", "iec", "cdb"]);

/* Registration documents shown on the home + quality + trade-compliance
   pages. Hairline cards, 4/3 preview boxes, no icon backgrounds. */
export function CompanyDocuments() {
  const docs = CERTIFICATES.filter(({ id }) => registrationIds.has(id));

  return (
    <div className="sg-registration-grid">
      <style>{`
        .sg-registration-grid {
          display: grid; grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px; margin-top: 24px;
        }
        .sg-registration-grid > ul > li { display: block; }
        .sg-registration-grid a {
          display: block; background: var(--sg-card, #FFFDF7);
          border: 1px solid var(--sg-border); border-radius: 2px;
          padding: 10px; text-align: left; color: inherit;
        }
        .sg-registration-grid a:hover { border-color: var(--sg-green); }
        .sg-registration-grid .sg-cert-imgbox {
          aspect-ratio: 4 / 3; overflow: hidden; background: var(--sg-ivory);
          border-radius: 2px; margin-bottom: 12px;
        }
        .sg-registration-grid .sg-cert-imgbox img {
          width: 100%; height: 100%; object-fit: cover; display: block;
        }
        .sg-registration-grid .sg-count {
          font: 600 10px/1.4 Inter, Arial, sans-serif; letter-spacing: 0.12em;
          text-transform: uppercase; color: var(--sg-gold-text);
        }
        .sg-registration-grid strong {
          display: block; font: 700 16px/1.3 var(--sg-serif); color: var(--sg-ink);
          margin: 6px 0 2px;
        }
        .sg-registration-grid .sg-cert-meta {
          display: block; font-size: 13px; color: var(--sg-muted); margin-top: 2px;
        }
        .sg-registration-grid .sg-document-link {
          display: inline-block; margin-top: 10px; font-size: 13px; font-weight: 600;
          color: var(--sg-green); text-decoration: underline;
          text-decoration-color: var(--sg-gold-text); text-underline-offset: 3px;
        }
        .sg-registration-grid .sg-document-link:hover { color: var(--sg-gold-text); }
        @media (max-width: 900px) {
          .sg-registration-grid { grid-template-columns: 1fr; }
        }
      `}</style>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "contents" }}>
        {docs.map((document) => (
          <li key={document.id}>
            <a href={document.file} target="_blank" rel="noreferrer">
              <span className="sg-cert-imgbox">
                <img
                  src={document.img}
                  loading="lazy"
                  decoding="async"
                  alt={`${document.fullName} certificate — Sheshaan Global`}
                />
              </span>
              <span className="sg-count">Company registration</span>
              <strong>{document.fullName}</strong>
              <span className="sg-cert-meta">{document.issuer}</span>
              {document.issuedOn && <span className="sg-cert-meta">Issued {document.issuedOn}</span>}
              <span className="sg-document-link">View document</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
