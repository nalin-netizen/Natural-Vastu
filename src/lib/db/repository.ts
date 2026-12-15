import crypto from "node:crypto";
import { getSqliteDb } from "@/lib/db/sqlite";
import {
  createSupabaseServiceClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";
import type {
  AdminProfile,
  AdminRole,
  ArticleCategory,
  ArticleRecord,
  AuditLogRecord,
  CaseStudyRecord,
  ConsultationAttachment,
  ConsultationNote,
  ConsultationRecord,
  ConsultationStatus,
  ConsultationStatusHistory,
  CourseEnquiryRecord,
  CourseRecord,
  DashboardMetrics,
  FaqRecord,
  MediaAssetRecord,
  PageRecord,
  PageSection,
  ProductCategory,
  ProductEnquiryRecord,
  ProductRecord,
  PropertySegment,
  PublicationStatus,
  SeoMetadataRecord,
  ServiceRecord,
  ServiceSubcategory,
  TestimonialRecord,
  WebsiteSettings,
} from "@/types/database";
import { hashPassword } from "@/lib/security/password";

function toBool(v: unknown): boolean {
  return v === true || v === 1 || v === "1";
}

function normalizeBrandAsset(url: string | null | undefined, fallback: string): string {
  const value = String(url ?? "").trim();
  if (
    !value ||
    value === "/images/natural-vastu-logo.svg" ||
    value === "/images/natural-vastu-logo-transparent.svg" ||
    value === "/images/natural-vastu-logo.jpg" ||
    value === "/favicon.svg"
  ) {
    return fallback;
  }
  return value;
}

function mapSettings(row: Record<string, unknown>): WebsiteSettings {
  return {
    id: String(row.id),
    site_key: String(row.site_key),
    company_name: String(row.company_name),
    company_tagline: String(row.company_tagline),
    founder_name: String(row.founder_name),
    founder_qualification: String(row.founder_qualification),
    founder_profession: String(row.founder_profession),
    experience_years_label: String(row.experience_years_label),
    journey_start_year: Number(row.journey_start_year),
    address_line: String(row.address_line),
    city: String(row.city),
    state: String(row.state),
    postal_code: String(row.postal_code),
    country: String(row.country),
    phone_primary: String(row.phone_primary),
    phone_secondary: String(row.phone_secondary),
    email_official: String(row.email_official),
    facebook_url: String(row.facebook_url ?? ""),
    instagram_url: String(row.instagram_url ?? ""),
    twitter_url: String(row.twitter_url ?? ""),
    logo_url: normalizeBrandAsset(row.logo_url as string | undefined, "/images/natural-vastu-logo.png"),
    logo_transparent_url: normalizeBrandAsset(
      row.logo_transparent_url as string | undefined,
      "/images/natural-vastu-logo.png"
    ),
    favicon_url: normalizeBrandAsset(
      row.favicon_url as string | undefined,
      "/images/natural-vastu-logo.png"
    ),
    hero_eyebrow: String(row.hero_eyebrow),
    hero_headline_prefix: String(row.hero_headline_prefix),
    hero_headline_accent: String(row.hero_headline_accent),
    hero_headline_suffix: String(row.hero_headline_suffix),
    hero_description: String(row.hero_description),
    hero_credibility_line: String(row.hero_credibility_line),
    hero_primary_cta_label: String(row.hero_primary_cta_label),
    hero_secondary_cta_label: String(row.hero_secondary_cta_label),
    hero_image_url: String(row.hero_image_url),
    founder_photo_url: row.founder_photo_url ? String(row.founder_photo_url) : null,
    founder_photo_approved: toBool(row.founder_photo_approved),
    show_case_studies: toBool(row.show_case_studies),
    show_testimonials: toBool(row.show_testimonials),
    show_products_on_home: toBool(row.show_products_on_home),
    show_courses_on_home: toBool(row.show_courses_on_home),
    notification_email: String(row.notification_email),
    email_notifications_enabled: toBool(row.email_notifications_enabled),
    default_seo_title: String(row.default_seo_title),
    default_seo_description: String(row.default_seo_description),
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

export async function getWebsiteSettings(): Promise<WebsiteSettings> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { data, error } = await supabase
      .from("website_settings")
      .select("*")
      .eq("site_key", "default")
      .single();
    if (error || !data) {
      throw new Error(`Failed to load website settings: ${error?.message}`);
    }
    return mapSettings(data as Record<string, unknown>);
  }

  const db = getSqliteDb();
  const row = db
    .prepare("SELECT * FROM website_settings WHERE site_key = 'default'")
    .get() as Record<string, unknown>;
  return mapSettings(row);
}

export async function updateWebsiteSettings(
  patch: Partial<WebsiteSettings>
): Promise<WebsiteSettings> {
  const now = new Date().toISOString();
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { data, error } = await supabase
      .from("website_settings")
      .update({ ...patch, updated_at: now })
      .eq("site_key", "default")
      .select("*")
      .single();
    if (error || !data) throw new Error(error?.message || "Failed to update settings");
    return mapSettings(data as Record<string, unknown>);
  }

  const db = getSqliteDb();
  const current = await getWebsiteSettings();
  const merged = { ...current, ...patch, updated_at: now };

  db.prepare(`
    UPDATE website_settings SET
      company_name = ?, company_tagline = ?, founder_name = ?, founder_qualification = ?,
      founder_profession = ?, experience_years_label = ?, journey_start_year = ?,
      address_line = ?, city = ?, state = ?, postal_code = ?, country = ?,
      phone_primary = ?, phone_secondary = ?, email_official = ?,
      facebook_url = ?, instagram_url = ?, twitter_url = ?,
      logo_url = ?, logo_transparent_url = ?, favicon_url = ?,
      hero_eyebrow = ?, hero_headline_prefix = ?, hero_headline_accent = ?,
      hero_headline_suffix = ?, hero_description = ?, hero_credibility_line = ?,
      hero_primary_cta_label = ?, hero_secondary_cta_label = ?, hero_image_url = ?,
      founder_photo_url = ?, founder_photo_approved = ?,
      show_case_studies = ?, show_testimonials = ?, show_products_on_home = ?,
      show_courses_on_home = ?, notification_email = ?, email_notifications_enabled = ?,
      default_seo_title = ?, default_seo_description = ?, updated_at = ?
    WHERE site_key = 'default'
  `).run(
    merged.company_name,
    merged.company_tagline,
    merged.founder_name,
    merged.founder_qualification,
    merged.founder_profession,
    merged.experience_years_label,
    merged.journey_start_year,
    merged.address_line,
    merged.city,
    merged.state,
    merged.postal_code,
    merged.country,
    merged.phone_primary,
    merged.phone_secondary,
    merged.email_official,
    merged.facebook_url,
    merged.instagram_url,
    merged.twitter_url,
    merged.logo_url,
    merged.logo_transparent_url,
    merged.favicon_url,
    merged.hero_eyebrow,
    merged.hero_headline_prefix,
    merged.hero_headline_accent,
    merged.hero_headline_suffix,
    merged.hero_description,
    merged.hero_credibility_line,
    merged.hero_primary_cta_label,
    merged.hero_secondary_cta_label,
    merged.hero_image_url,
    merged.founder_photo_url,
    merged.founder_photo_approved ? 1 : 0,
    merged.show_case_studies ? 1 : 0,
    merged.show_testimonials ? 1 : 0,
    merged.show_products_on_home ? 1 : 0,
    merged.show_courses_on_home ? 1 : 0,
    merged.notification_email,
    merged.email_notifications_enabled ? 1 : 0,
    merged.default_seo_title,
    merged.default_seo_description,
    now
  );

  return getWebsiteSettings();
}

