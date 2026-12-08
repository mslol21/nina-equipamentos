export type AnalyticsEventName =
  | "click_whatsapp"
  | "view_item"
  | "view_item_list"
  | "select_item"
  | "search"
  | "add_to_quote"
  | "remove_from_quote"
  | "submit_quote_intent"
  | "click_phone"
  | "click_directions"
  | "view_custom_project";

export interface AnalyticsEventParams {
  product_id?: string;
  product_name?: string;
  category?: string;
  segment?: string;
  page_path?: string;
  cta_location?: string;
  quote_type?: string;
  search_term?: string;
  item_count?: number;
}

export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
}

const UTM_STORAGE_KEY = "nina_utm_attribution_v1";
const CONSENT_STORAGE_KEY = "nina_analytics_consent_v1";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY) === "granted";
  } catch {
    return false;
  }
}

export function setAnalyticsConsent(status: "granted" | "denied"): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, status);
    window.dispatchEvent(new CustomEvent("nina:consent-changed", { detail: status }));
  } catch {
    // Storage unavailable (private mode or restricted browser)
  }
}

export function getAnalyticsConsentState(): "granted" | "denied" | "unset" {
  if (typeof window === "undefined") return "unset";
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === "granted" || val === "denied") return val;
    return "unset";
  } catch {
    return "unset";
  }
}

export function captureUtmParams(): UtmParams {
  if (typeof window === "undefined") return {};
  try {
    const params = new URLSearchParams(window.location.search);
    const utmKeys: (keyof UtmParams)[] = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
    ];
    const captured: UtmParams = {};
    let found = false;

    for (const key of utmKeys) {
      const val = params.get(key)?.trim().slice(0, 120);
      if (val) {
        captured[key] = val;
        found = true;
      }
    }

    if (found && hasAnalyticsConsent()) {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(captured));
      return captured;
    }

    const stored = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as UtmParams) : {};
  } catch {
    return {};
  }
}

/**
 * Dispara eventos padronizados para a camada de mensuração.
 * - Não envia PII (nome, telefone, mensagem de cliente).
 * - Evita duplicidade: se GTM estiver configurado, envia exclusivamente para dataLayer.
 *   Caso contrário, dispara diretamente para gtag (GA4/Google Ads) e fbq (Meta Pixel), se ativos.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params: AnalyticsEventParams = {}
): void {
  if (typeof window === "undefined") return;
  if (!hasAnalyticsConsent()) return;

  const utms = captureUtmParams();
  const payload: Record<string, unknown> = {
    page_path: params.page_path ?? window.location.pathname,
    ...utms,
  };

  if (params.product_id) payload.product_id = params.product_id;
  if (params.product_name) payload.product_name = params.product_name;
  if (params.category) payload.category = params.category;
  if (params.segment) payload.segment = params.segment;
  if (params.cta_location) payload.cta_location = params.cta_location;
  if (params.quote_type) payload.quote_type = params.quote_type;
  if (params.search_term) payload.search_term = params.search_term.slice(0, 80);
  if (typeof params.item_count === "number") payload.item_count = params.item_count;

  const hasGtm = Boolean(process.env.NEXT_PUBLIC_GTM_ID);

  if (hasGtm) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: eventName,
      ...payload,
    });
    return;
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);
  }

  if (typeof window.fbq === "function") {
    const metaEventMap: Partial<Record<AnalyticsEventName, string>> = {
      click_whatsapp: "Contact",
      submit_quote_intent: "Lead",
      view_item: "ViewContent",
      search: "Search",
    };
    const standardEvent = metaEventMap[eventName];
    if (standardEvent) {
      window.fbq("track", standardEvent, payload);
    } else {
      window.fbq("trackCustom", eventName, payload);
    }
  }
}
