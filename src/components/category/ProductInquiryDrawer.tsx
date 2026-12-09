import { useEffect, useRef, useState, type FormEvent } from "react";
import { ChevronDown, X } from "lucide-react";
import { trackTradeEvent } from "@/lib/analytics";
import { company } from "@/lib/company";
import { incoterms, quantityUnits, submitInquiry, type InquiryResult } from "@/lib/inquiry";
import type { CategoryProductItem } from "./types";

export function ProductInquiryDrawer({
  open,
  onClose,
  categoryName,
  product,
}: {
  open: boolean;
  onClose: () => void;
  categoryName: string;
  product?: CategoryProductItem;
}) {
  const busy = useRef(false);
  const started = useRef(false);
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<InquiryResult>();

  useEffect(() => {
    if (!open) return;
    setFeedback(undefined);
    started.current = false;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  const productLabel = product ? `${product.name} (${product.sku})` : categoryName;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    busy.current = true;
    setSending(true);
    setFeedback(undefined);
    try {
      const fd = new FormData(form);
      if (!fd.get("destination"))
        fd.set("destination", String(fd.get("country") || "To be confirmed"));
      const res = await submitInquiry({ data: fd });
      setFeedback(res);
      if (res.ok && res.whatsappUrl) {
        window.open(res.whatsappUrl, "_blank", "noopener,noreferrer");
        trackTradeEvent("inquiry_submit_success", {
          source: "category_product_drawer",
          category: categoryName,
          product: product?.name ?? categoryName,
        });
        form.reset();
      }
    } catch {
      setFeedback({
        ok: false,
        message: `The inquiry could not be sent. Try again or email ${company.email}.`,
      });
    } finally {
      busy.current = false;
      setSending(false);
    }
  }

  return (
    <div
      className="cat-drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cat-rfq-title"
      onClick={onClose}
    >
      <div className="cat-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cat-drawer-head">
          <div>
            <p className="sg-mock-label">Export Quotation Request</p>
            <h2 id="cat-rfq-title">{product ? product.name : `Quote for ${categoryName}`}</h2>
            <p className="cat-drawer-sub">
              Category: {categoryName}
              {product ? ` · Product ID: ${product.sku} · HS ${product.hsCode}` : ""}
            </p>
          </div>
          <button
            type="button"
            className="cat-drawer-close"
            aria-label="Close quotation form"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <form
          className="cat-drawer-form"
          aria-busy={sending}
          onFocus={() => {
            if (!started.current) {
              started.current = true;
              trackTradeEvent("inquiry_form_start", {
                source: "category_product_drawer",
                product: productLabel,
              });
            }
          }}
          onSubmit={onSubmit}
        >
          <input type="hidden" name="category" value={productLabel} />
          <input type="hidden" name="source" value={`category-drawer:${categoryName}`} />
          <input
            name="_gotcha"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            hidden
          />

          <p className="cat-form-note">Required fields are marked with an asterisk (*).</p>

          <div className="cat-form-grid">
            <label>
              Company name *
              <input name="company" required maxLength={180} autoComplete="organization" />
            </label>
            <label>
              Contact person *
              <input name="name" required maxLength={180} autoComplete="name" />
            </label>
            <label>
              Business email *
              <input name="email" type="email" required maxLength={254} autoComplete="email" />
            </label>
            <label>
              Phone or WhatsApp *
              <input
                name="phone"
                type="tel"
                required
                minLength={6}
                maxLength={40}
                autoComplete="tel"
              />
            </label>
            <label>
              Country *
              <input name="country" required maxLength={180} autoComplete="country-name" />
            </label>
            <label>
              Destination port *
              <input
                name="destination"
                required
                maxLength={180}
                placeholder="e.g. Jebel Ali, Rotterdam, Felixstowe"
              />
            </label>
            <label>
              Required quantity *
              <input
                name="quantity"
                required
                inputMode="decimal"
                pattern="[0-9]+([.][0-9]+)?"
                maxLength={14}
                placeholder="e.g. 25"
              />
            </label>
            <label>
              Quantity unit *
              <select name="unit" defaultValue="Metric tonnes (MT)" required>
                {quantityUnits.map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <details className="cat-form-advanced">
            <summary>
              <span>Grade, packaging, Incoterm &amp; specifications (optional)</span>
              <ChevronDown size={16} aria-hidden="true" />
            </summary>
            <div className="cat-form-grid">
              <label>
                Required grade
                <input
                  name="grade"
                  maxLength={500}
                  defaultValue={product?.grades || ""}
                  placeholder="Specify size, count, broken % or moisture"
                />
              </label>
              <label>
                Packaging preference
                <input
                  name="packaging"
                  maxLength={500}
                  defaultValue={product?.packaging || ""}
                  placeholder="e.g. 25 kg PP bags, private label"
                />
              </label>
              <label>
                Preferred Incoterm
                <select name="incoterm" defaultValue="">
                  <option value="">Select if known</option>
                  {incoterms.map((term) => (
                    <option key={term} value={term}>
                      {term}
                    </option>
                  ))}
                </select>
              </label>
              <p className="cat-form-wide cat-form-note">
                Have specification sheets or packaging artwork? Share them directly in WhatsApp once
                the chat opens, or email <a href={`mailto:${company.email}`}>{company.email}</a>.
              </p>
              <label className="cat-form-wide">
                Additional specifications
                <textarea
                  name="message"
                  rows={3}
                  maxLength={1500}
                  placeholder="Share testing requirements, target delivery window or custom notes"
                />
              </label>
            </div>
          </details>

          <div className="cat-drawer-footer">
            <button type="submit" className="sg-button" disabled={sending}>
              {sending ? "Opening WhatsApp…" : "Send Quotation via WhatsApp"}
            </button>
            {feedback && (
              <p role="status" className={feedback.ok ? "about-form-success" : "about-form-error"}>
                {feedback.message}
                {feedback.whatsappUrl && (
                  <>
                    {" "}
                    <a href={feedback.whatsappUrl} target="_blank" rel="noreferrer">
                      Open WhatsApp Chat
                    </a>
                  </>
                )}
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
