import { NextRequest, NextResponse } from "next/server";
import { deleteProduct, recordAuditLog, upsertProduct } from "@/lib/db/repository";
import { requireApiAdmin } from "@/lib/security/auth";
import { productUpsertSchema } from "@/lib/validation/schemas";

export async function POST(req: NextRequest) {
  const admin = await requireApiAdmin(["super_admin", "admin", "editor"]);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = productUpsertSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid product payload" },
      { status: 400 }
    );
  }

  await upsertProduct({
    id: parsed.data.id || undefined,
    category_id: parsed.data.category_id || null,
    slug: parsed.data.slug,
    name: parsed.data.name,
    short_description: parsed.data.short_description,
    full_description: parsed.data.full_description,
    usage_guidance: parsed.data.usage_guidance ?? null,
    material_details: parsed.data.material_details ?? null,
    image_url: parsed.data.image_url,
    optional_price: parsed.data.optional_price ?? null,
    show_price: parsed.data.show_price,
    is_featured: parsed.data.is_featured,
    status: parsed.data.status,
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: parsed.data.id ? "PRODUCT_UPDATED" : "PRODUCT_CREATED",
    entityType: "product",
    details: { name: parsed.data.name, status: parsed.data.status },
  });

  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const admin = await requireApiAdmin(["super_admin", "admin"]);
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await deleteProduct(id);
  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "PRODUCT_DELETED",
    entityType: "product",
    entityId: id,
  });
  return NextResponse.json({ ok: true });
}
