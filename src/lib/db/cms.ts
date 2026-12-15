import crypto from "node:crypto";
import { getSqliteDb } from "@/lib/db/sqlite";
import {
  createSupabaseServiceClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";
import type {
  AdminRole,
  CourseEnquiryStatus,
  ProductEnquiryStatus,
  PublicationStatus,
} from "@/types/database";

export async function updatePageRecord(input: {
  id: string;
  title: string;
  subtitle?: string | null;
  status: PublicationStatus;
}): Promise<void> {
  const now = new Date().toISOString();
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase
      .from("pages")
      .update({
        title: input.title,
        subtitle: input.subtitle ?? null,
        status: input.status,
      })
      .eq("id", input.id);
    if (error) throw new Error(error.message);
    return;
  }
  getSqliteDb()
    .prepare("UPDATE pages SET title = ?, subtitle = ?, status = ?, updated_at = ? WHERE id = ?")
    .run(input.title, input.subtitle ?? null, input.status, now, input.id);
}

export async function upsertArticleCategory(input: {
  id?: string;
  slug: string;
  name: string;
  description?: string | null;
  sort_order?: number;
  status?: PublicationStatus;
}): Promise<void> {
  const now = new Date().toISOString();
  const id = input.id || crypto.randomUUID();
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase.from("article_categories").upsert({
      id,
      slug: input.slug,
      name: input.name,
      description: input.description ?? null,
      sort_order: input.sort_order ?? 0,
      status: input.status ?? "published",
    });
    if (error) throw new Error(error.message);
    return;
  }
  const db = getSqliteDb();
  const exists = db.prepare("SELECT id FROM article_categories WHERE id = ?").get(id);
  if (exists) {
    db.prepare(
      "UPDATE article_categories SET slug = ?, name = ?, description = ?, sort_order = ?, status = ?, updated_at = ? WHERE id = ?"
    ).run(
      input.slug,
      input.name,
      input.description ?? null,
      input.sort_order ?? 0,
      input.status ?? "published",
      now,
      id
    );
  } else {
    db.prepare(
      "INSERT INTO article_categories (id, slug, name, description, sort_order, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    ).run(
      id,
      input.slug,
      input.name,
      input.description ?? null,
      input.sort_order ?? 0,
      input.status ?? "published",
      now,
      now
    );
  }
}

export async function updateProductEnquiryStatus(
  id: string,
  status: ProductEnquiryStatus,
  internalNotes?: string
): Promise<void> {
  const now = new Date().toISOString();
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase
      .from("product_enquiries")
      .update({
        status,
        ...(internalNotes !== undefined ? { internal_notes: internalNotes } : {}),
      })
      .eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  getSqliteDb()
    .prepare(
      "UPDATE product_enquiries SET status = ?, internal_notes = COALESCE(?, internal_notes), updated_at = ? WHERE id = ?"
    )
    .run(status, internalNotes ?? null, now, id);
}

export async function updateCourseEnquiryStatus(
  id: string,
  status: CourseEnquiryStatus,
  internalNotes?: string
): Promise<void> {
  const now = new Date().toISOString();
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase
      .from("course_enquiries")
      .update({
        status,
        ...(internalNotes !== undefined ? { internal_notes: internalNotes } : {}),
      })
      .eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  getSqliteDb()
    .prepare(
      "UPDATE course_enquiries SET status = ?, internal_notes = COALESCE(?, internal_notes), updated_at = ? WHERE id = ?"
    )
    .run(status, internalNotes ?? null, now, id);
}

export async function updateAdminUser(
  id: string,
  updates: { role?: AdminRole; is_active?: boolean }
): Promise<void> {
  const now = new Date().toISOString();
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase
      .from("admin_profiles")
      .update(updates)
      .eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const db = getSqliteDb();
  if (updates.role !== undefined) {
    db.prepare("UPDATE admin_profiles SET role = ?, updated_at = ? WHERE id = ?").run(
      updates.role,
      now,
      id
    );
  }
  if (updates.is_active !== undefined) {
    db.prepare("UPDATE admin_profiles SET is_active = ?, updated_at = ? WHERE id = ?").run(
      updates.is_active ? 1 : 0,
      now,
      id
    );
  }
}

export async function deleteCaseStudy(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase.from("case_studies").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  getSqliteDb().prepare("DELETE FROM case_studies WHERE id = ?").run(id);
}

export async function deleteTestimonial(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase.from("testimonials").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  getSqliteDb().prepare("DELETE FROM testimonials WHERE id = ?").run(id);
}
