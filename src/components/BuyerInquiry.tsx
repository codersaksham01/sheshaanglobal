import { useId, useRef, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { trackTradeEvent } from "@/lib/analytics";
import { incoterms, quantityUnits, submitInquiry, type InquiryResult } from "@/lib/inquiry";
import { PRODUCTS, WHATSAPP_URL } from "@/lib/site";

export function BuyerInquiry({
  product = "",
  homepage = false,
}: {
  product?: string;
  homepage?: boolean;
}) {
  const listId = useId();
  const inFlight = useRef(false);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<InquiryResult>();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    inFlight.current = true;
    setSending(true);
    setResult(undefined);
    try {
      const outcome = await submitInquiry({ data: new FormData(form) });
      setResult(outcome);
      if (outcome.ok && outcome.whatsappUrl) {
        trackTradeEvent("submit_rfq_success", {
          source: homepage ? "homepage_inquiry" : "contact_or_product_inquiry",
          product: product || "general",
        });
        window.open(outcome.whatsappUrl, "_blank", "noopener,noreferrer");
        form.reset();
      } else {
        trackTradeEvent("submit_rfq_error", {
          source: homepage ? "homepage_inquiry" : "contact_or_product_inquiry",
        });
      }
    } catch {
      setResult({
        ok: false,
        message: "The inquiry could not be prepared. Try again or message us on WhatsApp.",
      });
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  }

  const gradeField = (
    <label>
      Product grade or specifications
      <input name="grade" maxLength={500} />
    </label>
  );
  const commercialFields = (
    <>
      <label>
        Preferred Incoterm
        <select name="incoterm">
          <option value="">Select if known</option>
          {incoterms.map((term) => (
            <option key={term}>{term}</option>
          ))}
        </select>
      </label>
      <label>
        Preferred payment terms
        <input name="payment" maxLength={500} />
      </label>
      <p className="sg-form-wide text-xs text-slate-600">
        Have product specifications, packaging artwork or an L/C draft? Share it directly once
        WhatsApp opens or email <a href="mailto:info@sheshaanglobal.com">info@sheshaanglobal.com</a>
        .
      </p>
    </>
  );

  return (
    <section className="sg-procurement" id="inquiry">
      <div className="sg-container sg-section sg-split sg-align-start">
        <div>
          {homepage && <p className="sg-mock-label">Get Started</p>}
          <h2 className="sg-inquiry-title">
            {homepage ? "Let’s Discuss Your Import Requirements." : "Request a Quotation"}
          </h2>
          <p className="sg-inquiry-intro">
            {homepage
              ? "Share your commodity specifications, required quantity and destination. Our export team will review your requirements and prepare a suitable commercial offer."
              : "Share the commodity, required quantity and destination. Include any grade or packing requirements that will affect the quotation."}
          </p>
          {homepage && (
            <ul className="sg-mock-quote-points">
              <li>Buyer-specific quotations</li>
              <li>Transparent commercial communication</li>
              <li>Professional export coordination</li>
            </ul>
          )}
          <a className="sg-text-link" href={WHATSAPP_URL}>
            Contact us on WhatsApp <ArrowRight size={17} />
          </a>
        </div>
        <form className="sg-inquiry-form" onSubmit={onSubmit} aria-busy={sending}>
          <p className="sg-form-wide">Required fields are marked with an asterisk.</p>
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            hidden
            aria-hidden="true"
          />
          <fieldset>
            <legend>Company Information</legend>
            <div className="sg-inquiry-fields">
              <label>
                Full name *<input name="name" required maxLength={180} autoComplete="name" />
              </label>
              <label>
                Company name *
                <input name="company" required maxLength={180} autoComplete="organization" />
              </label>
              <label>
                Business email *
                <input name="email" type="email" required maxLength={254} autoComplete="email" />
              </label>
              <label>
                Phone / WhatsApp *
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
            </div>
          </fieldset>
          <fieldset>
            <legend>Product Requirements</legend>
            <div className="sg-inquiry-fields">
              <label>
                Product *
                <input
                  name="category"
                  list={listId}
                  required
                  maxLength={180}
                  defaultValue={product}
                />
              </label>
              <datalist id={listId}>
                {PRODUCTS.map((item) => (
                  <option key={item.slug} value={item.name} />
                ))}
              </datalist>
              <label>
                Required quantity *
                <input
                  name="quantity"
                  required
                  inputMode="decimal"
                  pattern="[0-9]+([.][0-9]+)?"
                  maxLength={14}
                />
              </label>
              <label>
                Quantity unit *
                <select name="unit" defaultValue="" required>
                  <option value="" disabled>
                    Select unit
                  </option>
                  {quantityUnits.map((unit) => (
                    <option key={unit}>{unit}</option>
                  ))}
                </select>
              </label>
              {!homepage && gradeField}
              <label>
                Packaging requirements
                <input name="packaging" maxLength={500} />
              </label>
            </div>
          </fieldset>
          <fieldset>
            <legend>Commercial &amp; Delivery Requirements</legend>
            <div className="sg-inquiry-fields">
              <label>
                Destination port *<input name="destination" maxLength={180} required />
              </label>
              {!homepage && commercialFields}
              <label className="sg-form-wide">
                Additional requirements
                <textarea name="message" rows={4} maxLength={1500} />
              </label>
            </div>
          </fieldset>
          {homepage && (
            <details className="sg-quote-options sg-form-wide">
              <summary>Optional specifications, Incoterms and payment terms</summary>
              <div className="sg-inquiry-fields">
                {gradeField}
                {commercialFields}
              </div>
            </details>
          )}
          <div className="sg-form-wide">
            <button type="submit" className="sg-button" disabled={sending}>
              {sending ? "Opening WhatsApp…" : "Send Inquiry via WhatsApp"} <ArrowRight size={17} />
            </button>
            <div role="status" className={result?.ok ? "sg-inquiry-success" : "sg-inquiry-error"}>
              {result?.message}
              {result?.whatsappUrl && (
                <>
                  {" "}
                  <a
                    href={result.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="sg-text-link"
                  >
                    Open WhatsApp Chat
                  </a>
                </>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
