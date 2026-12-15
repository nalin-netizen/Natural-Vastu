-- Natural Vastu Database Schema (PostgreSQL / Supabase)
-- Migration 0001: Core tables, constraints, indexes, triggers, and Row Level Security

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Shared updated_at trigger function
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 1. Admin Profiles (linked to auth.users; no public registration)
CREATE TABLE IF NOT EXISTS public.admin_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'editor' CHECK (role IN ('super_admin', 'admin', 'editor', 'staff')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Helper function to check active admin role inside RLS policies
CREATE OR REPLACE FUNCTION public.is_active_admin(required_roles TEXT[] DEFAULT ARRAY['super_admin', 'admin', 'editor', 'staff'])
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_profiles
    WHERE id = auth.uid()
      AND is_active = TRUE
      AND role = ANY(required_roles)
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- 2. Website Settings (single-row or keyed configuration)
CREATE TABLE IF NOT EXISTS public.website_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_key TEXT NOT NULL UNIQUE DEFAULT 'default',
  company_name TEXT NOT NULL DEFAULT 'Natural Vastu',
  company_tagline TEXT NOT NULL DEFAULT 'VASTU & ASTROLOGY CONSULTANCY',
  founder_name TEXT NOT NULL DEFAULT 'Ajay Gaurh',
  founder_qualification TEXT NOT NULL DEFAULT 'MCA, Computer Engineer',
  founder_profession TEXT NOT NULL DEFAULT 'Astrologer and Vastu Consultant',
  experience_years_label TEXT NOT NULL DEFAULT '18+',
  journey_start_year INTEGER NOT NULL DEFAULT 2005,
  address_line TEXT NOT NULL DEFAULT '110/14, 80 Feet Road, Ashok Nagar',
  city TEXT NOT NULL DEFAULT 'Kanpur',
  state TEXT NOT NULL DEFAULT 'Uttar Pradesh',
  postal_code TEXT NOT NULL DEFAULT '208012',
  country TEXT NOT NULL DEFAULT 'India',
  phone_primary TEXT NOT NULL DEFAULT '+91 7388733717',
  phone_secondary TEXT NOT NULL DEFAULT '+91 6394727197',
  email_official TEXT NOT NULL DEFAULT 'naturalvastu@gmail.com',
  facebook_url TEXT NOT NULL DEFAULT 'https://facebook.com/NaturalVastu',
  instagram_url TEXT NOT NULL DEFAULT 'https://instagram.com/naturalvastu',
  twitter_url TEXT NOT NULL DEFAULT 'https://twitter.com/NaturalVastu',
  logo_url TEXT NOT NULL DEFAULT '/images/natural-vastu-logo.png',
  logo_transparent_url TEXT NOT NULL DEFAULT '/images/natural-vastu-logo.png',
  favicon_url TEXT NOT NULL DEFAULT '/images/natural-vastu-logo.png',
  hero_eyebrow TEXT NOT NULL DEFAULT 'Vastu consultancy · Since 2005',
  hero_headline_prefix TEXT NOT NULL DEFAULT 'Transforming',
  hero_headline_accent TEXT NOT NULL DEFAULT 'spaces into',
  hero_headline_suffix TEXT NOT NULL DEFAULT 'harmony.',
  hero_description TEXT NOT NULL DEFAULT 'Natural Vastu offers personalized Vastu consultancy for homes, businesses and industrial properties, combining traditional knowledge with practical, property-specific guidance.',
  hero_credibility_line TEXT NOT NULL DEFAULT 'Studying and practising Astrology and Vastu since 2005.',
  hero_primary_cta_label TEXT NOT NULL DEFAULT 'Book a consultation',
  hero_secondary_cta_label TEXT NOT NULL DEFAULT 'Explore our services',
  hero_image_url TEXT NOT NULL DEFAULT '/images/hero-indian-home.jpg',
  founder_photo_url TEXT,
  founder_photo_approved BOOLEAN NOT NULL DEFAULT FALSE,
  show_case_studies BOOLEAN NOT NULL DEFAULT TRUE,
  show_testimonials BOOLEAN NOT NULL DEFAULT TRUE,
  show_products_on_home BOOLEAN NOT NULL DEFAULT TRUE,
  show_courses_on_home BOOLEAN NOT NULL DEFAULT TRUE,
  notification_email TEXT NOT NULL DEFAULT 'naturalvastu@gmail.com',
  email_notifications_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  default_seo_title TEXT NOT NULL DEFAULT 'Natural Vastu | Vastu & Astrology Consultancy in Kanpur',
  default_seo_description TEXT NOT NULL DEFAULT 'Personalized Vastu guidance for residential, commercial and industrial spaces by Ajay Gaurh in Kanpur, Uttar Pradesh.',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Pages & 4. Page Sections
CREATE TABLE IF NOT EXISTS public.pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  subtitle TEXT,
  hero_image_url TEXT,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.page_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  page_id UUID NOT NULL REFERENCES public.pages(id) ON DELETE CASCADE,
  section_key TEXT NOT NULL,
  eyebrow TEXT,
  heading TEXT,
  subheading TEXT,
  body TEXT,
  cta_label TEXT,
  cta_href TEXT,
  image_url TEXT,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN NOT NULL DEFAULT TRUE,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (page_id, section_key)
);

