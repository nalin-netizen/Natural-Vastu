import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { recordAuditLog, upsertSeoMetadata } from "@/lib/db/repository";
import { requireApiAdmin } from "@/lib/security/auth";

const seoSchema = z.object({
  id: z.string().optional(),
  route_path: z.string().trim().min(1).startsWith("/"),
  title: z.string().trim().min(3).max(180),
  meta_description: z.string().trim().min(10).max(320),
  canonical_url: z.string().trim().nullable().optional(),
  og_title: z.string().trim().nullable().optional(),
  og_description: z.string().trim().nullable().optional(),
  schema_type: z.string().trim().nullable().optional(),
  noindex: z.boolean().default(false),
});

export async function POST(req: NextRequest) {
  const admin = await requireApiAdmin(["super_admin", "admin", "editor"]);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = seoSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid SEO metadata" },
      { status: 400 }
    );
  }

  await upsertSeoMetadata(parsed.data);
  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "SEO_UPDATED",
    entityType: "seo_metadata",
    details: { route_path: parsed.data.route_path },
  });

  return NextResponse.json({ ok: true });
}
