import { NextRequest, NextResponse } from "next/server";
import { createCourseEnquiry, getWebsiteSettings } from "@/lib/db/repository";
import { sendGenericEnquiryNotification } from "@/lib/email/mailer";
import {
  checkRateLimit,
  generateReferenceCode,
  hashIp,
  isDuplicateSubmission,
} from "@/lib/security/rate-limit";
import { courseEnquiryCreateSchema } from "@/lib/validation/schemas";

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "127.0.0.1";
    const ipHashed = hashIp(ip);

    const rate = checkRateLimit(`course-enq:${ipHashed}`, 10, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again shortly." },
        { status: 429 }
      );
    }

    const body = await req.json();
    if (body?.website_hp) {
      return NextResponse.json({ ok: true, reference_code: "NV-C-RECEIVED" });
    }

    const parsed = courseEnquiryCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || "Invalid input" },
        { status: 400 }
      );
    }

    const fp = `${ipHashed}:${parsed.data.mobile_number}:${parsed.data.course_title}`;
    if (isDuplicateSubmission(fp, 90_000)) {
      return NextResponse.json(
        { ok: false, error: "Duplicate course enquiry detected. Please wait a moment." },
        { status: 409 }
      );
    }

    const referenceCode = generateReferenceCode("NV-C");
    const created = await createCourseEnquiry({
      reference_code: referenceCode,
      course_id: parsed.data.course_id || null,
      course_title: parsed.data.course_title,
      full_name: parsed.data.full_name,
      mobile_number: parsed.data.mobile_number,
      email: parsed.data.email || null,
      city: parsed.data.city,
      background_notes: parsed.data.background_notes || null,
    });

    const settings = await getWebsiteSettings();
    await sendGenericEnquiryNotification({
      adminNotificationEmail: settings.notification_email,
      emailEnabled: settings.email_notifications_enabled,
      subject: `[Course Enquiry] ${created.reference_code} — ${created.course_title}`,
      bodyText: `Course: ${created.course_title}\nName: ${created.full_name}\nPhone: ${created.mobile_number}\nCity: ${created.city}`,
    });

    return NextResponse.json(
      { ok: true, reference_code: created.reference_code },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Failed to save enquiry",
      },
      { status: 500 }
    );
  }
}
