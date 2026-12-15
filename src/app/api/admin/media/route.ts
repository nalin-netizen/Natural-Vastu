import { NextRequest, NextResponse } from "next/server";
import { recordAuditLog, upsertMediaAsset } from "@/lib/db/repository";
import { savePublicMediaFile } from "@/lib/db/storage";
import { requireApiAdmin } from "@/lib/security/auth";

export async function POST(req: NextRequest) {
  const admin = await requireApiAdmin(["super_admin", "admin", "editor"]);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const altText = String(formData.get("alt_text") ?? "").trim();
    const caption = String(formData.get("caption") ?? "").trim() || null;
    const folder = String(formData.get("folder") ?? "general").trim() || "general";

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json({ error: "Image file is required." }, { status: 400 });
    }

    const saved = await savePublicMediaFile(file);
    const asset = await upsertMediaAsset({
      file_name: saved.file_name,
      url: saved.url,
      storage_path: saved.storage_path,
      mime_type: saved.mime_type,
      file_size_bytes: saved.file_size_bytes,
      width: null,
      height: null,
      alt_text: altText || saved.file_name,
      caption,
      folder,
      is_client_approved: true,
    });

    await recordAuditLog({
      actorId: admin.id,
      actorEmail: admin.email,
      action: "MEDIA_UPLOADED",
      entityType: "media_asset",
      entityId: asset.id,
      details: { file_name: asset.file_name, folder },
    });

    return NextResponse.json({ ok: true, asset }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed" },
      { status: 400 }
    );
  }
}
