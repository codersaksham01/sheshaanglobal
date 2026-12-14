import { ArrowUpRight } from "lucide-react";
import { CERTIFICATES } from "@/lib/site";

const registrationIds = new Set(["gst", "iec", "cdb"]);

export function CompanyDocuments() {
  return (
    <ul className="sg-documents sg-registration-grid">
      {CERTIFICATES.filter(({ id }) => registrationIds.has(id)).map((document) => (
        <li key={document.id}>
          <a href={document.file} target="_blank" rel="noreferrer">
            <img
              src={document.img}
              loading="lazy"
              width="320"
              height="220"
              alt={`Preview of ${document.fullName}`}
            />
            <div>
              <span className="sg-count">Company registration</span>
              <strong>{document.fullName}</strong>
              <span>{document.issuer}</span>
              {document.issuedOn && <span>Issued {document.issuedOn}</span>}
              <span className="sg-document-link">
                View document <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}