-- 5. Services & 6. Service Subcategories
CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  number_label TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  short_description TEXT NOT NULL,
  overview TEXT NOT NULL,
  intended_audience TEXT,
  consultation_scope TEXT,
  approach_notes TEXT,
  image_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_featured BOOLEAN NOT NULL DEFAULT TRUE,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.service_subcategories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id UUID NOT NULL REFERENCES public.services(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  description TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (service_id, slug)
);

-- 7. Property Segments
CREATE TABLE IF NOT EXISTS public.property_segments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  short_title TEXT NOT NULL,
  summary TEXT NOT NULL,
  requirements_overview TEXT NOT NULL,
  consultation_scope TEXT NOT NULL,
  image_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Consultations & 9-11. Attachments, Status History, Notes
CREATE TABLE IF NOT EXISTS public.consultations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  mobile_number TEXT NOT NULL,
  email TEXT,
  city TEXT NOT NULL,
  property_type TEXT NOT NULL,
  required_service TEXT NOT NULL,
  description TEXT NOT NULL,
  preferred_date DATE,
  preferred_mode TEXT,
  privacy_consent BOOLEAN NOT NULL CHECK (privacy_consent = TRUE),
  status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Scheduled', 'In Progress', 'Completed', 'Cancelled')),
  scheduled_for TIMESTAMPTZ,
  follow_up_date DATE,
  source_page TEXT DEFAULT '/book-consultation',
  ip_hash TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.consultation_attachments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  consultation_id UUID NOT NULL REFERENCES public.consultations(id) ON DELETE CASCADE,
  attachment_kind TEXT NOT NULL CHECK (attachment_kind IN ('floor_plan', 'property_photo', 'other')),
  file_name TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  file_size_bytes BIGINT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.consultation_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  consultation_id UUID NOT NULL REFERENCES public.consultations(id) ON DELETE CASCADE,
  previous_status TEXT,
  new_status TEXT NOT NULL,
  changed_by UUID REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.consultation_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  consultation_id UUID NOT NULL REFERENCES public.consultations(id) ON DELETE CASCADE,
  author_id UUID REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
  author_name TEXT NOT NULL DEFAULT 'Admin',
  note TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. Product Categories, 13. Products, 14. Product Enquiries
CREATE TABLE IF NOT EXISTS public.product_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES public.product_categories(id) ON DELETE SET NULL,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL,
  usage_guidance TEXT,
  material_details TEXT,
  image_url TEXT NOT NULL,
  gallery_urls JSONB NOT NULL DEFAULT '[]'::jsonb,
  optional_price NUMERIC(10, 2),
  show_price BOOLEAN NOT NULL DEFAULT FALSE,
  is_featured BOOLEAN NOT NULL DEFAULT TRUE,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.product_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code TEXT NOT NULL UNIQUE,
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL,
  full_name TEXT NOT NULL,
  mobile_number TEXT NOT NULL,
  email TEXT,
  city TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
  message TEXT,
  privacy_consent BOOLEAN NOT NULL CHECK (privacy_consent = TRUE),
  status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Completed', 'Cancelled')),
  internal_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 15. Courses & 16. Course Enquiries
