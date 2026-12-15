import { NextRequest, NextResponse } from "next/server";
import { getSqliteDb } from "@/lib/db/sqlite";
import { getPrivateAttachmentSignedOrLocalBuffer } from "@/lib/db/storage";
import {
  createSupabaseServiceClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";
import { requireApiAdmin } from "@/lib/security/auth";
import type { ConsultationAttachment } from "@/types/database";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireApiAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  let att: ConsultationAttachment | null = null;

  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { data } = await supabase
      .from("consultation_attachments")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    att = (data as ConsultationAttachment | null) ?? null;
  } else {
    att =
      (getSqliteDb()
        .prepare("SELECT * FROM consultation_attachments WHERE id = ?")
        .get(id) as unknown as ConsultationAttachment | undefined) ?? null;
  }

  if (!att) {
    return NextResponse.json({ error: "Attachment not found" }, { status: 404 });
  }

  try {
    const resolved = await getPrivateAttachmentSignedOrLocalBuffer(att.storage_path);
    if (resolved.signedUrl) {
      return NextResponse.redirect(resolved.signedUrl);
    }
    if (resolved.buffer) {
      return new NextResponse(new Uint8Array(resolved.buffer), {
        status: 200,
        headers: {
          "Content-Type": att.mime_type,
          "Content-Disposition": `inline; filename="${att.file_name}"`,
          "Cache-Control": "no-store",
        },
      });
    }
    return NextResponse.json({ error: "File unavailable" }, { status: 404 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not open attachment" },
      { status: 500 }
    );
  }
}
