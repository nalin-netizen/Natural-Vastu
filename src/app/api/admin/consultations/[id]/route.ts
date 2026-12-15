import { NextRequest, NextResponse } from "next/server";
import {
  getConsultationDetail,
  recordAuditLog,
  updateConsultationWorkflow,
} from "@/lib/db/repository";
import { requireApiAdmin } from "@/lib/security/auth";
import { consultationUpdateSchema } from "@/lib/validation/schemas";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireApiAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const detail = await getConsultationDetail(id);
  if (!detail.consultation) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(detail);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireApiAdmin(["super_admin", "admin", "editor", "staff"]);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();
  const parsed = consultationUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid payload" },
      { status: 400 }
    );
  }

  await updateConsultationWorkflow({
    id,
    admin,
    status: parsed.data.status,
    scheduled_for: parsed.data.scheduled_for,
    follow_up_date: parsed.data.follow_up_date,
    note: parsed.data.note,
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "CONSULTATION_UPDATED",
    entityType: "consultation",
    entityId: id,
    details: parsed.data,
  });

  return NextResponse.json({ ok: true });
}
