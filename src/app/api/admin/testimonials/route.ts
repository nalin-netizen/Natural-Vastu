import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { deleteTestimonial } from "@/lib/db/cms";
import { recordAuditLog, upsertTestimonial } from "@/lib/db/repository";
import { requireApiAdmin } from "@/lib/security/auth";

const schema = z.object({
  id: z.string().optional(),
  client_name: z.string().trim().min(2).max(120),
  city: z.string().trim().max(100).nullable().optional(),
  property_type: z.string().trim().max(100).nullable().optional(),
  quote: z.string().trim().min(10).max(2000),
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
      { error: parsed.error.issues[0]?.message || "Invalid testimonial" },
      { status: 400 }
    );
  }

  await upsertTestimonial({
    id: parsed.data.id || undefined,
    client_name: parsed.data.client_name,
    city: parsed.data.city ?? null,
    property_type: parsed.data.property_type ?? null,
    quote: parsed.data.quote,
    client_approved: parsed.data.client_approved,
    status: parsed.data.status,
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "TESTIMONIAL_SAVED",
    entityType: "testimonial",
    details: { client_name: parsed.data.client_name, approved: parsed.data.client_approved },
  });

  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const admin = await requireApiAdmin(["super_admin", "admin"]);
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await deleteTestimonial(id);
  return NextResponse.json({ ok: true });
}
