import { NextRequest, NextResponse } from "next/server";
import { deleteArticle, recordAuditLog, upsertArticle } from "@/lib/db/repository";
import { requireApiAdmin } from "@/lib/security/auth";
import { articleUpsertSchema } from "@/lib/validation/schemas";

export async function POST(req: NextRequest) {
  const admin = await requireApiAdmin(["super_admin", "admin", "editor"]);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = articleUpsertSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid article payload" },
      { status: 400 }
    );
  }

  await upsertArticle({
    id: parsed.data.id || undefined,
    category_id: parsed.data.category_id || null,
    slug: parsed.data.slug,
    title: parsed.data.title,
    excerpt: parsed.data.excerpt,
    content: parsed.data.content,
    cover_image_url: parsed.data.cover_image_url,
    author_name: parsed.data.author_name,
    reading_time_minutes: parsed.data.reading_time_minutes,
    status: parsed.data.status,
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: parsed.data.id ? "ARTICLE_UPDATED" : "ARTICLE_CREATED",
    entityType: "article",
    details: { title: parsed.data.title, status: parsed.data.status },
  });

  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const admin = await requireApiAdmin(["super_admin", "admin"]);
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await deleteArticle(id);
  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "ARTICLE_DELETED",
    entityType: "article",
    entityId: id,
  });
  return NextResponse.json({ ok: true });
}
