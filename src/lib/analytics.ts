"use client";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Invia un evento a Google Analytics (gtag) e Meta Pixel (fbq), se presenti
 * in pagina. Se l'utente non ha dato consenso ai cookie di misurazione, gli
 * script non vengono mai caricati e queste chiamate sono no-op silenziosi.
 */
export function trackEvent(
  eventName: string,
  params: Record<string, unknown> = {}
) {
  if (typeof window === "undefined") return;

  window.gtag?.("event", eventName, params);
  window.fbq?.("trackCustom", eventName, params);
}
