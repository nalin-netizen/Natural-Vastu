import { WEBSITE_SETTINGS } from "@/data/static-site";
import { whatsappHref } from "@/lib/contact";

const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim();

/** False until a form endpoint is configured; visitors then send the enquiry themselves. */
export const canDeliverEnquiries = Boolean(ENDPOINT);

export function generateStaticReferenceCode(prefix = "NV"): string {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(
    d.getDate()
  ).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "0");
  return `${prefix}-${ymd}-${rand}`;
}

export function buildEnquiryMailto(subject: string, lines: string[]): string {
  const body = lines.filter(Boolean).join("\n");
  return `mailto:${WEBSITE_SETTINGS.email_official}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export function buildEnquiryWhatsapp(subject: string, lines: string[]): string {
  return whatsappHref([subject, ...lines.filter(Boolean)].join("\n"));
}

export type DispatchResult =
  | { status: "sent" }
  | { status: "not-configured" }
  | { status: "failed"; error: string };

/** Reports "sent" only when the endpoint has accepted the enquiry. */
export async function dispatchStaticEnquiry(
  payload: Record<string, unknown>,
  endpoint = ENDPOINT
): Promise<DispatchResult> {
  if (!endpoint) return { status: "not-configured" };

  const error =
    "Your enquiry could not be sent. Please try again, or call or email us directly.";
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15_000),
    });
    return response.ok ? { status: "sent" } : { status: "failed", error };
  } catch {
    return { status: "failed", error };
  }
}
