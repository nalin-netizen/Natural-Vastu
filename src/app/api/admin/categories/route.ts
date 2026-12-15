import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { upsertArticleCategory } from "@/lib/db/cms";
import { recordAuditLog, upsertProductCategory } from "@/lib/db/repository";
import { requireApiAdmin } from "@/lib/security/auth";

const catSchema = z.object({
  kind: z.enum(["product", "article"]),
  id: z.string().optional(),
  slug: z.string().trim().min(2).regex(/^[a-z0-9-]+$/),
  name: z.string().trim().min(2).max(120),
  description: z.string().trim().max(400).optional().nullable(),
  sort_order: z.coerce.number().int().default(0),
  status: z.enum(["draft", "published"]).default("published"),
});

export async function POST(req: NextRequest) {
  const admin = await requireApiAdmin(["super_admin", "admin", "editor"]);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = catSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid category" },
      { status: 400 }
    );
  }

  if (parsed.data.kind === "product") {
    await upsertProductCategory(parsed.data);
  } else {
    await upsertArticleCategory(parsed.data);
  }

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "CATEGORY_SAVED",
    entityType: `${parsed.data.kind}_category`,
    details: { name: parsed.data.name },
  });

  return NextResponse.json({ ok: true });
}
