import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { deleteFaq, recordAuditLog, upsertFaq } from "@/lib/db/repository";
import { requireApiAdmin } from "@/lib/security/auth";

const faqSchema = z.object({
  id: z.string().optional(),
  question: z.string().trim().min(5).max(300),
  answer: z.string().trim().min(10).max(3000),
  category: z.string().trim().min(2).max(80).default("General"),
  sort_order: z.coerce.number().int().default(0),
  is_featured_home: z.boolean().default(true),
  status: z.enum(["draft", "published"]).default("published"),
});

export async function POST(req: NextRequest) {
  const admin = await requireApiAdmin(["super_admin", "admin", "editor"]);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = faqSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid FAQ" },
      { status: 400 }
    );
  }

  await upsertFaq({
    id: parsed.data.id || undefined,
    question: parsed.data.question,
    answer: parsed.data.answer,
    category: parsed.data.category,
    sort_order: parsed.data.sort_order,
    is_featured_home: parsed.data.is_featured_home,
    status: parsed.data.status,
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "FAQ_SAVED",
    entityType: "faq",
    details: { question: parsed.data.question },
  });

  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const admin = await requireApiAdmin(["super_admin", "admin"]);
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await deleteFaq(id);
  return NextResponse.json({ ok: true });
}
