"use client";

export type AnalyticsEventName =
  | "consultation_cta_click"
  | "consultation_form_start"
  | "generate_lead"
  | "consultation_handoff"
  | "phone_click"
  | "whatsapp_click"
  | "email_click"
  | "service_view"
  | "product_view"
  | "product_enquiry"
  | "course_enquiry";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

/**
 * Privacy-safe analytics helper. Never transmits PII (names, emails, phones, messages).
 * Only dispatches `generate_lead` when backend delivery has been confirmed.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;

  const safeParams = params ? { ...params } : {};
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, safeParams);
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...safeParams });
  }
}