export async function listServices(includeDrafts = false): Promise<ServiceRecord[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    let query = supabase
      .from("services")
      .select("*, service_subcategories(*)")
      .order("sort_order", { ascending: true });
    if (!includeDrafts) {
      query = query.eq("status", "published");
    }
    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return (data ?? []).map((item: Record<string, unknown>) => ({
      ...(item as unknown as ServiceRecord),
      subcategories: ((item.service_subcategories as ServiceSubcategory[]) ?? [])
        .filter((s) => includeDrafts || s.status === "published")
        .sort((a, b) => a.sort_order - b.sort_order),
    }));
  }

  const db = getSqliteDb();
  const rows = db
    .prepare(
      includeDrafts
        ? "SELECT * FROM services ORDER BY sort_order ASC, created_at ASC"
        : "SELECT * FROM services WHERE status = 'published' ORDER BY sort_order ASC, created_at ASC"
    )
    .all() as Record<string, unknown>[];

  const subRows = db
    .prepare(
      includeDrafts
        ? "SELECT * FROM service_subcategories ORDER BY sort_order ASC"
        : "SELECT * FROM service_subcategories WHERE status = 'published' ORDER BY sort_order ASC"
    )
    .all() as Record<string, unknown>[];

  return rows.map((r) => ({
    id: String(r.id),
    number_label: String(r.number_label),
    slug: String(r.slug),
    title: String(r.title),
    short_description: String(r.short_description),
    overview: String(r.overview),
    intended_audience: r.intended_audience ? String(r.intended_audience) : null,
    consultation_scope: r.consultation_scope ? String(r.consultation_scope) : null,
    approach_notes: r.approach_notes ? String(r.approach_notes) : null,
    image_url: String(r.image_url),
    sort_order: Number(r.sort_order),
    is_featured: toBool(r.is_featured),
    status: r.status as PublicationStatus,
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
    subcategories: subRows
      .filter((s) => String(s.service_id) === String(r.id))
      .map((s) => ({
        id: String(s.id),
        service_id: String(s.service_id),
        title: String(s.title),
        slug: String(s.slug),
        description: s.description ? String(s.description) : null,
        sort_order: Number(s.sort_order),
        status: s.status as PublicationStatus,
        created_at: String(s.created_at),
        updated_at: String(s.updated_at),
      })),
  }));
}

export async function getServiceBySlug(
  slug: string,
  includeDrafts = false
): Promise<ServiceRecord | null> {
  const all = await listServices(includeDrafts);
  return all.find((s) => s.slug === slug) ?? null;
}

export async function upsertService(
  input: Omit<ServiceRecord, "id" | "created_at" | "updated_at" | "subcategories"> & {
    id?: string;
  }
): Promise<ServiceRecord> {
  const now = new Date().toISOString();
  const id = input.id || crypto.randomUUID();
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { data, error } = await supabase
      .from("services")
      .upsert({
        id,
        number_label: input.number_label,
        slug: input.slug,
        title: input.title,
        short_description: input.short_description,
        overview: input.overview,
        intended_audience: input.intended_audience,
        consultation_scope: input.consultation_scope,
        approach_notes: input.approach_notes,
        image_url: input.image_url,
        sort_order: input.sort_order,
        is_featured: input.is_featured,
        status: input.status,
      })
      .select("*")
      .single();
    if (error || !data) throw new Error(error?.message || "Failed to save service");
    return data as ServiceRecord;
  }

  const db = getSqliteDb();
  const exists = db.prepare("SELECT id FROM services WHERE id = ?").get(id);
  if (exists) {
    db.prepare(`
      UPDATE services SET
        number_label = ?, slug = ?, title = ?, short_description = ?, overview = ?,
        intended_audience = ?, consultation_scope = ?, approach_notes = ?, image_url = ?,
        sort_order = ?, is_featured = ?, status = ?, updated_at = ?
      WHERE id = ?
    `).run(
      input.number_label,
      input.slug,
      input.title,
      input.short_description,
      input.overview,
      input.intended_audience ?? null,
      input.consultation_scope ?? null,
      input.approach_notes ?? null,
      input.image_url,
      input.sort_order,
      input.is_featured ? 1 : 0,
      input.status,
      now,
      id
    );
  } else {
    db.prepare(`
      INSERT INTO services (
        id, number_label, slug, title, short_description, overview,
        intended_audience, consultation_scope, approach_notes, image_url,
        sort_order, is_featured, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      input.number_label,
      input.slug,
      input.title,
      input.short_description,
      input.overview,
      input.intended_audience ?? null,
      input.consultation_scope ?? null,
      input.approach_notes ?? null,
      input.image_url,
      input.sort_order,
      input.is_featured ? 1 : 0,
      input.status,
      now,
      now
    );
  }
  const saved = await getServiceBySlug(input.slug, true);
  if (!saved) throw new Error("Failed to read back saved service");
  return saved;
}

export async function deleteService(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase.from("services").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  getSqliteDb().prepare("DELETE FROM services WHERE id = ?").run(id);
}

export async function listPropertySegments(
  includeDrafts = false
): Promise<PropertySegment[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    let q = supabase.from("property_segments").select("*").order("sort_order", { ascending: true });
    if (!includeDrafts) q = q.eq("status", "published");
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    return (data ?? []) as PropertySegment[];
  }
  const rows = getSqliteDb()
    .prepare(
      includeDrafts
        ? "SELECT * FROM property_segments ORDER BY sort_order ASC"
        : "SELECT * FROM property_segments WHERE status = 'published' ORDER BY sort_order ASC"
    )
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    slug: String(r.slug),
    title: String(r.title),
    short_title: String(r.short_title),
    summary: String(r.summary),
    requirements_overview: String(r.requirements_overview),
    consultation_scope: String(r.consultation_scope),
    image_url: String(r.image_url),
    sort_order: Number(r.sort_order),
    status: r.status as PublicationStatus,
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  }));
}

export async function getPropertySegmentBySlug(
  slug: string,
  includeDrafts = false
): Promise<PropertySegment | null> {
  const list = await listPropertySegments(includeDrafts);
  return list.find((p) => p.slug === slug) ?? null;
}

export async function listProductCategories(
  includeDrafts = false
): Promise<ProductCategory[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    let q = supabase.from("product_categories").select("*").order("sort_order", { ascending: true });
    if (!includeDrafts) q = q.eq("status", "published");
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    return (data ?? []) as ProductCategory[];
  }
  const rows = getSqliteDb()
    .prepare(
      includeDrafts
        ? "SELECT * FROM product_categories ORDER BY sort_order ASC"
        : "SELECT * FROM product_categories WHERE status = 'published' ORDER BY sort_order ASC"
    )
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    slug: String(r.slug),
    name: String(r.name),
    description: r.description ? String(r.description) : null,
    sort_order: Number(r.sort_order),
    status: r.status as PublicationStatus,
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  }));
}

export async function upsertProductCategory(input: {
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
    const { error } = await supabase.from("product_categories").upsert({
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
  const exists = db.prepare("SELECT id FROM product_categories WHERE id = ?").get(id);
  if (exists) {
    db.prepare(
      "UPDATE product_categories SET slug = ?, name = ?, description = ?, sort_order = ?, status = ?, updated_at = ? WHERE id = ?"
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
      "INSERT INTO product_categories (id, slug, name, description, sort_order, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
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

export async function listProducts(options?: {
  includeDrafts?: boolean;
  categorySlug?: string;
  search?: string;
}): Promise<ProductRecord[]> {
  const includeDrafts = options?.includeDrafts ?? false;
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    let q = supabase
      .from("products")
      .select("*, product_categories(name, slug)")
      .order("created_at", { ascending: false });
    if (!includeDrafts) q = q.eq("status", "published");
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    let items = (data ?? []).map((row: Record<string, unknown>) => {
      const cat = row.product_categories as { name?: string; slug?: string } | null;
      return {
        ...(row as unknown as ProductRecord),
        category_name: cat?.name,
        category_slug: cat?.slug,
        gallery_urls: Array.isArray(row.gallery_urls) ? (row.gallery_urls as string[]) : [],
      };
    });
    if (options?.categorySlug) {
      items = items.filter((p) => p.category_slug === options.categorySlug);
    }
    if (options?.search) {
      const term = options.search.toLowerCase();
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.short_description.toLowerCase().includes(term)
      );
    }
    return items;
  }

  const db = getSqliteDb();
  const rows = db
    .prepare(
      `SELECT p.*, c.name as category_name, c.slug as category_slug
       FROM products p
       LEFT JOIN product_categories c ON p.category_id = c.id
       ${includeDrafts ? "" : "WHERE p.status = 'published'"}
       ORDER BY p.is_featured DESC, p.created_at DESC`
    )
    .all() as Record<string, unknown>[];

  let items = rows.map((r) => ({
    id: String(r.id),
    category_id: r.category_id ? String(r.category_id) : null,
    category_name: r.category_name ? String(r.category_name) : undefined,
    category_slug: r.category_slug ? String(r.category_slug) : undefined,
    slug: String(r.slug),
    name: String(r.name),
    short_description: String(r.short_description),
    full_description: String(r.full_description),
    usage_guidance: r.usage_guidance ? String(r.usage_guidance) : null,
    material_details: r.material_details ? String(r.material_details) : null,
    image_url: String(r.image_url),
    gallery_urls: JSON.parse(String(r.gallery_urls || "[]")) as string[],
    optional_price: r.optional_price !== null && r.optional_price !== undefined ? Number(r.optional_price) : null,
    show_price: toBool(r.show_price),
    is_featured: toBool(r.is_featured),
    status: r.status as PublicationStatus,
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  }));

  if (options?.categorySlug) {
    items = items.filter((p) => p.category_slug === options.categorySlug);
  }
  if (options?.search) {
    const term = options.search.toLowerCase();
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.short_description.toLowerCase().includes(term)
    );
  }
  return items;
}

export async function getProductBySlug(
  slug: string,
  includeDrafts = false
): Promise<ProductRecord | null> {
  const all = await listProducts({ includeDrafts });
  return all.find((p) => p.slug === slug) ?? null;
}

export async function upsertProduct(
  input: Omit<
    ProductRecord,
    "id" | "created_at" | "updated_at" | "category_name" | "category_slug" | "gallery_urls"
  > & { id?: string; gallery_urls?: string[] }
): Promise<void> {
  const now = new Date().toISOString();
  const id = input.id || crypto.randomUUID();
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase.from("products").upsert({
      id,
      category_id: input.category_id || null,
      slug: input.slug,
      name: input.name,
      short_description: input.short_description,
      full_description: input.full_description,
      usage_guidance: input.usage_guidance ?? null,
      material_details: input.material_details ?? null,
      image_url: input.image_url,
      gallery_urls: input.gallery_urls ?? [],
      optional_price: input.optional_price ?? null,
      show_price: input.show_price,
      is_featured: input.is_featured,
      status: input.status,
    });
    if (error) throw new Error(error.message);
    return;
  }

  const db = getSqliteDb();
  const exists = db.prepare("SELECT id FROM products WHERE id = ?").get(id);
  if (exists) {
    db.prepare(`
      UPDATE products SET
        category_id = ?, slug = ?, name = ?, short_description = ?, full_description = ?,
        usage_guidance = ?, material_details = ?, image_url = ?, gallery_urls = ?,
        optional_price = ?, show_price = ?, is_featured = ?, status = ?, updated_at = ?
      WHERE id = ?
    `).run(
      input.category_id || null,
      input.slug,
      input.name,
      input.short_description,
      input.full_description,
      input.usage_guidance ?? null,
      input.material_details ?? null,
      input.image_url,
      JSON.stringify(input.gallery_urls ?? []),
      input.optional_price ?? null,
      input.show_price ? 1 : 0,
      input.is_featured ? 1 : 0,
      input.status,
      now,
      id
    );
  } else {
    db.prepare(`
      INSERT INTO products (
        id, category_id, slug, name, short_description, full_description,
        usage_guidance, material_details, image_url, gallery_urls,
        optional_price, show_price, is_featured, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      input.category_id || null,
      input.slug,
      input.name,
      input.short_description,
      input.full_description,
      input.usage_guidance ?? null,
      input.material_details ?? null,
      input.image_url,
      JSON.stringify(input.gallery_urls ?? []),
      input.optional_price ?? null,
      input.show_price ? 1 : 0,
      input.is_featured ? 1 : 0,
      input.status,
      now,
      now
    );
  }
}

