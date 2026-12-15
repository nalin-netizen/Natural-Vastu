import { NextResponse } from "next/server";
import { recordAuditLog } from "@/lib/db/repository";
import { getCurrentAdmin, signOutAdmin } from "@/lib/security/auth";

export async function POST() {
  const admin = await getCurrentAdmin();
  if (admin) {
    await recordAuditLog({
      actorId: admin.id,
      actorEmail: admin.email,
      action: "ADMIN_LOGOUT",
      entityType: "auth",
    });
  }
  await signOutAdmin();
  return NextResponse.json({ ok: true });
}
