import { useEffect, useRef, useState, type FormEvent } from "react";
import { Trash2, X } from "lucide-react";
import { trackTradeEvent } from "@/lib/analytics";
import { company } from "@/lib/company";
import { incoterms, quantityUnits, submitInquiry, type InquiryResult } from "@/lib/inquiry";
import type { MultiInquiryItem } from "./types";

export function MultiProductInquiry({
  open,
  onClose,
  categoryName,
  items,
  onUpdateItem,
  onRemoveItem,
  onClearAll,
}: {
  open: boolean;
  onClose: () => void;
  categoryName: string;
  items: MultiInquiryItem[];
  onUpdateItem: (sku: string, patch: Partial<MultiInquiryItem>) => void;
  onRemoveItem: (sku: string) => void;
  onClearAll: () => void;
}) {
  const busy = useRef(false);
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<InquiryResult>();

  useEffect(() => {
    if (!open) return;
    setFeedback(undefined);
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

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || items.length === 0) return;
    const form = event.currentTarget;
    busy.current = true;
    setSending(true);
    setFeedback(undefined);
    try {
      const fd = new FormData(form);
      const summaryLines = items.map(
        (item, idx) =>
          `${idx + 1}. ${item.name} (${item.sku}, HS ${item.hsCode}) — Qty: ${item.quantity || "TBD"} ${item.unit}${item.grade ? ` | Grade: ${item.grade}` : ""}${item.packaging ? ` | Packing: ${item.packaging}` : ""}`,
      );
      fd.set("category", `${categoryName} (${items.length} products)`);
      fd.set("quantity", items[0]?.quantity || "1");
      fd.set("unit", items[0]?.unit || "Metric tonnes (MT)");
      fd.set("items", summaryLines.join("\n"));
      fd.set("source", `multi-product-rfq:${categoryName}`);
      const existingMsg = String(fd.get("message") || "").trim();
      fd.set(
        "message",
        [
          "CONSOLIDATED MULTI-PRODUCT REQUIREMENT:",
          ...summaryLines,
          existingMsg ? `\nAdditional Notes:\n${existingMsg}` : "",
        ]
          .filter(Boolean)
          .join("\n")
          .slice(0, 1500),
      );

      const res = await submitInquiry({ data: fd });
      setFeedback(res);
      if (res.ok && res.whatsappUrl) {
        window.open(res.whatsappUrl, "_blank", "noopener,noreferrer");
        trackTradeEvent("inquiry_submit_success", {
          source: "multi_product_rfq",
          category: categoryName,
          item_count: items.length,
        });
        form.reset();
        onClearAll();
      }
    } catch {
      setFeedback({
        ok: false,
        message: `The consolidated inquiry could not be sent. Try again or email ${company.email}.`,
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
      aria-labelledby="cat-multi-rfq-title"
      onClick={onClose}
    >
      <div className="cat-drawer cat-drawer-wide" onClick={(e) => e.stopPropagation()}>
        <div className="cat-drawer-head">
          <div>
            <p className="sg-mock-label">Procurement Requirement List</p>
            <h2 id="cat-multi-rfq-title">Combined Quotation Request ({items.length})</h2>
            <p className="cat-drawer-sub">
              Review selected commodities, specify per-item quantities, grades and packing, then
              submit one consolidated RFQ.
            </p>
          </div>
          <button
            type="button"
            className="cat-drawer-close"
            aria-label="Close procurement requirement list"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cat-empty-list">
            <p>
              No commodities are currently in your procurement list. Use{" "}
              <strong>Add to Inquiry</strong> on any product card to build a combined RFQ.
            </p>
            {feedback && (
              <p role="status" className={feedback.ok ? "about-form-success" : "about-form-error"}>
                {feedback.message}
              </p>
            )}
          </div>
        ) : (
          <form className="cat-drawer-form" aria-busy={sending} onSubmit={onSubmit}>
            <input
              name="_gotcha"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              hidden
            />

            <div className="cat-multi-items">
              {items.map((item) => (
                <div key={item.sku} className="cat-multi-row">
                  <div className="cat-multi-row-head">
                    <div>
                      <strong>{item.name}</strong>
                      <span>
                        {item.sku} · HS {item.hsCode}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="cat-remove-btn"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => onRemoveItem(item.sku)}
                    >
                      <Trash2 size={15} aria-hidden="true" /> Remove
                    </button>
                  </div>
                  <div className="cat-multi-fields">
                    <label>
                      Quantity *
                      <input
                        type="text"
                        inputMode="decimal"
                        pattern="[0-9]+([.][0-9]+)?"
                        required
                        value={item.quantity}
                        onChange={(e) => onUpdateItem(item.sku, { quantity: e.target.value })}
                        placeholder="e.g. 24"
                      />
                    </label>
                    <label>
                      Unit
                      <select
                        value={item.unit}
                        onChange={(e) => onUpdateItem(item.sku, { unit: e.target.value })}
                      >
                        {quantityUnits.map((unit) => (
                          <option key={unit} value={unit}>
                            {unit}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Grade / Variety
                      <input
                        type="text"
                        value={item.grade}
                        onChange={(e) => onUpdateItem(item.sku, { grade: e.target.value })}
                        placeholder="Optional grade"
                      />
                    </label>
                    <label>
                      Packaging
                      <input
                        type="text"
                        value={item.packaging}
                        onChange={(e) => onUpdateItem(item.sku, { packaging: e.target.value })}
                        placeholder="e.g. 25 kg PP bag"
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>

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
                <input name="destination" required maxLength={180} />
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
              <label className="cat-form-wide">
                Additional notes
                <textarea name="message" rows={2} maxLength={600} />
              </label>
            </div>

            <div className="cat-drawer-footer">
              <button type="submit" className="sg-button" disabled={sending}>
                {sending
                  ? "Opening WhatsApp…"
                  : `Send Combined RFQ via WhatsApp (${items.length} items)`}
              </button>
              <button type="button" className="cat-clear-btn" onClick={onClearAll}>
                Clear list
              </button>
              {feedback && (
                <p
                  role="status"
                  className={feedback.ok ? "about-form-success" : "about-form-error"}
                >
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
        )}
      </div>
    </div>
  );
}