export async function deleteProduct(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  getSqliteDb().prepare("DELETE FROM products WHERE id = ?").run(id);
}

export async function listCourses(includeDrafts = false): Promise<CourseRecord[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    let q = supabase.from("courses").select("*").order("created_at", { ascending: true });
    if (!includeDrafts) q = q.eq("status", "published");
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    return (data ?? []) as CourseRecord[];
  }
  const rows = getSqliteDb()
    .prepare(
      includeDrafts
        ? "SELECT * FROM courses ORDER BY created_at ASC"
        : "SELECT * FROM courses WHERE status = 'published' ORDER BY created_at ASC"
    )
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    slug: String(r.slug),
    title: String(r.title),
    short_description: String(r.short_description),
    curriculum_overview: String(r.curriculum_overview),
    mode_of_learning: r.mode_of_learning ? String(r.mode_of_learning) : null,
    duration: r.duration ? String(r.duration) : null,
    approved_schedule: r.approved_schedule ? String(r.approved_schedule) : null,
    approved_fee: r.approved_fee ? String(r.approved_fee) : null,
    show_schedule: toBool(r.show_schedule),
    show_fee: toBool(r.show_fee),
    image_url: String(r.image_url),
    is_featured: toBool(r.is_featured),
    status: r.status as PublicationStatus,
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  }));
}

export async function getCourseBySlug(
  slug: string,
  includeDrafts = false
): Promise<CourseRecord | null> {
  const all = await listCourses(includeDrafts);
  return all.find((c) => c.slug === slug) ?? null;
}

