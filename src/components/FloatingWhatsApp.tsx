import { useLocation } from "@tanstack/react-router";
import { trackTradeEvent } from "@/lib/analytics";
import { getCatalogueCategory } from "@/lib/portfolio";
import { buildWhatsAppUrl } from "@/lib/site";
import { company } from "@/lib/company";

function inferContextLabel(pathname: string): { category?: string; message?: string } {
  const clean = pathname.replace(/\/+$/, "");
  if (clean.startsWith("/products/")) {
    const parts = clean.split("/").filter(Boolean);
    const slug = parts[parts.length - 1] ?? "";
    const cat = getCatalogueCategory(slug);
    if (cat) return { category: cat.name };
    const readable = slug
      .replace(/-exporter-india$/i, "")
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
    if (readable) return { category: readable };
  }
  if (clean === "/about") {
    return {
      message:
        "I am reviewing Sheshaan Global's company profile and would like to discuss bulk agricultural commodity sourcing from India.\n\nPlease share your current product catalogue, available grades, MOQ and FOB/CIF quotation terms.",
    };
  }
  return {};
}

export function FloatingWhatsApp() {
  const location = useLocation();
  const ctx = inferContextLabel(location.pathname);
  const href = buildWhatsAppUrl(ctx);

  return (
    <>
      <style>{`
        .sg-floating-wa {
          background: var(--sg-deep);
          border: 1px solid var(--sg-gold);
          box-shadow: none;
          transition: background-color 0.18s ease;
        }
        .sg-floating-wa svg { color: var(--sg-gold-text); }
        .sg-floating-wa:hover { background: var(--sg-green); transform: none; }
      `}</style>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="sg-floating-wa"
        aria-label={`Chat with Sheshaan Global Export Desk on WhatsApp (${company.whatsapp})`}
        onClick={() =>
          trackTradeEvent("whatsapp_click", {
            source: "floating_button",
            path: location.pathname,
          })
        }
      >
      <svg viewBox="0 0 32 32" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path d="M16.002 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.256.592 4.46 1.716 6.404L3.1 28.8l6.564-1.72a12.74 12.74 0 0 0 6.338 1.676h.006c7.056 0 12.8-5.742 12.8-12.8s-5.744-12.756-12.806-12.756Zm7.46 18.086c-.314.884-1.842 1.69-2.548 1.792-.652.096-1.474.136-2.378-.152-.548-.174-1.252-.406-2.154-.796-3.79-1.636-6.266-5.45-6.456-5.704-.19-.254-1.54-2.052-1.54-3.914 0-1.862.976-2.778 1.322-3.156.346-.378.756-.472 1.008-.472.252 0 .504.002.724.014.232.012.544-.088.85.648.314.756 1.072 2.616 1.166 2.806.094.19.158.412.032.666-.126.254-.19.412-.378.632-.19.22-.398.492-.568.662-.19.19-.388.396-.166.776.22.378.982 1.622 2.11 2.626 1.45 1.292 2.672 1.694 3.05 1.884.378.19.6.158.82-.096.222-.254.946-1.104 1.198-1.482.252-.378.504-.316.85-.19.346.126 2.206 1.04 2.584 1.23.378.19.63.284.724.442.094.158.094.914-.22 1.798Z" />
      </svg>
        <span>WhatsApp Export Desk</span>
      </a>
    </>
  );
}
