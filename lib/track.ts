// Measurement layer (brief §14). Every event goes to GTM's dataLayer, the Meta
// Pixel (when installed) and our own /api/track endpoint for the admin dashboard.
type Ev =
  | "page_view"
  | "view_item"
  | "add_to_cart"
  | "begin_checkout"
  | "whatsapp_click"
  | "lead"
  | "order_request"
  | "purchase"
  | "search";

const metaName: Partial<Record<Ev, string>> = {
  view_item: "ViewContent",
  add_to_cart: "AddToCart",
  begin_checkout: "InitiateCheckout",
  lead: "Lead",
  whatsapp_click: "Contact",
  purchase: "Purchase",
  search: "Search",
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    fbq?: (...a: unknown[]) => void;
  }
}

export function track(event: Ev, data: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...data });
    const m = metaName[event];
    if (m && window.fbq) window.fbq("track", m, data);
    const body = JSON.stringify({
      event,
      path: location.pathname,
      ref: document.referrer || null,
      data,
      sid: sessionId(),
      ts: Date.now(),
    });
    if (navigator.sendBeacon) navigator.sendBeacon("/api/track", body);
    else fetch("/api/track", { method: "POST", body, keepalive: true }).catch(() => {});
  } catch {
    /* never break the storefront for analytics */
  }
}

function sessionId() {
  try {
    let s = sessionStorage.getItem("kgf_sid");
    if (!s) {
      s = Math.random().toString(36).slice(2) + Date.now().toString(36);
      sessionStorage.setItem("kgf_sid", s);
    }
    return s;
  } catch {
    return "anon";
  }
}
