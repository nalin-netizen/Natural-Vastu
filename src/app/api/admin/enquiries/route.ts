import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { updateCourseEnquiryStatus, updateProductEnquiryStatus } from "@/lib/db/cms";
import { recordAuditLog } from "@/lib/db/repository";
import { requireApiAdmin } from "@/lib/security/auth";

const patchSchema = z.object({
  kind: z.enum(["product", "course"]),
  id: z.string().min(1),
  status: z.string().min(1),
  internal_notes: z.string().max(2000).optional(),
});

export async function PATCH(req: NextRequest) {
  const admin = await requireApiAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (parsed.data.kind === "product") {
    await updateProductEnquiryStatus(
      parsed.data.id,
      parsed.data.status as "New" | "Contacted" | "Completed" | "Cancelled",
      parsed.data.internal_notes
    );
  } else {
    await updateCourseEnquiryStatus(
      parsed.data.id,
      parsed.data.status as "New" | "Contacted" | "Enrolled" | "Cancelled",
      parsed.data.internal_notes
    );
  }

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: `${parsed.data.kind.toUpperCase()}_ENQUIRY_UPDATED`,
    entityType: `${parsed.data.kind}_enquiry`,
    entityId: parsed.data.id,
    details: { status: parsed.data.status },
  });

  return NextResponse.json({ ok: true });
}
