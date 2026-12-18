"use client";

import { useEffect } from "react";
import { googleAnalyticsId } from "@/data/analytics";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? (process.env.NODE_ENV === "production" ? googleAnalyticsId : "");

export function GoogleAnalytics() {
  useEffect(() => {
    if (!measurementId || !/^G-[A-Z0-9]+$/.test(measurementId) || document.querySelector(`script[data-ga4="${measurementId}"]`)) return;

    window.dataLayer = window.dataLayer || [];
    // Google's command queue uses the Arguments object from its standard snippet.
    // eslint-disable-next-line prefer-rest-params
    window.gtag = function () { window.dataLayer?.push(arguments); };
    window.gtag("js", new Date());
    // GA4 enhanced measurement tracks client-side history changes.
    window.gtag("config", measurementId, { allow_google_signals: false, allow_ad_personalization_signals: false });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    script.dataset.ga4 = measurementId;
    document.head.appendChild(script);

    // Eventos de conversión (solo con consentimiento, porque este componente solo se monta entonces):
    // whatsapp_click, email_click, contact_click e instagram_click, con la URL del enlace y la página.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || !window.gtag) return;
      const href = link.getAttribute("href") ?? "";
      const name = /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href) ? "whatsapp_click"
        : href.startsWith("mailto:") ? "email_click"
        : /instagram\.com\//.test(href) ? "instagram_click"
        : /^(\/contacto|\/?#contacto)$/.test(href) ? "contact_click"
        : "";
      if (name) window.gtag("event", name, { link_url: link.href, page_path: window.location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });

    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      script.remove();
      window.gtag = undefined;
      window.dataLayer = [];
    };
  }, []);

  return null;
}