CREATE TABLE IF NOT EXISTS public.courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  short_description TEXT NOT NULL,
  curriculum_overview TEXT NOT NULL,
  mode_of_learning TEXT,
  duration TEXT,
  approved_schedule TEXT,
  approved_fee TEXT,
  show_schedule BOOLEAN NOT NULL DEFAULT FALSE,
  show_fee BOOLEAN NOT NULL DEFAULT FALSE,
  image_url TEXT NOT NULL,
  is_featured BOOLEAN NOT NULL DEFAULT TRUE,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.course_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code TEXT NOT NULL UNIQUE,
  course_id UUID REFERENCES public.courses(id) ON DELETE SET NULL,
  course_title TEXT NOT NULL,
  full_name TEXT NOT NULL,
  mobile_number TEXT NOT NULL,
  email TEXT,
  city TEXT NOT NULL,
  background_notes TEXT,
  privacy_consent BOOLEAN NOT NULL CHECK (privacy_consent = TRUE),
  status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Enrolled', 'Cancelled')),
  internal_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 17. Article Categories & 18. Articles (Insights)
CREATE TABLE IF NOT EXISTS public.article_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES public.article_categories(id) ON DELETE SET NULL,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  cover_image_url TEXT NOT NULL,
  author_name TEXT NOT NULL DEFAULT 'Ajay Gaurh',
  reading_time_minutes INTEGER NOT NULL DEFAULT 5,
  published_at TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 19. Case Studies & 20. Testimonials (strictly draft until client-approved)
CREATE TABLE IF NOT EXISTS public.case_studies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  property_segment TEXT NOT NULL,
  location TEXT,
  summary TEXT NOT NULL,
  challenge TEXT NOT NULL,
  consultation_approach TEXT NOT NULL,
  remedies_applied TEXT NOT NULL,
  cover_image_url TEXT,
  client_approved BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name TEXT NOT NULL,
  city TEXT,
  property_type TEXT,
  quote TEXT NOT NULL,
  client_approved BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 21. FAQs
CREATE TABLE IF NOT EXISTS public.faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'General',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_featured_home BOOLEAN NOT NULL DEFAULT TRUE,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 22. Media Assets
CREATE TABLE IF NOT EXISTS public.media_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  file_name TEXT NOT NULL,
  url TEXT NOT NULL,
  storage_path TEXT,
  mime_type TEXT NOT NULL,
  file_size_bytes BIGINT NOT NULL DEFAULT 0,
  width INTEGER,
  height INTEGER,
  alt_text TEXT NOT NULL DEFAULT '',
  caption TEXT,
  folder TEXT NOT NULL DEFAULT 'general',
  is_client_approved BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 23. SEO Metadata
