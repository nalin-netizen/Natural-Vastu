import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { deleteCaseStudy } from "@/lib/db/cms";
import { recordAuditLog, upsertCaseStudy } from "@/lib/db/repository";
import { requireApiAdmin } from "@/lib/security/auth";

const schema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().min(2).regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(3).max(200),
  property_segment: z.string().trim().min(2).max(100),
  location: z.string().trim().max(150).nullable().optional(),
  summary: z.string().trim().min(10).max(500),
  challenge: z.string().trim().min(10).max(4000),
  consultation_approach: z.string().trim().min(10).max(4000),
  remedies_applied: z.string().trim().min(5).max(4000),
  cover_image_url: z.string().trim().nullable().optional(),
  client_approved: z.boolean().default(false),
  status: z.enum(["draft", "published"]).default("draft"),
});

export async function POST(req: NextRequest) {
  const admin = await requireApiAdmin(["super_admin", "admin", "editor"]);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid case study" },
      { status: 400 }
    );
  }

  await upsertCaseStudy({
    id: parsed.data.id || undefined,
    slug: parsed.data.slug,
    title: parsed.data.title,
    property_segment: parsed.data.property_segment,
    location: parsed.data.location ?? null,
    summary: parsed.data.summary,
    challenge: parsed.data.challenge,
    consultation_approach: parsed.data.consultation_approach,
    remedies_applied: parsed.data.remedies_applied,
    cover_image_url: parsed.data.cover_image_url ?? null,
    client_approved: parsed.data.client_approved,
    status: parsed.data.status,
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "CASE_STUDY_SAVED",
    entityType: "case_study",
    details: { title: parsed.data.title, approved: parsed.data.client_approved },
  });

  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const admin = await requireApiAdmin(["super_admin", "admin"]);
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await deleteCaseStudy(id);
  return NextResponse.json({ ok: true });
}