export async function upsertCourse(
  input: Omit<CourseRecord, "id" | "created_at" | "updated_at"> & { id?: string }
): Promise<void> {
  const now = new Date().toISOString();
  const id = input.id || crypto.randomUUID();
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase.from("courses").upsert({
      id,
      slug: input.slug,
      title: input.title,
      short_description: input.short_description,
      curriculum_overview: input.curriculum_overview,
      mode_of_learning: input.mode_of_learning ?? null,
      duration: input.duration ?? null,
      approved_schedule: input.approved_schedule ?? null,
      approved_fee: input.approved_fee ?? null,
      show_schedule: input.show_schedule,
      show_fee: input.show_fee,
      image_url: input.image_url,
      is_featured: input.is_featured,
      status: input.status,
    });
    if (error) throw new Error(error.message);
    return;
  }
  const db = getSqliteDb();
  const exists = db.prepare("SELECT id FROM courses WHERE id = ?").get(id);
  if (exists) {
    db.prepare(`
      UPDATE courses SET
        slug = ?, title = ?, short_description = ?, curriculum_overview = ?,
        mode_of_learning = ?, duration = ?, approved_schedule = ?, approved_fee = ?,
        show_schedule = ?, show_fee = ?, image_url = ?, is_featured = ?, status = ?, updated_at = ?
      WHERE id = ?
    `).run(
      input.slug,
      input.title,
      input.short_description,
      input.curriculum_overview,
      input.mode_of_learning ?? null,
      input.duration ?? null,
      input.approved_schedule ?? null,
      input.approved_fee ?? null,
      input.show_schedule ? 1 : 0,
      input.show_fee ? 1 : 0,
      input.image_url,
      input.is_featured ? 1 : 0,
      input.status,
      now,
      id
    );
  } else {
    db.prepare(`
      INSERT INTO courses (
        id, slug, title, short_description, curriculum_overview,
        mode_of_learning, duration, approved_schedule, approved_fee,
        show_schedule, show_fee, image_url, is_featured, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      input.slug,
      input.title,
      input.short_description,
      input.curriculum_overview,
      input.mode_of_learning ?? null,
      input.duration ?? null,
      input.approved_schedule ?? null,
      input.approved_fee ?? null,
      input.show_schedule ? 1 : 0,
      input.show_fee ? 1 : 0,
      input.image_url,
      input.is_featured ? 1 : 0,
      input.status,
      now,
      now
    );
  }
}

export async function deleteCourse(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase.from("courses").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  getSqliteDb().prepare("DELETE FROM courses WHERE id = ?").run(id);
}

export async function listArticleCategories(
  includeDrafts = false
): Promise<ArticleCategory[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    let q = supabase.from("article_categories").select("*").order("sort_order", { ascending: true });
    if (!includeDrafts) q = q.eq("status", "published");
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    return (data ?? []) as ArticleCategory[];
  }
  const rows = getSqliteDb()
    .prepare(
      includeDrafts
        ? "SELECT * FROM article_categories ORDER BY sort_order ASC"
        : "SELECT * FROM article_categories WHERE status = 'published' ORDER BY sort_order ASC"
    )
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    slug: String(r.slug),
    name: String(r.name),
    description: r.description ? String(r.description) : null,
    sort_order: Number(r.sort_order),
    status: r.status as PublicationStatus,
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  }));
}

export async function listArticles(options?: {
  includeDrafts?: boolean;
  categorySlug?: string;
  search?: string;
  limit?: number;
}): Promise<ArticleRecord[]> {
  const includeDrafts = options?.includeDrafts ?? false;
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    let q = supabase
      .from("articles")
      .select("*, article_categories(name, slug)")
      .order("published_at", { ascending: false, nullsFirst: false });
    if (!includeDrafts) q = q.eq("status", "published");
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    let items = (data ?? []).map((row: Record<string, unknown>) => {
      const cat = row.article_categories as { name?: string; slug?: string } | null;
      return {
        ...(row as unknown as ArticleRecord),
        category_name: cat?.name,
        category_slug: cat?.slug,
      };
    });
    if (options?.categorySlug) {
      items = items.filter((a) => a.category_slug === options.categorySlug);
    }
    if (options?.search) {
      const term = options.search.toLowerCase();
      items = items.filter(
        (a) =>
          a.title.toLowerCase().includes(term) || a.excerpt.toLowerCase().includes(term)
      );
    }
    if (options?.limit) {
      items = items.slice(0, options.limit);
    }
    return items;
  }

  const rows = getSqliteDb()
    .prepare(
      `SELECT a.*, c.name as category_name, c.slug as category_slug
       FROM articles a
       LEFT JOIN article_categories c ON a.category_id = c.id
       ${includeDrafts ? "" : "WHERE a.status = 'published'"}
       ORDER BY COALESCE(a.published_at, a.created_at) DESC`
    )
    .all() as Record<string, unknown>[];

  let items: ArticleRecord[] = rows.map((r) => ({
    id: String(r.id),
    category_id: r.category_id ? String(r.category_id) : null,
    category_name: r.category_name ? String(r.category_name) : undefined,
    category_slug: r.category_slug ? String(r.category_slug) : undefined,
    slug: String(r.slug),
    title: String(r.title),
    excerpt: String(r.excerpt),
    content: String(r.content),
    cover_image_url: String(r.cover_image_url),
    author_name: String(r.author_name),
    reading_time_minutes: Number(r.reading_time_minutes),
    published_at: r.published_at ? String(r.published_at) : null,
    status: r.status as PublicationStatus,
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  }));

  if (options?.categorySlug) {
    items = items.filter((a) => a.category_slug === options.categorySlug);
  }
  if (options?.search) {
    const term = options.search.toLowerCase();
    items = items.filter(
      (a) =>
        a.title.toLowerCase().includes(term) || a.excerpt.toLowerCase().includes(term)
    );
  }
  if (options?.limit) {
    items = items.slice(0, options.limit);
  }
  return items;
}

export async function getArticleBySlug(
  slug: string,
  includeDrafts = false
): Promise<ArticleRecord | null> {
  const all = await listArticles({ includeDrafts });
  return all.find((a) => a.slug === slug) ?? null;
}

export async function upsertArticle(input: {
  id?: string;
  category_id?: string | null;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  cover_image_url: string;
  author_name: string;
  reading_time_minutes: number;
  status: PublicationStatus;
}): Promise<void> {
  const now = new Date().toISOString();
  const id = input.id || crypto.randomUUID();
  const publishedAt = input.status === "published" ? now : null;
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase.from("articles").upsert({
      id,
      category_id: input.category_id || null,
      slug: input.slug,
      title: input.title,
      excerpt: input.excerpt,
      content: input.content,
      cover_image_url: input.cover_image_url,
      author_name: input.author_name,
      reading_time_minutes: input.reading_time_minutes,
      published_at: publishedAt,
      status: input.status,
    });
    if (error) throw new Error(error.message);
    return;
  }

  const db = getSqliteDb();
  const exists = db
    .prepare("SELECT id, published_at FROM articles WHERE id = ?")
    .get(id) as { id: string; published_at: string | null } | undefined;
  if (exists) {
    db.prepare(`
      UPDATE articles SET
        category_id = ?, slug = ?, title = ?, excerpt = ?, content = ?,
        cover_image_url = ?, author_name = ?, reading_time_minutes = ?,
        published_at = ?, status = ?, updated_at = ?
      WHERE id = ?
    `).run(
      input.category_id || null,
      input.slug,
      input.title,
      input.excerpt,
      input.content,
      input.cover_image_url,
      input.author_name,
      input.reading_time_minutes,
      exists.published_at || publishedAt,
      input.status,
      now,
      id
    );
  } else {
    db.prepare(`
      INSERT INTO articles (
        id, category_id, slug, title, excerpt, content, cover_image_url,
        author_name, reading_time_minutes, published_at, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      input.category_id || null,
      input.slug,
      input.title,
      input.excerpt,
      input.content,
      input.cover_image_url,
      input.author_name,
      input.reading_time_minutes,
      publishedAt,
      input.status,
      now,
      now
    );
  }
}

export async function deleteArticle(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase.from("articles").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  getSqliteDb().prepare("DELETE FROM articles WHERE id = ?").run(id);
}

export async function listCaseStudies(
  includeUnapproved = false
): Promise<CaseStudyRecord[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    let q = supabase.from("case_studies").select("*").order("created_at", { ascending: false });
    if (!includeUnapproved) {
      q = q.eq("status", "published").eq("client_approved", true);
    }
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    return (data ?? []) as CaseStudyRecord[];
  }
  const rows = getSqliteDb()
    .prepare(
      includeUnapproved
        ? "SELECT * FROM case_studies ORDER BY created_at DESC"
        : "SELECT * FROM case_studies WHERE status = 'published' AND client_approved = 1 ORDER BY created_at DESC"
    )
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    slug: String(r.slug),
    title: String(r.title),
    property_segment: String(r.property_segment),
    location: r.location ? String(r.location) : null,
    summary: String(r.summary),
    challenge: String(r.challenge),
    consultation_approach: String(r.consultation_approach),
    remedies_applied: String(r.remedies_applied),
    cover_image_url: r.cover_image_url ? String(r.cover_image_url) : null,
    client_approved: toBool(r.client_approved),
    status: r.status as PublicationStatus,
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  }));
}

export async function getCaseStudyBySlug(
  slug: string,
  includeUnapproved = false
): Promise<CaseStudyRecord | null> {
  const list = await listCaseStudies(includeUnapproved);
  return list.find((c) => c.slug === slug) ?? null;
}

