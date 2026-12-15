import { NextRequest, NextResponse } from "next/server";
import { deleteService, recordAuditLog, upsertService } from "@/lib/db/repository";
import { requireApiAdmin } from "@/lib/security/auth";
import { serviceUpsertSchema } from "@/lib/validation/schemas";

export async function POST(req: NextRequest) {
  const admin = await requireApiAdmin(["super_admin", "admin", "editor"]);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = serviceUpsertSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid service payload" },
      { status: 400 }
    );
  }

  const saved = await upsertService({
    id: parsed.data.id || undefined,
    number_label: parsed.data.number_label,
    slug: parsed.data.slug,
    title: parsed.data.title,
    short_description: parsed.data.short_description,
    overview: parsed.data.overview,
    intended_audience: parsed.data.intended_audience ?? null,
    consultation_scope: parsed.data.consultation_scope ?? null,
    approach_notes: parsed.data.approach_notes ?? null,
    image_url: parsed.data.image_url,
    sort_order: parsed.data.sort_order,
    is_featured: parsed.data.is_featured,
    status: parsed.data.status,
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: parsed.data.id ? "SERVICE_UPDATED" : "SERVICE_CREATED",
    entityType: "service",
    entityId: saved.id,
    details: { title: saved.title, status: saved.status },
  });

  return NextResponse.json({ ok: true, service: saved });
}

export async function DELETE(req: NextRequest) {
  const admin = await requireApiAdmin(["super_admin", "admin"]);
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await deleteService(id);
  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "SERVICE_DELETED",
    entityType: "service",
    entityId: id,
  });
  return NextResponse.json({ ok: true });
}
