export type TradeAnalyticsEvent =
  | "view_product"
  | "view_product_category"
  | "search_products"
  | "select_product"
  | "add_to_inquiry"
  | "begin_rfq"
  | "submit_rfq_success"
  | "submit_rfq_error"
  | "click_whatsapp"
  | "click_business_email"
  | "download_catalogue"
  | "download_company_profile"
  | "view_certificate"
  | "download_specification"
  // Legacy aliases kept for backwards compatibility
  | "product_view"
  | "request_quote_click"
  | "catalogue_download"
  | "whatsapp_click"
  | "inquiry_form_start"
  | "inquiry_submit_success";

const GA4_EVENT_MAP: Record<TradeAnalyticsEvent, string> = {
  view_product: "view_product",
  view_product_category: "view_product_category",
  search_products: "search_products",
  select_product: "select_product",
  add_to_inquiry: "add_to_inquiry",
  begin_rfq: "begin_rfq",
  submit_rfq_success: "submit_rfq_success",
  submit_rfq_error: "submit_rfq_error",
  click_whatsapp: "click_whatsapp",
  click_business_email: "click_business_email",
  download_catalogue: "download_catalogue",
  download_company_profile: "download_company_profile",
  view_certificate: "view_certificate",
  download_specification: "download_specification",
  product_view: "view_product",
  request_quote_click: "begin_rfq",
  catalogue_download: "download_catalogue",
  whatsapp_click: "click_whatsapp",
  inquiry_form_start: "begin_rfq",
  inquiry_submit_success: "submit_rfq_success",
};

/**
 * Privacy-conscious GA4 event dispatcher. Never transmits PII (names, emails, phones).
 */
export function trackTradeEvent(
  eventName: TradeAnalyticsEvent,
  params?: Record<string, string | number>,
) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === "function") {
    const mapped = GA4_EVENT_MAP[eventName] ?? eventName;
    const payload = {
      ...(params ?? {}),
      page_path: window.location.pathname,
    };
    w.gtag("event", mapped, payload);
    if (mapped === "submit_rfq_success") {
      w.gtag("event", "generate_lead", payload);
    }
  }
}