CREATE TABLE IF NOT EXISTS public.seo_metadata (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  route_path TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  meta_description TEXT NOT NULL,
  canonical_url TEXT,
  og_title TEXT,
  og_description TEXT,
  og_image_url TEXT,
  schema_type TEXT,
  noindex BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 24. Audit Logs
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
  actor_email TEXT,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  details JSONB NOT NULL DEFAULT '{}'::jsonb,
  ip_address TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_services_slug ON public.services(slug);
CREATE INDEX IF NOT EXISTS idx_services_status_sort ON public.services(status, sort_order);
CREATE INDEX IF NOT EXISTS idx_products_slug ON public.products(slug);
CREATE INDEX IF NOT EXISTS idx_products_category_status ON public.products(category_id, status);
CREATE INDEX IF NOT EXISTS idx_articles_slug ON public.articles(slug);
CREATE INDEX IF NOT EXISTS idx_articles_status_published ON public.articles(status, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_consultations_status_created ON public.consultations(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_consultations_ref ON public.consultations(reference_code);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON public.audit_logs(created_at DESC);

-- Triggers for updated_at
DO $$
DECLARE
  t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'admin_profiles', 'website_settings', 'pages', 'page_sections',
    'services', 'service_subcategories', 'property_segments', 'consultations',
    'product_categories', 'products', 'product_enquiries', 'courses',
    'course_enquiries', 'article_categories', 'articles', 'case_studies',
    'testimonials', 'faqs', 'media_assets', 'seo_metadata'
  ]
  LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS trg_%s_updated_at ON public.%s;', t, t);
    EXECUTE format('CREATE TRIGGER trg_%s_updated_at BEFORE UPDATE ON public.%s FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();', t, t);
  END LOOP;
END $$;

-- Enable Row Level Security on every table
ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_subcategories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.property_segments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consultations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consultation_attachments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consultation_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consultation_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.course_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.article_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.case_studies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seo_metadata ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Public read-only policies for published content
CREATE POLICY "Public read website settings" ON public.website_settings FOR SELECT USING (TRUE);
CREATE POLICY "Public read published pages" ON public.pages FOR SELECT USING (status = 'published');
CREATE POLICY "Public read published page sections" ON public.page_sections FOR SELECT USING (status = 'published' AND is_visible = TRUE);
CREATE POLICY "Public read published services" ON public.services FOR SELECT USING (status = 'published');
CREATE POLICY "Public read published service subcategories" ON public.service_subcategories FOR SELECT USING (status = 'published');
CREATE POLICY "Public read published property segments" ON public.property_segments FOR SELECT USING (status = 'published');
CREATE POLICY "Public read published product categories" ON public.product_categories FOR SELECT USING (status = 'published');
CREATE POLICY "Public read published products" ON public.products FOR SELECT USING (status = 'published');
CREATE POLICY "Public read published courses" ON public.courses FOR SELECT USING (status = 'published');
CREATE POLICY "Public read published article categories" ON public.article_categories FOR SELECT USING (status = 'published');
CREATE POLICY "Public read published articles" ON public.articles FOR SELECT USING (status = 'published');
CREATE POLICY "Public read approved published case studies" ON public.case_studies FOR SELECT USING (status = 'published' AND client_approved = TRUE);
CREATE POLICY "Public read approved published testimonials" ON public.testimonials FOR SELECT USING (status = 'published' AND client_approved = TRUE);
CREATE POLICY "Public read published faqs" ON public.faqs FOR SELECT USING (status = 'published');
CREATE POLICY "Public read approved media assets" ON public.media_assets FOR SELECT USING (is_client_approved = TRUE);
CREATE POLICY "Public read seo metadata" ON public.seo_metadata FOR SELECT USING (TRUE);

-- Admin policies (all operations restricted to active admins)
CREATE POLICY "Admins manage admin_profiles" ON public.admin_profiles FOR ALL USING (public.is_active_admin(ARRAY['super_admin', 'admin'])) WITH CHECK (public.is_active_admin(ARRAY['super_admin', 'admin']));
CREATE POLICY "Admins read self profile" ON public.admin_profiles FOR SELECT USING (id = auth.uid());
CREATE POLICY "Admins manage website_settings" ON public.website_settings FOR ALL USING (public.is_active_admin(ARRAY['super_admin', 'admin'])) WITH CHECK (public.is_active_admin(ARRAY['super_admin', 'admin']));
CREATE POLICY "Admins manage pages" ON public.pages FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins manage page_sections" ON public.page_sections FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins manage services" ON public.services FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins manage service_subcategories" ON public.service_subcategories FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins manage property_segments" ON public.property_segments FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins manage consultations" ON public.consultations FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins manage consultation_attachments" ON public.consultation_attachments FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins manage consultation_status_history" ON public.consultation_status_history FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins manage consultation_notes" ON public.consultation_notes FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins manage product_categories" ON public.product_categories FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins manage products" ON public.products FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins manage product_enquiries" ON public.product_enquiries FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins manage courses" ON public.courses FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins manage course_enquiries" ON public.course_enquiries FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins manage article_categories" ON public.article_categories FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins manage articles" ON public.articles FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins manage case_studies" ON public.case_studies FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins manage testimonials" ON public.testimonials FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins manage faqs" ON public.faqs FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins manage media_assets" ON public.media_assets FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins manage seo_metadata" ON public.seo_metadata FOR ALL USING (public.is_active_admin()) WITH CHECK (public.is_active_admin());
CREATE POLICY "Admins read audit_logs" ON public.audit_logs FOR SELECT USING (public.is_active_admin(ARRAY['super_admin', 'admin']));
CREATE POLICY "Admins insert audit_logs" ON public.audit_logs FOR INSERT WITH CHECK (public.is_active_admin());
