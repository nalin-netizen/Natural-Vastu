"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

/**
 * Privacy-safe delegated event tracker for CTA, phone, WhatsApp, email,
 * form start, and detail-page views. Never records user PII.
 */
export function AnalyticsTracker() {
  const pathname = usePathname();
  const formStartedRef = useRef(false);

  useEffect(() => {
    formStartedRef.current = false;

    if (pathname.startsWith("/services/") && pathname !== "/services/") {
      trackEvent("service_view", { page_path: pathname });
    } else if (pathname.startsWith("/products/") && pathname !== "/products/") {
      trackEvent("product_view", { page_path: pathname });
    }
  }, [pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const anchor = (event.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";

      if (href.startsWith("tel:")) {
        trackEvent("phone_click", { page_path: pathname });
      } else if (href.startsWith("https://wa.me/")) {
        trackEvent("whatsapp_click", { page_path: pathname });
      } else if (href.startsWith("mailto:")) {
        trackEvent("email_click", { page_path: pathname });
      } else if (href.startsWith("/book-consultation")) {
        trackEvent("consultation_cta_click", { page_path: pathname });
      }
    }

    function onFocusIn(event: FocusEvent) {
      if (formStartedRef.current) return;
      const target = event.target as HTMLElement | null;
      if (!target) return;
      const form = target.closest("form");
      if (form && pathname.startsWith("/book-consultation")) {
        formStartedRef.current = true;
        trackEvent("consultation_form_start", { page_path: pathname });
      }
    }

    document.addEventListener("click", onClick);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [pathname]);

  return null;
}