export async function upsertCaseStudy(
  input: Omit<CaseStudyRecord, "id" | "created_at" | "updated_at"> & { id?: string }
): Promise<void> {
  const now = new Date().toISOString();
  const id = input.id || crypto.randomUUID();
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase.from("case_studies").upsert({ id, ...input });
    if (error) throw new Error(error.message);
    return;
  }
  const db = getSqliteDb();
  const exists = db.prepare("SELECT id FROM case_studies WHERE id = ?").get(id);
  if (exists) {
    db.prepare(`
      UPDATE case_studies SET
        slug = ?, title = ?, property_segment = ?, location = ?, summary = ?,
        challenge = ?, consultation_approach = ?, remedies_applied = ?,
        cover_image_url = ?, client_approved = ?, status = ?, updated_at = ?
      WHERE id = ?
    `).run(
      input.slug,
      input.title,
      input.property_segment,
      input.location ?? null,
      input.summary,
      input.challenge,
      input.consultation_approach,
      input.remedies_applied,
      input.cover_image_url ?? null,
      input.client_approved ? 1 : 0,
      input.status,
      now,
      id
    );
  } else {
    db.prepare(`
      INSERT INTO case_studies (
        id, slug, title, property_segment, location, summary, challenge,
        consultation_approach, remedies_applied, cover_image_url, client_approved,
        status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      input.slug,
      input.title,
      input.property_segment,
      input.location ?? null,
      input.summary,
      input.challenge,
      input.consultation_approach,
      input.remedies_applied,
      input.cover_image_url ?? null,
      input.client_approved ? 1 : 0,
      input.status,
      now,
      now
    );
  }
}

export async function listTestimonials(
  includeUnapproved = false
): Promise<TestimonialRecord[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    let q = supabase.from("testimonials").select("*").order("created_at", { ascending: false });
    if (!includeUnapproved) {
      q = q.eq("status", "published").eq("client_approved", true);
    }
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    return (data ?? []) as TestimonialRecord[];
  }
  const rows = getSqliteDb()
    .prepare(
      includeUnapproved
        ? "SELECT * FROM testimonials ORDER BY created_at DESC"
        : "SELECT * FROM testimonials WHERE status = 'published' AND client_approved = 1 ORDER BY created_at DESC"
    )
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    client_name: String(r.client_name),
    city: r.city ? String(r.city) : null,
    property_type: r.property_type ? String(r.property_type) : null,
    quote: String(r.quote),
    client_approved: toBool(r.client_approved),
    status: r.status as PublicationStatus,
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  }));
}

export async function upsertTestimonial(
  input: Omit<TestimonialRecord, "id" | "created_at" | "updated_at"> & { id?: string }
): Promise<void> {
  const now = new Date().toISOString();
  const id = input.id || crypto.randomUUID();
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase.from("testimonials").upsert({ id, ...input });
    if (error) throw new Error(error.message);
    return;
  }
  const db = getSqliteDb();
  const exists = db.prepare("SELECT id FROM testimonials WHERE id = ?").get(id);
  if (exists) {
    db.prepare(
      "UPDATE testimonials SET client_name = ?, city = ?, property_type = ?, quote = ?, client_approved = ?, status = ?, updated_at = ? WHERE id = ?"
    ).run(
      input.client_name,
      input.city ?? null,
      input.property_type ?? null,
      input.quote,
      input.client_approved ? 1 : 0,
      input.status,
      now,
      id
    );
  } else {
    db.prepare(
      "INSERT INTO testimonials (id, client_name, city, property_type, quote, client_approved, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
    ).run(
      id,
      input.client_name,
      input.city ?? null,
      input.property_type ?? null,
      input.quote,
      input.client_approved ? 1 : 0,
      input.status,
      now,
      now
    );
  }
}

export async function listFaqs(includeDrafts = false): Promise<FaqRecord[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    let q = supabase.from("faqs").select("*").order("sort_order", { ascending: true });
    if (!includeDrafts) q = q.eq("status", "published");
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    return (data ?? []) as FaqRecord[];
  }
  const rows = getSqliteDb()
    .prepare(
      includeDrafts
        ? "SELECT * FROM faqs ORDER BY sort_order ASC"
        : "SELECT * FROM faqs WHERE status = 'published' ORDER BY sort_order ASC"
    )
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    question: String(r.question),
    answer: String(r.answer),
    category: String(r.category),
    sort_order: Number(r.sort_order),
    is_featured_home: toBool(r.is_featured_home),
    status: r.status as PublicationStatus,
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  }));
}

export async function upsertFaq(
  input: Omit<FaqRecord, "id" | "created_at" | "updated_at"> & { id?: string }
): Promise<void> {
  const now = new Date().toISOString();
  const id = input.id || crypto.randomUUID();
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase.from("faqs").upsert({ id, ...input });
    if (error) throw new Error(error.message);
    return;
  }
  const db = getSqliteDb();
  const exists = db.prepare("SELECT id FROM faqs WHERE id = ?").get(id);
  if (exists) {
    db.prepare(
      "UPDATE faqs SET question = ?, answer = ?, category = ?, sort_order = ?, is_featured_home = ?, status = ?, updated_at = ? WHERE id = ?"
    ).run(
      input.question,
      input.answer,
      input.category,
      input.sort_order,
      input.is_featured_home ? 1 : 0,
      input.status,
      now,
      id
    );
  } else {
    db.prepare(
      "INSERT INTO faqs (id, question, answer, category, sort_order, is_featured_home, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
    ).run(
      id,
      input.question,
      input.answer,
      input.category,
      input.sort_order,
      input.is_featured_home ? 1 : 0,
      input.status,
      now,
      now
    );
  }
}

export async function deleteFaq(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase.from("faqs").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  getSqliteDb().prepare("DELETE FROM faqs WHERE id = ?").run(id);
}

export async function createConsultation(input: {
  reference_code: string;
  full_name: string;
  mobile_number: string;
  email: string | null;
  city: string;
  property_type: string;
  required_service: string;
  description: string;
  preferred_date: string | null;
  preferred_mode: string | null;
  source_page: string;
  ip_hash: string;
  attachments?: Array<{
    attachment_kind: "floor_plan" | "property_photo" | "other";
    file_name: string;
    storage_path: string;
    mime_type: string;
    file_size_bytes: number;
  }>;
}): Promise<ConsultationRecord> {
  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { data, error } = await supabase
      .from("consultations")
      .insert({
        id,
        reference_code: input.reference_code,
        full_name: input.full_name,
        mobile_number: input.mobile_number,
        email: input.email,
        city: input.city,
        property_type: input.property_type,
        required_service: input.required_service,
        description: input.description,
        preferred_date: input.preferred_date || null,
        preferred_mode: input.preferred_mode || null,
        privacy_consent: true,
        status: "New",
        source_page: input.source_page,
        ip_hash: input.ip_hash,
      })
      .select("*")
      .single();
    if (error || !data) throw new Error(error?.message || "Failed to save consultation");

    await supabase.from("consultation_status_history").insert({
      consultation_id: id,
      previous_status: null,
      new_status: "New",
      note: "Consultation enquiry submitted via website",
    });

    if (input.attachments?.length) {
      await supabase.from("consultation_attachments").insert(
        input.attachments.map((att) => ({
          consultation_id: id,
          ...att,
        }))
      );
    }

    return data as ConsultationRecord;
  }

  const db = getSqliteDb();
  db.prepare(`
    INSERT INTO consultations (
      id, reference_code, full_name, mobile_number, email, city, property_type,
      required_service, description, preferred_date, preferred_mode, privacy_consent,
      status, source_page, ip_hash, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'New', ?, ?, ?, ?)
  `).run(
    id,
    input.reference_code,
    input.full_name,
    input.mobile_number,
    input.email,
    input.city,
    input.property_type,
    input.required_service,
    input.description,
    input.preferred_date || null,
    input.preferred_mode || null,
    input.source_page,
    input.ip_hash,
    now,
    now
  );

  db.prepare(`
    INSERT INTO consultation_status_history (id, consultation_id, previous_status, new_status, note, created_at)
    VALUES (?, ?, NULL, 'New', 'Consultation enquiry submitted via website', ?)
  `).run(crypto.randomUUID(), id, now);

  if (input.attachments?.length) {
    const insAtt = db.prepare(`
      INSERT INTO consultation_attachments (
        id, consultation_id, attachment_kind, file_name, storage_path, mime_type, file_size_bytes, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const att of input.attachments) {
      insAtt.run(
        crypto.randomUUID(),
        id,
        att.attachment_kind,
        att.file_name,
        att.storage_path,
        att.mime_type,
        att.file_size_bytes,
        now
      );
    }
  }

  return {
    id,
    reference_code: input.reference_code,
    full_name: input.full_name,
    mobile_number: input.mobile_number,
    email: input.email,
    city: input.city,
    property_type: input.property_type,
    required_service: input.required_service,
    description: input.description,
    preferred_date: input.preferred_date,
    preferred_mode: input.preferred_mode,
    privacy_consent: true,
    status: "New",
    scheduled_for: null,
    follow_up_date: null,
    source_page: input.source_page,
    created_at: now,
    updated_at: now,
  };
}

