import { NextRequest, NextResponse } from "next/server";
import { createConsultation, getWebsiteSettings } from "@/lib/db/repository";
import { savePrivateConsultationAttachment } from "@/lib/db/storage";
import { sendConsultationConfirmationEmail } from "@/lib/email/mailer";
import {
  checkRateLimit,
  generateReferenceCode,
  hashIp,
  isDuplicateSubmission,
} from "@/lib/security/rate-limit";
import { consultationCreateSchema } from "@/lib/validation/schemas";

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "127.0.0.1"
  );
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const ipHashed = hashIp(ip);

    const rate = checkRateLimit(`consult:${ipHashed}`, 8, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many requests. Please wait ${rate.retryAfterSeconds} seconds and try again.`,
        },
        { status: 429 }
      );
    }

    const formData = await req.formData();

    const raw = {
      full_name: String(formData.get("full_name") ?? ""),
      mobile_number: String(formData.get("mobile_number") ?? ""),
      email: String(formData.get("email") ?? ""),
      city: String(formData.get("city") ?? ""),
      property_type: String(formData.get("property_type") ?? ""),
      required_service: String(formData.get("required_service") ?? ""),
      description: String(formData.get("description") ?? ""),
      preferred_date: String(formData.get("preferred_date") ?? ""),
      preferred_mode: String(formData.get("preferred_mode") ?? ""),
      privacy_consent: formData.get("privacy_consent") === "true",
      website_hp: String(formData.get("website_hp") ?? ""),
      source_page: String(formData.get("source_page") ?? "/book-consultation"),
    };

    // Honeypot check
    if (raw.website_hp.length > 0) {
      return NextResponse.json(
        { ok: true, reference_code: "NV-RECEIVED" },
        { status: 200 }
      );
    }

    const parsed = consultationCreateSchema.safeParse(raw);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Invalid enquiry input.";
      return NextResponse.json({ ok: false, error: firstIssue }, { status: 400 });
    }

    const fingerprint = `${ipHashed}:${parsed.data.mobile_number}:${parsed.data.required_service}:${parsed.data.description.slice(0, 40)}`;
    if (isDuplicateSubmission(fingerprint, 120_000)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "A similar enquiry was just submitted. Please wait a moment before submitting again.",
        },
        { status: 409 }
      );
    }

    const attachments: Array<{
      attachment_kind: "floor_plan" | "property_photo" | "other";
      file_name: string;
      storage_path: string;
      mime_type: string;
      file_size_bytes: number;
    }> = [];

    const floorPlan = formData.get("floor_plan");
    if (floorPlan instanceof File && floorPlan.size > 0) {
      const saved = await savePrivateConsultationAttachment(floorPlan);
      attachments.push({ attachment_kind: "floor_plan", ...saved });
    }

    const photos = formData.getAll("property_photos").slice(0, 4);
    for (const item of photos) {
      if (item instanceof File && item.size > 0) {
        const saved = await savePrivateConsultationAttachment(item);
        attachments.push({ attachment_kind: "property_photo", ...saved });
      }
    }

    const referenceCode = generateReferenceCode("NV");
    const created = await createConsultation({
      reference_code: referenceCode,
      full_name: parsed.data.full_name,
      mobile_number: parsed.data.mobile_number,
      email: parsed.data.email || null,
      city: parsed.data.city,
      property_type: parsed.data.property_type,
      required_service: parsed.data.required_service,
      description: parsed.data.description,
      preferred_date: parsed.data.preferred_date || null,
      preferred_mode: parsed.data.preferred_mode || null,
      source_page: parsed.data.source_page || "/book-consultation",
      ip_hash: ipHashed,
      attachments,
    });

    const settings = await getWebsiteSettings();
    await sendConsultationConfirmationEmail({
      to: created.email,
      fullName: created.full_name,
      referenceCode: created.reference_code,
      service: created.required_service,
      propertyType: created.property_type,
      adminNotificationEmail: settings.notification_email,
      emailEnabled: settings.email_notifications_enabled,
    });

    return NextResponse.json(
      { ok: true, reference_code: created.reference_code, id: created.id },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Unable to process consultation enquiry.",
      },
      { status: 500 }
    );
  }
}
