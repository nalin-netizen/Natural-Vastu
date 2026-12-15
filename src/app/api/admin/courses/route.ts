import { NextRequest, NextResponse } from "next/server";
import { deleteCourse, recordAuditLog, upsertCourse } from "@/lib/db/repository";
import { requireApiAdmin } from "@/lib/security/auth";
import { courseUpsertSchema } from "@/lib/validation/schemas";

export async function POST(req: NextRequest) {
  const admin = await requireApiAdmin(["super_admin", "admin", "editor"]);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = courseUpsertSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid course payload" },
      { status: 400 }
    );
  }

  await upsertCourse({
    id: parsed.data.id || undefined,
    slug: parsed.data.slug,
    title: parsed.data.title,
    short_description: parsed.data.short_description,
    curriculum_overview: parsed.data.curriculum_overview,
    mode_of_learning: parsed.data.mode_of_learning ?? null,
    duration: parsed.data.duration ?? null,
    approved_schedule: parsed.data.approved_schedule ?? null,
    approved_fee: parsed.data.approved_fee ?? null,
    show_schedule: parsed.data.show_schedule,
    show_fee: parsed.data.show_fee,
    image_url: parsed.data.image_url,
    is_featured: parsed.data.is_featured,
    status: parsed.data.status,
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: parsed.data.id ? "COURSE_UPDATED" : "COURSE_CREATED",
    entityType: "course",
    details: { title: parsed.data.title, status: parsed.data.status },
  });

  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const admin = await requireApiAdmin(["super_admin", "admin"]);
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await deleteCourse(id);
  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "COURSE_DELETED",
    entityType: "course",
    entityId: id,
  });
  return NextResponse.json({ ok: true });
}