export async function listConsultations(filters?: {
  status?: string;
  search?: string;
}): Promise<ConsultationRecord[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    let q = supabase.from("consultations").select("*").order("created_at", { ascending: false });
    if (filters?.status && filters.status !== "All") q = q.eq("status", filters.status);
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    let rows = (data ?? []) as ConsultationRecord[];
    if (filters?.search) {
      const term = filters.search.toLowerCase();
      rows = rows.filter(
        (c) =>
          c.full_name.toLowerCase().includes(term) ||
          c.reference_code.toLowerCase().includes(term) ||
          c.mobile_number.includes(term) ||
          c.city.toLowerCase().includes(term)
      );
    }
    return rows;
  }

  const rows = getSqliteDb()
    .prepare("SELECT * FROM consultations ORDER BY created_at DESC")
    .all() as Record<string, unknown>[];

  let items: ConsultationRecord[] = rows.map((r) => ({
    id: String(r.id),
    reference_code: String(r.reference_code),
    full_name: String(r.full_name),
    mobile_number: String(r.mobile_number),
    email: r.email ? String(r.email) : null,
    city: String(r.city),
    property_type: String(r.property_type),
    required_service: String(r.required_service),
    description: String(r.description),
    preferred_date: r.preferred_date ? String(r.preferred_date) : null,
    preferred_mode: r.preferred_mode ? String(r.preferred_mode) : null,
    privacy_consent: toBool(r.privacy_consent),
    status: r.status as ConsultationStatus,
    scheduled_for: r.scheduled_for ? String(r.scheduled_for) : null,
    follow_up_date: r.follow_up_date ? String(r.follow_up_date) : null,
    source_page: r.source_page ? String(r.source_page) : null,
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  }));

  if (filters?.status && filters.status !== "All") {
    items = items.filter((c) => c.status === filters.status);
  }
  if (filters?.search) {
    const term = filters.search.toLowerCase();
    items = items.filter(
      (c) =>
        c.full_name.toLowerCase().includes(term) ||
        c.reference_code.toLowerCase().includes(term) ||
        c.mobile_number.includes(term) ||
        c.city.toLowerCase().includes(term)
    );
  }
  return items;
}

export async function getConsultationDetail(id: string): Promise<{
  consultation: ConsultationRecord | null;
  attachments: ConsultationAttachment[];
  history: ConsultationStatusHistory[];
  notes: ConsultationNote[];
}> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const [{ data: c }, { data: atts }, { data: hist }, { data: notes }] =
      await Promise.all([
        supabase.from("consultations").select("*").eq("id", id).maybeSingle(),
        supabase.from("consultation_attachments").select("*").eq("consultation_id", id),
        supabase
          .from("consultation_status_history")
          .select("*")
          .eq("consultation_id", id)
          .order("created_at", { ascending: false }),
        supabase
          .from("consultation_notes")
          .select("*")
          .eq("consultation_id", id)
          .order("created_at", { ascending: false }),
      ]);
    return {
      consultation: (c as ConsultationRecord | null) ?? null,
      attachments: (atts as ConsultationAttachment[]) ?? [],
      history: (hist as ConsultationStatusHistory[]) ?? [],
      notes: (notes as ConsultationNote[]) ?? [],
    };
  }

  const db = getSqliteDb();
  const c = db.prepare("SELECT * FROM consultations WHERE id = ?").get(id) as
    | Record<string, unknown>
    | undefined;
  if (!c) {
    return { consultation: null, attachments: [], history: [], notes: [] };
  }
  const atts = db
    .prepare("SELECT * FROM consultation_attachments WHERE consultation_id = ?")
    .all(id) as unknown as ConsultationAttachment[];
  const hist = db
    .prepare(
      "SELECT * FROM consultation_status_history WHERE consultation_id = ? ORDER BY created_at DESC"
    )
    .all(id) as unknown as ConsultationStatusHistory[];
  const notes = db
    .prepare("SELECT * FROM consultation_notes WHERE consultation_id = ? ORDER BY created_at DESC")
    .all(id) as unknown as ConsultationNote[];

  return {
    consultation: {
      id: String(c.id),
      reference_code: String(c.reference_code),
      full_name: String(c.full_name),
      mobile_number: String(c.mobile_number),
      email: c.email ? String(c.email) : null,
      city: String(c.city),
      property_type: String(c.property_type),
      required_service: String(c.required_service),
      description: String(c.description),
      preferred_date: c.preferred_date ? String(c.preferred_date) : null,
      preferred_mode: c.preferred_mode ? String(c.preferred_mode) : null,
      privacy_consent: toBool(c.privacy_consent),
      status: c.status as ConsultationStatus,
      scheduled_for: c.scheduled_for ? String(c.scheduled_for) : null,
      follow_up_date: c.follow_up_date ? String(c.follow_up_date) : null,
      source_page: c.source_page ? String(c.source_page) : null,
      created_at: String(c.created_at),
      updated_at: String(c.updated_at),
    },
    attachments: atts,
    history: hist,
    notes,
  };
}

