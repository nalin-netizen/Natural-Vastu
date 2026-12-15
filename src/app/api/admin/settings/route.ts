import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, updateWebsiteSettings } from "@/lib/db/repository";
import { requireApiAdmin } from "@/lib/security/auth";
import { websiteSettingsUpdateSchema } from "@/lib/validation/schemas";

export async function PATCH(req: NextRequest) {
  const admin = await requireApiAdmin(["super_admin", "admin"]);
  if (!admin) {
    return NextResponse.json({ error: "Admin role required" }, { status: 403 });
  }

  const body = await req.json();
  const parsed = websiteSettingsUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid settings payload" },
      { status: 400 }
    );
  }

  const updated = await updateWebsiteSettings({
    ...parsed.data,
    founder_photo_url: parsed.data.founder_photo_url || null,
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "WEBSITE_SETTINGS_UPDATED",
    entityType: "website_settings",
    entityId: updated.id,
  });

  return NextResponse.json({ ok: true, settings: updated });
}
