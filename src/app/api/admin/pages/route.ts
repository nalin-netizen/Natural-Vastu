import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { updatePageRecord } from "@/lib/db/cms";
import { recordAuditLog } from "@/lib/db/repository";
import { requireApiAdmin } from "@/lib/security/auth";

const pageSchema = z.object({
  id: z.string().min(1),
  title: z.string().trim().min(2).max(200),
  subtitle: z.string().trim().max(400).nullable().optional(),
  status: z.enum(["draft", "published"]),
});

export async function PATCH(req: NextRequest) {
  const admin = await requireApiAdmin(["super_admin", "admin", "editor"]);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = pageSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid page update" }, { status: 400 });
  }

  await updatePageRecord(parsed.data);
  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "PAGE_UPDATED",
    entityType: "page",
    entityId: parsed.data.id,
    details: { title: parsed.data.title, status: parsed.data.status },
  });

  return NextResponse.json({ ok: true });
}