export async function updateConsultationWorkflow(params: {
  id: string;
  admin: AdminProfile;
  status?: ConsultationStatus;
  scheduled_for?: string | null;
  follow_up_date?: string | null;
  note?: string;
}): Promise<void> {
  const now = new Date().toISOString();
  const detail = await getConsultationDetail(params.id);
  if (!detail.consultation) throw new Error("Consultation not found");

  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const updatePayload: Record<string, unknown> = { updated_at: now };
    if (params.status) updatePayload.status = params.status;
    if (params.scheduled_for !== undefined) updatePayload.scheduled_for = params.scheduled_for;
    if (params.follow_up_date !== undefined) updatePayload.follow_up_date = params.follow_up_date;

    await supabase.from("consultations").update(updatePayload).eq("id", params.id);

    if (params.status && params.status !== detail.consultation.status) {
      await supabase.from("consultation_status_history").insert({
        consultation_id: params.id,
        previous_status: detail.consultation.status,
        new_status: params.status,
        changed_by: params.admin.id,
        note: params.note || `Updated to ${params.status}`,
      });
    }
    if (params.note) {
      await supabase.from("consultation_notes").insert({
        consultation_id: params.id,
        author_id: params.admin.id,
        author_name: params.admin.full_name,
        note: params.note,
      });
    }
    return;
  }

  const db = getSqliteDb();
  const nextStatus = params.status ?? detail.consultation.status;
  const nextScheduled =
    params.scheduled_for !== undefined
      ? params.scheduled_for
      : detail.consultation.scheduled_for;
  const nextFollowUp =
    params.follow_up_date !== undefined
      ? params.follow_up_date
      : detail.consultation.follow_up_date;

  db.prepare(
    "UPDATE consultations SET status = ?, scheduled_for = ?, follow_up_date = ?, updated_at = ? WHERE id = ?"
  ).run(nextStatus, nextScheduled, nextFollowUp, now, params.id);

  if (params.status && params.status !== detail.consultation.status) {
    db.prepare(`
      INSERT INTO consultation_status_history (id, consultation_id, previous_status, new_status, changed_by, note, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      crypto.randomUUID(),
      params.id,
      detail.consultation.status,
      params.status,
      params.admin.id,
      params.note || `Updated to ${params.status}`,
      now
    );
  }
  if (params.note) {
    db.prepare(`
      INSERT INTO consultation_notes (id, consultation_id, author_id, author_name, note, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(crypto.randomUUID(), params.id, params.admin.id, params.admin.full_name, params.note, now);
  }
}

export async function createProductEnquiry(input: {
  reference_code: string;
  product_id: string | null;
  product_name: string;
  full_name: string;
  mobile_number: string;
  email: string | null;
  city: string;
  quantity: number;
  message: string | null;
}): Promise<ProductEnquiryRecord> {
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { data, error } = await supabase
      .from("product_enquiries")
      .insert({
        id,
        ...input,
        privacy_consent: true,
        status: "New",
      })
      .select("*")
      .single();
    if (error || !data) throw new Error(error?.message || "Failed to save product enquiry");
    return data as ProductEnquiryRecord;
  }
  getSqliteDb()
    .prepare(`
      INSERT INTO product_enquiries (
        id, reference_code, product_id, product_name, full_name, mobile_number,
        email, city, quantity, message, privacy_consent, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'New', ?, ?)
    `)
    .run(
      id,
      input.reference_code,
      input.product_id,
      input.product_name,
      input.full_name,
      input.mobile_number,
      input.email,
      input.city,
      input.quantity,
      input.message,
      now,
      now
    );

  return {
    id,
    ...input,
    privacy_consent: true,
    status: "New",
    internal_notes: null,
    created_at: now,
    updated_at: now,
  };
}

export async function listProductEnquiries(): Promise<ProductEnquiryRecord[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { data, error } = await supabase
      .from("product_enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []) as ProductEnquiryRecord[];
  }
  return getSqliteDb()
    .prepare("SELECT * FROM product_enquiries ORDER BY created_at DESC")
    .all() as unknown as ProductEnquiryRecord[];
}

export async function createCourseEnquiry(input: {
  reference_code: string;
  course_id: string | null;
  course_title: string;
  full_name: string;
  mobile_number: string;
  email: string | null;
  city: string;
  background_notes: string | null;
}): Promise<CourseEnquiryRecord> {
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { data, error } = await supabase
      .from("course_enquiries")
      .insert({
        id,
        ...input,
        privacy_consent: true,
        status: "New",
      })
      .select("*")
      .single();
    if (error || !data) throw new Error(error?.message || "Failed to save course enquiry");
    return data as CourseEnquiryRecord;
  }
  getSqliteDb()
    .prepare(`
      INSERT INTO course_enquiries (
        id, reference_code, course_id, course_title, full_name, mobile_number,
        email, city, background_notes, privacy_consent, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'New', ?, ?)
    `)
    .run(
      id,
      input.reference_code,
      input.course_id,
      input.course_title,
      input.full_name,
      input.mobile_number,
      input.email,
      input.city,
      input.background_notes,
      now,
      now
    );

  return {
    id,
    ...input,
    privacy_consent: true,
    status: "New",
    internal_notes: null,
    created_at: now,
    updated_at: now,
  };
}

export async function listCourseEnquiries(): Promise<CourseEnquiryRecord[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { data, error } = await supabase
      .from("course_enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []) as CourseEnquiryRecord[];
  }
  return getSqliteDb()
    .prepare("SELECT * FROM course_enquiries ORDER BY created_at DESC")
    .all() as unknown as CourseEnquiryRecord[];
}

export async function listMediaAssets(): Promise<MediaAssetRecord[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { data, error } = await supabase
      .from("media_assets")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []) as MediaAssetRecord[];
  }
  const rows = getSqliteDb()
    .prepare("SELECT * FROM media_assets ORDER BY created_at DESC")
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    file_name: String(r.file_name),
    url: String(r.url),
    storage_path: r.storage_path ? String(r.storage_path) : null,
    mime_type: String(r.mime_type),
    file_size_bytes: Number(r.file_size_bytes),
    width: r.width !== null ? Number(r.width) : null,
    height: r.height !== null ? Number(r.height) : null,
    alt_text: String(r.alt_text),
    caption: r.caption ? String(r.caption) : null,
    folder: String(r.folder),
    is_client_approved: toBool(r.is_client_approved),
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  }));
}

export async function upsertMediaAsset(
  input: Omit<MediaAssetRecord, "id" | "created_at" | "updated_at"> & { id?: string }
): Promise<MediaAssetRecord> {
  const now = new Date().toISOString();
  const id = input.id || crypto.randomUUID();
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { data, error } = await supabase
      .from("media_assets")
      .upsert({ id, ...input })
      .select("*")
      .single();
    if (error || !data) throw new Error(error?.message || "Failed to save media");
    return data as MediaAssetRecord;
  }
  const db = getSqliteDb();
  const exists = db.prepare("SELECT id FROM media_assets WHERE id = ?").get(id);
  if (exists) {
    db.prepare(
      "UPDATE media_assets SET alt_text = ?, caption = ?, folder = ?, is_client_approved = ?, updated_at = ? WHERE id = ?"
    ).run(
      input.alt_text,
      input.caption ?? null,
      input.folder,
      input.is_client_approved ? 1 : 0,
      now,
      id
    );
  } else {
    db.prepare(`
      INSERT INTO media_assets (
        id, file_name, url, storage_path, mime_type, file_size_bytes, width, height,
        alt_text, caption, folder, is_client_approved, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      input.file_name,
      input.url,
      input.storage_path ?? null,
      input.mime_type,
      input.file_size_bytes,
      input.width ?? null,
      input.height ?? null,
      input.alt_text,
      input.caption ?? null,
      input.folder,
      input.is_client_approved ? 1 : 0,
      now,
      now
    );
  }
  return { id, ...input, created_at: now, updated_at: now };
}

export async function listSeoMetadata(): Promise<SeoMetadataRecord[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { data, error } = await supabase
      .from("seo_metadata")
      .select("*")
      .order("route_path", { ascending: true });
    if (error) throw new Error(error.message);
    return (data ?? []) as SeoMetadataRecord[];
  }
  const rows = getSqliteDb()
    .prepare("SELECT * FROM seo_metadata ORDER BY route_path ASC")
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    route_path: String(r.route_path),
    title: String(r.title),
    meta_description: String(r.meta_description),
    canonical_url: r.canonical_url ? String(r.canonical_url) : null,
    og_title: r.og_title ? String(r.og_title) : null,
    og_description: r.og_description ? String(r.og_description) : null,
    og_image_url: r.og_image_url ? String(r.og_image_url) : null,
    schema_type: r.schema_type ? String(r.schema_type) : null,
    noindex: toBool(r.noindex),
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  }));
}

export async function upsertSeoMetadata(input: {
  id?: string;
  route_path: string;
  title: string;
  meta_description: string;
  canonical_url?: string | null;
  og_title?: string | null;
  og_description?: string | null;
  schema_type?: string | null;
  noindex?: boolean;
}): Promise<void> {
  const now = new Date().toISOString();
  const id = input.id || crypto.randomUUID();
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase.from("seo_metadata").upsert(
      {
        id,
        route_path: input.route_path,
        title: input.title,
        meta_description: input.meta_description,
        canonical_url: input.canonical_url ?? null,
        og_title: input.og_title ?? null,
        og_description: input.og_description ?? null,
        schema_type: input.schema_type ?? null,
        noindex: input.noindex ?? false,
      },
      { onConflict: "route_path" }
    );
    if (error) throw new Error(error.message);
    return;
  }

  const db = getSqliteDb();
  const exists = db
    .prepare("SELECT id FROM seo_metadata WHERE route_path = ?")
    .get(input.route_path) as { id: string } | undefined;
  if (exists) {
    db.prepare(`
      UPDATE seo_metadata SET
        title = ?, meta_description = ?, canonical_url = ?, og_title = ?,
        og_description = ?, schema_type = ?, noindex = ?, updated_at = ?
      WHERE route_path = ?
    `).run(
      input.title,
      input.meta_description,
      input.canonical_url ?? null,
      input.og_title ?? null,
      input.og_description ?? null,
      input.schema_type ?? null,
      input.noindex ? 1 : 0,
      now,
      input.route_path
    );
  } else {
    db.prepare(`
      INSERT INTO seo_metadata (
        id, route_path, title, meta_description, canonical_url, og_title,
        og_description, schema_type, noindex, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      input.route_path,
      input.title,
      input.meta_description,
      input.canonical_url ?? null,
      input.og_title ?? null,
      input.og_description ?? null,
      input.schema_type ?? null,
      input.noindex ? 1 : 0,
      now,
      now
    );
  }
}

