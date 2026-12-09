import { useRef, useState, type FormEvent } from "react";
import { trackTradeEvent } from "@/lib/analytics";
import { quantityUnits, submitInquiry, type InquiryResult } from "@/lib/inquiry";
import { company } from "@/lib/company";
import { WHATSAPP_URL } from "@/lib/site";

export function AboutInquiry() {
  const busy = useRef(false);
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<InquiryResult>();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    busy.current = true;
    setSending(true);
    setFeedback(undefined);
    try {
      const result = await submitInquiry({ data: new FormData(form) });
      setFeedback(result);
      if (result.ok && result.whatsappUrl) {
        trackTradeEvent("submit_rfq_success", { source: "about_inquiry" });
        window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");
        form.reset();
      } else {
        trackTradeEvent("submit_rfq_error", { source: "about_inquiry" });
      }
    } catch {
      setFeedback({
        ok: false,
        message: `The inquiry could not be prepared. Try again or email ${company.email}.`,
      });
    } finally {
      busy.current = false;
      setSending(false);
    }
  }

  return (
    <section id="about-inquiry" className="about-band">
      <div className="sg-container about-section about-split">
        <div>
          <p className="sg-mock-label">Start a Conversation</p>
          <h2>
            Let’s Build a Long-Term <em>Agricultural Trade Partnership</em>
          </h2>
          <p>
            Whether you are sourcing a specific agricultural commodity, evaluating a new supplier or
            planning recurring bulk procurement, connect with our export team to discuss your
            requirements.
          </p>
          <div className="about-inquiry-links">
            <a href="#about-inquiry-form" className="sg-button">
              Request a Quote
            </a>
            <a href={company.profile} download className="sg-button sg-button-outline">
              Download Company Profile
            </a>
            <a href={company.catalogue} download className="sg-button sg-button-outline">
              Download Product Catalogue
            </a>
          </div>
          <div className="about-inquiry-direct">
            <a href={`mailto:${company.email}`}>Contact Export Team ({company.email})</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              WhatsApp Business Inquiry
            </a>
          </div>
        </div>
        <form
          id="about-inquiry-form"
          className="about-request"
          aria-label="Request a quote"
          aria-busy={sending}
          onSubmit={submit}
        >
          <p className="about-form-wide">Required fields are marked with an asterisk.</p>
          <label>
            Company name *
            <input name="company" autoComplete="organization" maxLength={180} required />
          </label>
          <label>
            Contact person *<input name="name" autoComplete="name" maxLength={180} required />
          </label>
          <label>
            Business email *
            <input name="email" type="email" autoComplete="email" maxLength={254} required />
          </label>
          <label>
            Business telephone *
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              minLength={6}
              maxLength={40}
              required
            />
          </label>
          <label>
            Country *<input name="country" autoComplete="country-name" maxLength={180} required />
          </label>
          <label>
            Commodity *<input name="category" maxLength={180} required />
          </label>
          <label>
            Required quantity *
            <input
              name="quantity"
              inputMode="decimal"
              pattern="[0-9]+([.][0-9]+)?"
              maxLength={14}
              required
            />
          </label>
          <label>
            Unit *
            <select name="unit" defaultValue="" required>
              <option value="" disabled>
                Select unit
              </option>
              {quantityUnits.map((unit) => (
                <option key={unit}>{unit}</option>
              ))}
            </select>
          </label>
          <label className="about-form-wide">
            Destination port or delivery point *
            <input name="destination" maxLength={180} required />
          </label>
          <label className="about-form-wide">
            Message
            <textarea name="message" rows={3} maxLength={1500} />
          </label>
          <input
            name="_gotcha"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            hidden
          />
          <div className="about-form-wide about-form-submit">
            <button className="sg-button" type="submit" disabled={sending}>
              {sending ? "Opening WhatsApp…" : "Send Quote via WhatsApp"}
            </button>
            <span className="about-form-privacy">
              Protected under our <a href="/company-policies#privacy-policy">Privacy Policy</a>.
            </span>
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
    </section>
  );
}
