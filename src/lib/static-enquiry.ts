import { WEBSITE_SETTINGS } from "@/data/static-site";

export function generateStaticReferenceCode(prefix = "NV"): string {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(
    d.getDate()
  ).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${ymd}-${rand}`;
}

export function buildEnquiryMailto(subject: string, lines: string[]): string {
  const body = lines.filter(Boolean).join("\n");
  return `mailto:${WEBSITE_SETTINGS.email_official}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export async function dispatchStaticEnquiry(
  payload: Record<string, unknown>
): Promise<{ ok: boolean; error?: string }> {
  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim();
  if (!endpoint) {
    return { ok: true };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      return { ok: false, error: "Could not deliver form submission. Please call or email us directly." };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Network error while sending enquiry. Please use email or phone below." };
  }
}