export async function listPages(): Promise<PageRecord[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { data, error } = await supabase.from("pages").select("*").order("slug");
    if (error) throw new Error(error.message);
    return (data ?? []) as PageRecord[];
  }
  const rows = getSqliteDb()
    .prepare("SELECT * FROM pages ORDER BY slug ASC")
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    slug: String(r.slug),
    title: String(r.title),
    subtitle: r.subtitle ? String(r.subtitle) : null,
    hero_image_url: r.hero_image_url ? String(r.hero_image_url) : null,
    content: JSON.parse(String(r.content || "{}")),
    status: r.status as PublicationStatus,
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  }));
}

export async function listPageSections(pageId?: string): Promise<PageSection[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    let q = supabase.from("page_sections").select("*").order("sort_order", { ascending: true });
    if (pageId) q = q.eq("page_id", pageId);
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    return (data ?? []) as PageSection[];
  }
  const rows = (
    pageId
      ? getSqliteDb()
          .prepare("SELECT * FROM page_sections WHERE page_id = ? ORDER BY sort_order ASC")
          .all(pageId)
      : getSqliteDb().prepare("SELECT * FROM page_sections ORDER BY sort_order ASC").all()
  ) as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    page_id: String(r.page_id),
    section_key: String(r.section_key),
    eyebrow: r.eyebrow ? String(r.eyebrow) : null,
    heading: r.heading ? String(r.heading) : null,
    subheading: r.subheading ? String(r.subheading) : null,
    body: r.body ? String(r.body) : null,
    cta_label: r.cta_label ? String(r.cta_label) : null,
    cta_href: r.cta_href ? String(r.cta_href) : null,
    image_url: r.image_url ? String(r.image_url) : null,
    payload: JSON.parse(String(r.payload || "{}")),
    sort_order: Number(r.sort_order),
    is_visible: toBool(r.is_visible),
    status: r.status as PublicationStatus,
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  }));
}

export async function listAdminUsers(): Promise<AdminProfile[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { data, error } = await supabase
      .from("admin_profiles")
      .select("*")
      .order("created_at", { ascending: true });
    if (error) throw new Error(error.message);
    return (data ?? []) as AdminProfile[];
  }
  const rows = getSqliteDb()
    .prepare(
      "SELECT id, email, full_name, role, is_active, last_login_at, created_at, updated_at FROM admin_profiles ORDER BY created_at ASC"
    )
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    email: String(r.email),
    full_name: String(r.full_name),
    role: r.role as AdminRole,
    is_active: toBool(r.is_active),
    last_login_at: r.last_login_at ? String(r.last_login_at) : null,
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  }));
}

export async function createLocalAdminUser(input: {
  email: string;
  full_name: string;
  role: AdminRole;
  password: string;
}): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { data: userRes, error: authErr } = await supabase.auth.admin.createUser({
      email: input.email.toLowerCase(),
      password: input.password,
      email_confirm: true,
    });
    if (authErr || !userRes.user) throw new Error(authErr?.message || "Failed to create auth user");
    const { error } = await supabase.from("admin_profiles").insert({
      id: userRes.user.id,
      email: input.email.toLowerCase(),
      full_name: input.full_name,
      role: input.role,
      is_active: true,
    });
    if (error) throw new Error(error.message);
    return;
  }

  const now = new Date().toISOString();
  getSqliteDb()
    .prepare(
      "INSERT INTO admin_profiles (id, email, full_name, role, password_hash, is_active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, 1, ?, ?)"
    )
    .run(
      crypto.randomUUID(),
      input.email.toLowerCase(),
      input.full_name,
      input.role,
      hashPassword(input.password),
      now,
      now
    );
}

export async function recordAuditLog(params: {
  actorId?: string | null;
  actorEmail?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  details?: Record<string, unknown>;
  ipAddress?: string | null;
}): Promise<void> {
  const now = new Date().toISOString();
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    await supabase.from("audit_logs").insert({
      actor_id: params.actorId ?? null,
      actor_email: params.actorEmail ?? null,
      action: params.action,
      entity_type: params.entityType,
      entity_id: params.entityId ?? null,
      details: params.details ?? {},
      ip_address: params.ipAddress ?? null,
    });
    return;
  }

  getSqliteDb()
    .prepare(
      "INSERT INTO audit_logs (id, actor_id, actor_email, action, entity_type, entity_id, details, ip_address, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
    )
    .run(
      crypto.randomUUID(),
      params.actorId ?? null,
      params.actorEmail ?? null,
      params.action,
      params.entityType,
      params.entityId ?? null,
      JSON.stringify(params.details ?? {}),
      params.ipAddress ?? null,
      now
    );
}

export async function listAuditLogs(limit = 100): Promise<AuditLogRecord[]> {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServiceClient();
    const { data, error } = await supabase
      .from("audit_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit);
    if (error) throw new Error(error.message);
    return (data ?? []) as AuditLogRecord[];
  }

  const rows = getSqliteDb()
    .prepare("SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT ?")
    .all(limit) as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    actor_id: r.actor_id ? String(r.actor_id) : null,
    actor_email: r.actor_email ? String(r.actor_email) : null,
    action: String(r.action),
    entity_type: String(r.entity_type),
    entity_id: r.entity_id ? String(r.entity_id) : null,
    details: JSON.parse(String(r.details || "{}")),
    ip_address: r.ip_address ? String(r.ip_address) : null,
    created_at: String(r.created_at),
  }));
}

export async function getDashboardMetrics(): Promise<DashboardMetrics> {
  const [consultations, productEnqs, courseEnqs, articles, services, audit] =
    await Promise.all([
      listConsultations(),
      listProductEnquiries(),
      listCourseEnquiries(),
      listArticles({ includeDrafts: false }),
      listServices(false),
      listAuditLogs(10),
    ]);

  const newConsults = consultations.filter((c) => c.status === "New").length;
  const scheduledConsults = consultations.filter((c) => c.status === "Scheduled").length;
  const completedConsults = consultations.filter((c) => c.status === "Completed").length;

  return {
    totalEnquiries: consultations.length + productEnqs.length + courseEnqs.length,
    newEnquiries:
      newConsults +
      productEnqs.filter((p) => p.status === "New").length +
      courseEnqs.filter((c) => c.status === "New").length,
    scheduledConsultations: scheduledConsults,
    completedConsultations: completedConsults,
    productEnquiries: productEnqs.length,
    courseEnquiries: courseEnqs.length,
    publishedArticles: articles.length,
    activeServices: services.length,
    recentConsultations: consultations.slice(0, 6),
    recentActivity: audit,
  };
}
