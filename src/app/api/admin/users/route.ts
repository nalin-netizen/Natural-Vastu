import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { updateAdminUser } from "@/lib/db/cms";
import { createLocalAdminUser, recordAuditLog } from "@/lib/db/repository";
import { requireApiAdmin } from "@/lib/security/auth";

const createSchema = z.object({
  email: z.string().trim().email(),
  full_name: z.string().trim().min(2).max(120),
  role: z.enum(["super_admin", "admin", "editor", "staff"]),
  password: z.string().min(10, "Password must be at least 10 characters"),
});

const patchSchema = z.object({
  id: z.string().min(1),
  role: z.enum(["super_admin", "admin", "editor", "staff"]).optional(),
  is_active: z.boolean().optional(),
});

export async function POST(req: NextRequest) {
  const admin = await requireApiAdmin(["super_admin", "admin"]);
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await req.json();
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid user payload" },
      { status: 400 }
    );
  }

  await createLocalAdminUser(parsed.data);
  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "ADMIN_USER_CREATED",
    entityType: "admin_profile",
    details: { created_email: parsed.data.email, role: parsed.data.role },
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const admin = await requireApiAdmin(["super_admin", "admin"]);
  if (!admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await req.json();
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid update payload" }, { status: 400 });
  }

  if (parsed.data.id === admin.id && parsed.data.is_active === false) {
    return NextResponse.json(
      { error: "You cannot deactivate your own active admin account." },
      { status: 400 }
    );
  }

  await updateAdminUser(parsed.data.id, {
    role: parsed.data.role,
    is_active: parsed.data.is_active,
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "ADMIN_USER_UPDATED",
    entityType: "admin_profile",
    entityId: parsed.data.id,
    details: parsed.data,
  });

  return NextResponse.json({ ok: true });
}
