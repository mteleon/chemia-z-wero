/**
 * Meta (Facebook) Pixel.
 * ID piksela jest publiczne (widać je w kodzie każdej strony z pikselem).
 * Można je nadpisać zmienną VITE_META_PIXEL_ID.
 */

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: unknown;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

const PIXEL_ID: string | undefined =
  (import.meta.env.VITE_META_PIXEL_ID as string | undefined) || "1212604894432633";

let initialized = false;

export function initMetaPixel(): void {
  if (initialized || !PIXEL_ID || typeof window === "undefined") return;
  initialized = true;

  if (!window.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) {
        fbq.callMethod(...args);
      } else {
        fbq.queue.push(args);
      }
    } as Fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    window.fbq = fbq;
    window._fbq = fbq;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }

  window.fbq("init", PIXEL_ID);
}

function track(event: string, params?: Record<string, unknown>, eventId?: string): void {
  if (!PIXEL_ID || !window.fbq) return;
  if (eventId) {
    window.fbq("track", event, params ?? {}, { eventID: eventId });
  } else {
    window.fbq("track", event, params ?? {});
  }
}

export function trackPageView(): void {
  track("PageView");
}

export function trackInitiateCheckout(value: number, contentName: string): void {
  track("InitiateCheckout", {
    value,
    currency: "PLN",
    content_name: contentName,
    content_type: "product",
  });
}

/**
 * Zakup – wysyłany raz na sesję Stripe (zabezpieczenie przed odświeżeniem strony).
 */
export function trackPurchase(value: number, contentName: string, sessionId: string | null): void {
  const key = sessionId ? `meta_purchase_${sessionId}` : null;
  try {
    if (key && localStorage.getItem(key)) return;
  } catch {
    // localStorage niedostępny – wysyłamy mimo to
  }

  track(
    "Purchase",
    {
      value,
      currency: "PLN",
      content_name: contentName,
      content_type: "product",
    },
    sessionId ?? undefined
  );

  try {
    if (key) localStorage.setItem(key, "1");
  } catch {
    // ignore
  }
}
