import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import {
  createSupabaseServiceClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";
import {
  ALLOWED_ATTACHMENT_MIMES,
  ALLOWED_MEDIA_MIMES,
  MAX_ATTACHMENT_SIZE_BYTES,
  MAX_MEDIA_SIZE_BYTES,
} from "@/lib/validation/schemas";

function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 100);
}

export async function savePrivateConsultationAttachment(file: File): Promise<{
  file_name: string;
  storage_path: string;
  mime_type: string;
  file_size_bytes: number;
}> {
  if (!ALLOWED_ATTACHMENT_MIMES.has(file.type)) {
    throw new Error("Unsupported file type. Allowed: PDF, JPG, PNG, WEBP.");
  }
  if (file.size > MAX_ATTACHMENT_SIZE_BYTES) {
    throw new Error("Attachment exceeds the 10 MB size limit.");
  }

  const safeName = sanitizeFilename(file.name || "attachment");
  const key = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}-${safeName}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase.storage
      .from("consultation-documents")
      .upload(key, buffer, { contentType: file.type, upsert: false });
    if (error) throw new Error(`Storage upload failed: ${error.message}`);
    return {
      file_name: safeName,
      storage_path: key,
      mime_type: file.type,
      file_size_bytes: file.size,
    };
  }

  const baseDir = path.join(process.cwd(), "storage", "consultations");
  const fullPath = path.join(baseDir, key);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, buffer);

  return {
    file_name: safeName,
    storage_path: key,
    mime_type: file.type,
    file_size_bytes: file.size,
  };
}

export async function getPrivateAttachmentSignedOrLocalBuffer(
  storagePath: string
): Promise<{ signedUrl?: string; buffer?: Buffer; mimeType?: string }> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { data, error } = await supabase.storage
      .from("consultation-documents")
      .createSignedUrl(storagePath, 120);
    if (error || !data?.signedUrl) {
      throw new Error(error?.message || "Could not create signed URL");
    }
    return { signedUrl: data.signedUrl };
  }

  const baseDir = path.resolve(process.cwd(), "storage", "consultations");
  const resolved = path.resolve(baseDir, storagePath);
  if (!resolved.startsWith(baseDir + path.sep)) {
    throw new Error("Invalid storage path");
  }
  if (!fs.existsSync(resolved)) {
    throw new Error("Attachment file not found");
  }
  return { buffer: fs.readFileSync(resolved) };
}

export async function savePublicMediaFile(file: File): Promise<{
  file_name: string;
  url: string;
  storage_path: string;
  mime_type: string;
  file_size_bytes: number;
}> {
  if (!ALLOWED_MEDIA_MIMES.has(file.type)) {
    throw new Error("Unsupported image type. Allowed: JPG, PNG, WEBP, AVIF, SVG.");
  }
  if (file.size > MAX_MEDIA_SIZE_BYTES) {
    throw new Error("Media file exceeds the 5 MB size limit.");
  }

  const safeName = sanitizeFilename(file.name || "media");
  const key = `uploads/${crypto.randomUUID()}-${safeName}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase.storage
      .from("public-media")
      .upload(key, buffer, { contentType: file.type, upsert: false });
    if (error) throw new Error(`Media upload failed: ${error.message}`);
    const { data } = supabase.storage.from("public-media").getPublicUrl(key);
    return {
      file_name: safeName,
      url: data.publicUrl,
      storage_path: key,
      mime_type: file.type,
      file_size_bytes: file.size,
    };
  }

  const publicDir = path.join(process.cwd(), "public", "uploads");
  fs.mkdirSync(publicDir, { recursive: true });
  const localFileName = `${crypto.randomUUID()}-${safeName}`;
  fs.writeFileSync(path.join(publicDir, localFileName), buffer);

  return {
    file_name: safeName,
    url: `/uploads/${localFileName}`,
    storage_path: localFileName,
    mime_type: file.type,
    file_size_bytes: file.size,
  };
}
