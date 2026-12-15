import { NextRequest, NextResponse } from "next/server";
import { createConsultation, getWebsiteSettings } from "@/lib/db/repository";
import { sendGenericEnquiryNotification } from "@/lib/email/mailer";
import {
  checkRateLimit,
  generateReferenceCode,
  hashIp,
  isDuplicateSubmission,
} from "@/lib/security/rate-limit";
import { contactFormSchema } from "@/lib/validation/schemas";

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "127.0.0.1";
    const ipHashed = hashIp(ip);

    const rate = checkRateLimit(`contact:${ipHashed}`, 10, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again shortly." },
        { status: 429 }
      );
    }

    const body = await req.json();
    if (body?.website_hp) {
      return NextResponse.json({ ok: true, reference_code: "NV-RECEIVED" });
    }

    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const fp = `${ipHashed}:${parsed.data.mobile_number}:${parsed.data.message.slice(0, 30)}`;
    if (isDuplicateSubmission(fp, 90_000)) {
      return NextResponse.json(
        { ok: false, error: "Duplicate message detected. Please wait a moment." },
        { status: 409 }
      );
    }

    const referenceCode = generateReferenceCode("NV");
    const created = await createConsultation({
      reference_code: referenceCode,
      full_name: parsed.data.full_name,
      mobile_number: parsed.data.mobile_number,
      email: parsed.data.email || null,
      city: parsed.data.city,
      property_type: "Other",
      required_service: parsed.data.subject,
      description: parsed.data.message,
      preferred_date: null,
      preferred_mode: null,
      source_page: "/contact",
      ip_hash: ipHashed,
    });

    const settings = await getWebsiteSettings();
    await sendGenericEnquiryNotification({
      adminNotificationEmail: settings.notification_email,
      emailEnabled: settings.email_notifications_enabled,
      subject: `[Contact Enquiry] ${created.reference_code} — ${parsed.data.subject}`,
      bodyText: `Name: ${created.full_name}\nPhone: ${created.mobile_number}\nCity: ${created.city}\nMessage:\n${parsed.data.message}`,
    });

    return NextResponse.json(
      { ok: true, reference_code: created.reference_code },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to send message",
      },
      { status: 500 }
    );
  }
}
