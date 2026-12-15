import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { hashPassword } from "@/lib/security/password";

let dbInstance: DatabaseSync | null = null;

function getDbPath(): string {
  const dir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return path.join(dir, "natural-vastu.db");
}

export function getSqliteDb(): DatabaseSync {
  if (dbInstance) return dbInstance;

  const db = new DatabaseSync(getDbPath());
  db.exec("PRAGMA busy_timeout = 5000;");
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA foreign_keys = ON;");

  const hasSettingsTable = db
    .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'website_settings'")
    .get();
  if (!hasSettingsTable) {
    initializeSchema(db);
  }
  seedInitialData(db);

  dbInstance = db;
  return db;
}

function initializeSchema(db: DatabaseSync) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS admin_profiles (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'editor',
      password_hash TEXT NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1,
      last_login_at TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS website_settings (
      id TEXT PRIMARY KEY,
      site_key TEXT NOT NULL UNIQUE,
      company_name TEXT NOT NULL,
      company_tagline TEXT NOT NULL,
      founder_name TEXT NOT NULL,
      founder_qualification TEXT NOT NULL,
      founder_profession TEXT NOT NULL,
      experience_years_label TEXT NOT NULL,
      journey_start_year INTEGER NOT NULL,
      address_line TEXT NOT NULL,
      city TEXT NOT NULL,
      state TEXT NOT NULL,
      postal_code TEXT NOT NULL,
      country TEXT NOT NULL,
      phone_primary TEXT NOT NULL,
      phone_secondary TEXT NOT NULL,
      email_official TEXT NOT NULL,
      facebook_url TEXT NOT NULL,
      instagram_url TEXT NOT NULL,
      twitter_url TEXT NOT NULL,
      logo_url TEXT NOT NULL,
      logo_transparent_url TEXT NOT NULL,
      favicon_url TEXT NOT NULL,
      hero_eyebrow TEXT NOT NULL,
      hero_headline_prefix TEXT NOT NULL,
      hero_headline_accent TEXT NOT NULL,
      hero_headline_suffix TEXT NOT NULL,
      hero_description TEXT NOT NULL,
      hero_credibility_line TEXT NOT NULL,
      hero_primary_cta_label TEXT NOT NULL,
      hero_secondary_cta_label TEXT NOT NULL,
      hero_image_url TEXT NOT NULL,
      founder_photo_url TEXT,
      founder_photo_approved INTEGER NOT NULL DEFAULT 0,
      show_case_studies INTEGER NOT NULL DEFAULT 1,
      show_testimonials INTEGER NOT NULL DEFAULT 1,
      show_products_on_home INTEGER NOT NULL DEFAULT 1,
      show_courses_on_home INTEGER NOT NULL DEFAULT 1,
      notification_email TEXT NOT NULL,
      email_notifications_enabled INTEGER NOT NULL DEFAULT 1,
      default_seo_title TEXT NOT NULL,
      default_seo_description TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS pages (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      subtitle TEXT,
      hero_image_url TEXT,
      content TEXT NOT NULL DEFAULT '{}',
      status TEXT NOT NULL DEFAULT 'published',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS page_sections (
      id TEXT PRIMARY KEY,
      page_id TEXT NOT NULL,
      section_key TEXT NOT NULL,
      eyebrow TEXT,
      heading TEXT,
      subheading TEXT,
      body TEXT,
      cta_label TEXT,
      cta_href TEXT,
      image_url TEXT,
      payload TEXT NOT NULL DEFAULT '{}',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_visible INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'published',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      UNIQUE(page_id, section_key)
    );

    CREATE TABLE IF NOT EXISTS services (
      id TEXT PRIMARY KEY,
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
      is_featured INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'published',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS service_subcategories (
      id TEXT PRIMARY KEY,
      service_id TEXT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      slug TEXT NOT NULL,
      description TEXT,
      sort_order INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'published',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      UNIQUE(service_id, slug)
    );

    CREATE TABLE IF NOT EXISTS property_segments (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      short_title TEXT NOT NULL,
      summary TEXT NOT NULL,
      requirements_overview TEXT NOT NULL,
      consultation_scope TEXT NOT NULL,
      image_url TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'published',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS consultations (
      id TEXT PRIMARY KEY,
      reference_code TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      mobile_number TEXT NOT NULL,
      email TEXT,
      city TEXT NOT NULL,
      property_type TEXT NOT NULL,
      required_service TEXT NOT NULL,
      description TEXT NOT NULL,
      preferred_date TEXT,
      preferred_mode TEXT,
      privacy_consent INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'New',
      scheduled_for TEXT,
      follow_up_date TEXT,
      source_page TEXT,
      ip_hash TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS consultation_attachments (
      id TEXT PRIMARY KEY,
      consultation_id TEXT NOT NULL REFERENCES consultations(id) ON DELETE CASCADE,
      attachment_kind TEXT NOT NULL,
      file_name TEXT NOT NULL,
      storage_path TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      file_size_bytes INTEGER NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS consultation_status_history (
      id TEXT PRIMARY KEY,
      consultation_id TEXT NOT NULL REFERENCES consultations(id) ON DELETE CASCADE,
      previous_status TEXT,
      new_status TEXT NOT NULL,
      changed_by TEXT,
      note TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS consultation_notes (
      id TEXT PRIMARY KEY,
      consultation_id TEXT NOT NULL REFERENCES consultations(id) ON DELETE CASCADE,
      author_id TEXT,
      author_name TEXT NOT NULL,
      note TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS product_categories (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      description TEXT,
      sort_order INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'published',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      category_id TEXT REFERENCES product_categories(id) ON DELETE SET NULL,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      short_description TEXT NOT NULL,
      full_description TEXT NOT NULL,
      usage_guidance TEXT,
      material_details TEXT,
      image_url TEXT NOT NULL,
      gallery_urls TEXT NOT NULL DEFAULT '[]',
      optional_price REAL,
      show_price INTEGER NOT NULL DEFAULT 0,
      is_featured INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'published',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS product_enquiries (
      id TEXT PRIMARY KEY,
      reference_code TEXT NOT NULL UNIQUE,
      product_id TEXT REFERENCES products(id) ON DELETE SET NULL,
      product_name TEXT NOT NULL,
      full_name TEXT NOT NULL,
      mobile_number TEXT NOT NULL,
      email TEXT,
      city TEXT NOT NULL,
      quantity INTEGER NOT NULL DEFAULT 1,
      message TEXT,
      privacy_consent INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'New',
      internal_notes TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS courses (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      short_description TEXT NOT NULL,
      curriculum_overview TEXT NOT NULL,
      mode_of_learning TEXT,
      duration TEXT,
      approved_schedule TEXT,
      approved_fee TEXT,
      show_schedule INTEGER NOT NULL DEFAULT 0,
      show_fee INTEGER NOT NULL DEFAULT 0,
      image_url TEXT NOT NULL,
      is_featured INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'published',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS course_enquiries (
      id TEXT PRIMARY KEY,
      reference_code TEXT NOT NULL UNIQUE,
      course_id TEXT REFERENCES courses(id) ON DELETE SET NULL,
      course_title TEXT NOT NULL,
      full_name TEXT NOT NULL,
      mobile_number TEXT NOT NULL,
      email TEXT,
      city TEXT NOT NULL,
      background_notes TEXT,
      privacy_consent INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'New',
      internal_notes TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS article_categories (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      description TEXT,
      sort_order INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'published',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS articles (
      id TEXT PRIMARY KEY,
      category_id TEXT REFERENCES article_categories(id) ON DELETE SET NULL,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL,
      cover_image_url TEXT NOT NULL,
      author_name TEXT NOT NULL DEFAULT 'Ajay Gaurh',
      reading_time_minutes INTEGER NOT NULL DEFAULT 5,
      published_at TEXT,
      status TEXT NOT NULL DEFAULT 'draft',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS case_studies (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      property_segment TEXT NOT NULL,
      location TEXT,
      summary TEXT NOT NULL,
      challenge TEXT NOT NULL,
      consultation_approach TEXT NOT NULL,
      remedies_applied TEXT NOT NULL,
      cover_image_url TEXT,
      client_approved INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'draft',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id TEXT PRIMARY KEY,
      client_name TEXT NOT NULL,
      city TEXT,
      property_type TEXT,
      quote TEXT NOT NULL,
      client_approved INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'draft',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS faqs (
      id TEXT PRIMARY KEY,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'General',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_featured_home INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'published',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS media_assets (
      id TEXT PRIMARY KEY,
      file_name TEXT NOT NULL,
      url TEXT NOT NULL,
      storage_path TEXT,
      mime_type TEXT NOT NULL,
      file_size_bytes INTEGER NOT NULL DEFAULT 0,
      width INTEGER,
      height INTEGER,
      alt_text TEXT NOT NULL DEFAULT '',
      caption TEXT,
      folder TEXT NOT NULL DEFAULT 'general',
      is_client_approved INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS seo_metadata (
      id TEXT PRIMARY KEY,
      route_path TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      meta_description TEXT NOT NULL,
      canonical_url TEXT,
      og_title TEXT,
      og_description TEXT,
      og_image_url TEXT,
      schema_type TEXT,
      noindex INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id TEXT PRIMARY KEY,
      actor_id TEXT,
      actor_email TEXT,
      action TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT,
      details TEXT NOT NULL DEFAULT '{}',
      ip_address TEXT,
      created_at TEXT NOT NULL
    );
  `);
}

function seedInitialData(db: DatabaseSync) {
  const now = new Date().toISOString();

  // Seed Website Settings
  const existingSettings = db
    .prepare("SELECT id FROM website_settings WHERE site_key = 'default'")
    .get();
  if (!existingSettings) {
    db.prepare(`
      INSERT INTO website_settings (
        id, site_key, company_name, company_tagline, founder_name, founder_qualification,
        founder_profession, experience_years_label, journey_start_year, address_line, city,
        state, postal_code, country, phone_primary, phone_secondary, email_official,
        facebook_url, instagram_url, twitter_url, logo_url, logo_transparent_url, favicon_url,
        hero_eyebrow, hero_headline_prefix, hero_headline_accent, hero_headline_suffix,
        hero_description, hero_credibility_line, hero_primary_cta_label, hero_secondary_cta_label,
        hero_image_url, founder_photo_url, founder_photo_approved, show_case_studies,
        show_testimonials, show_products_on_home, show_courses_on_home, notification_email,
        email_notifications_enabled, default_seo_title, default_seo_description, created_at, updated_at
      ) VALUES (
        ?, 'default', 'Natural Vastu', 'VASTU & ASTROLOGY CONSULTANCY', 'Ajay Gaurh',
        'MCA, Computer Engineer', 'Astrologer and Vastu Consultant', '18+', 2005,
        '110/14, 80 Feet Road, Ashok Nagar', 'Kanpur', 'Uttar Pradesh', '208012', 'India',
        '+91 7388733717', '+91 6394727197', 'naturalvastu@gmail.com',
        'https://facebook.com/NaturalVastu', 'https://instagram.com/naturalvastu', 'https://twitter.com/NaturalVastu',
        '/images/natural-vastu-logo.png', '/images/natural-vastu-logo.png', '/images/natural-vastu-logo.png',
        'Vastu consultancy · Since 2005', 'Transforming', 'spaces into', 'harmony.',
        'Natural Vastu offers personalized Vastu consultancy for homes, businesses and industrial properties, combining traditional knowledge with practical, property-specific guidance.',
        'Studying and practising Astrology and Vastu since 2005.',
        'Book a consultation', 'Explore our services', '/images/hero-indian-home.jpg',
        NULL, 0, 1, 1, 1, 1, 'naturalvastu@gmail.com', 1,
        'Natural Vastu | Vastu Consultant in Kanpur & Uttar Pradesh',
        'Personalized Vastu guidance for residential, commercial and industrial spaces by Ajay Gaurh (MCA) in Kanpur, Uttar Pradesh.',
        ?, ?
      )
    `).run(crypto.randomUUID(), now, now);
  } else {
    db.prepare(`
      UPDATE website_settings
      SET
        logo_url = CASE
          WHEN logo_url IN ('/images/natural-vastu-logo.svg', '/images/natural-vastu-logo-transparent.svg', '/images/natural-vastu-logo.jpg') THEN '/images/natural-vastu-logo.png'
          ELSE logo_url
        END,
        logo_transparent_url = CASE
          WHEN logo_transparent_url IN ('/images/natural-vastu-logo.svg', '/images/natural-vastu-logo-transparent.svg', '/images/natural-vastu-logo.jpg') THEN '/images/natural-vastu-logo.png'
          ELSE logo_transparent_url
        END,
        favicon_url = CASE
          WHEN favicon_url IN ('/favicon.svg', '/images/natural-vastu-logo.svg', '/images/natural-vastu-logo.jpg') THEN '/images/natural-vastu-logo.png'
          ELSE favicon_url
        END,
        hero_eyebrow = CASE
          WHEN hero_eyebrow = 'PROFESSIONAL VASTU CONSULTANCY' THEN 'Vastu consultancy · Since 2005'
          ELSE hero_eyebrow
        END,
        hero_description = CASE
          WHEN hero_description LIKE 'Every space has its own character.%' THEN 'Natural Vastu offers personalized Vastu consultancy for homes, businesses and industrial properties, combining traditional knowledge with practical, property-specific guidance.'
          ELSE hero_description
        END,
        hero_secondary_cta_label = CASE
          WHEN hero_secondary_cta_label = 'Explore Our Expertise' THEN 'Explore our services'
          ELSE hero_secondary_cta_label
        END,
        updated_at = ?
      WHERE site_key = 'default'
    `).run(now);
  }

  // Seed Local Admin Profile (only if empty)
  const adminCount = db
    .prepare("SELECT COUNT(*) as cnt FROM admin_profiles")
    .get() as { cnt: number };
  if (adminCount.cnt === 0) {
    const adminEmail = process.env.LOCAL_ADMIN_EMAIL || "admin@naturalvastu.com";
    const adminPassword =
      process.env.LOCAL_ADMIN_PASSWORD || "ChangeMe!NaturalVastu2026";
    db.prepare(`
      INSERT INTO admin_profiles (
        id, email, full_name, role, password_hash, is_active, created_at, updated_at
      ) VALUES (?, ?, 'Ajay Gaurh', 'super_admin', ?, 1, ?, ?)
    `).run(crypto.randomUUID(), adminEmail.toLowerCase(), hashPassword(adminPassword), now, now);
  }

  // Seed Services & Subcategories
  const serviceCount = db
    .prepare("SELECT COUNT(*) as cnt FROM services")
    .get() as { cnt: number };
  if (serviceCount.cnt === 0) {
    const services = [
      {
        num: "01",
        slug: "vastu-visit",
        title: "Vastu Visit",
        short: "On-site assessment and personalized guidance for your space.",
        overview:
          "Comprehensive on-site evaluation of residential, commercial, industrial, and land properties to study layout proportions, directional alignment, natural light, and spatial flow.",
        audience:
          "Homeowners, architects, business owners, factory operators, and prospective property buyers seeking an in-person assessment.",
        scope:
          "Directional compass verification, floor plan review, room and functional zone evaluation, entrance analysis, and practical layout recommendations.",
        approach:
          "Every visit is tailored to the existing architectural structure and the practical needs of the occupants or business operations.",
        image: "/images/service-vastu-visit.jpg",
        order: 1,
        subs: [
          "Residential Vastu Consultation",
          "Commercial Vastu Consultation",
          "Office and Business Vastu",
          "Factory and Industrial Vastu",
          "Plot and Property Vastu",
          "On-site Vastu Inspection",
        ],
      },
      {
        num: "02",
        slug: "vastu-dosh-nivaran",
        title: "Vastu Dosh Nivaran",
        short: "Practical and non-demolition remedy options.",
        overview:
          "Thoughtful Vastu correction solutions designed to address directional and spatial imbalances without structural demolition wherever practical.",
        audience:
          "Occupants of completed homes, apartments, offices, and commercial establishments looking for non-structural remedies.",
        scope:
          "Identification of directional imbalances, functional zoning adjustments, element balancing, and practical non-demolition remedial steps.",
        approach:
          "Recommendations prioritize practical implementation alongside existing interiors and daily routines.",
        image: "/images/service-dosh-nivaran.jpg",
        order: 2,
        subs: [
          "Residential Vastu Dosh Solutions",
          "Commercial Vastu Remedies",
          "Direction-related Vastu Remedies",
          "Energy Imbalance Solutions",
          "Practical Vastu Corrections",
          "Non-demolition Vastu Remedies",
        ],
      },
      {
        num: "03",
        slug: "energy-vastu",
        title: "Energy Vastu",
        short: "Traditional space energy assessment and balancing practices.",
        overview:
          "Traditional space energy evaluation and balancing practices focused on promoting calm, clarity, and comfortable living or working environments.",
        audience:
          "Residential households, offices, clinics, and commercial spaces seeking traditional energy alignment.",
        scope:
          "Space energy assessment, directional flow review, and traditional energy-balancing practices tailored to the property.",
        approach:
          "Conducted in alignment with traditional Vastu principles and practical environmental considerations.",
        image: "/images/service-energy-vastu.jpg",
        order: 3,
        subs: [
          "Space Energy Analysis",
          "Energy Balancing",
          "Positive Energy Enhancement",
          "Energy Corrections",
          "Residential and Commercial Energy Solutions",
        ],
      },
      {
        num: "04",
        slug: "colour-vastu",
        title: "Colour Vastu",
        short: "Direction-based and room-wise colour guidance.",
        overview:
          "Structured colour selection guidance aligned with room functions and directional attributes for residential and commercial interiors.",
        audience:
          "Families renovating or painting homes, interior designers, and commercial workspace planners.",
        scope:
          "Direction-wise colour palettes, room-by-room wall and accent recommendations, and harmonious material tone guidance.",
        approach:
          "Balances traditional directional associations with contemporary architectural aesthetics.",
        image: "/images/service-colour-vastu.jpg",
        order: 4,
        subs: [
          "Colour Selection According to Directions",
          "Residential Colour Vastu",
          "Commercial Colour Vastu",
          "Room-wise Colour Recommendations",
          "Direction-based Colour Solutions",
        ],
      },
      {
        num: "05",
        slug: "advanced-remedies",
        title: "Advanced Remedies",
        short: "Customized and specialized Vastu recommendations.",
        overview:
          "Specialized, non-structural Vastu correction techniques customized for complex architectural layouts and specific property requirements.",
        audience:
          "Properties with structural constraints, rented premises, or complex commercial and industrial footprints.",
        scope:
          "Detailed floor-plan diagnostics, customized remedial planning, and step-by-step implementation guidance.",
        approach:
          "Each solution is prepared individually after reviewing property dimensions, usage patterns, and occupant requirements.",
        image: "/images/service-advanced-remedies.jpg",
        order: 5,
        subs: [
          "Advanced Vastu Correction Techniques",
          "Customized Vastu Remedies",
          "Non-structural Vastu Solutions",
          "Specialized Energy Remedies",
          "Personalized Vastu Consultation",
        ],
      },
    ];

    const insertSvc = db.prepare(`
      INSERT INTO services (
        id, number_label, slug, title, short_description, overview,
        intended_audience, consultation_scope, approach_notes, image_url,
        sort_order, is_featured, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'published', ?, ?)
    `);
    const insertSub = db.prepare(`
      INSERT INTO service_subcategories (
        id, service_id, title, slug, sort_order, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, 'published', ?, ?)
    `);

    for (const s of services) {
      const svcId = crypto.randomUUID();
      insertSvc.run(
        svcId,
        s.num,
        s.slug,
        s.title,
        s.short,
        s.overview,
        s.audience,
        s.scope,
        s.approach,
        s.image,
        s.order,
        now,
        now
      );
      s.subs.forEach((subTitle, idx) => {
        const subSlug = subTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        insertSub.run(crypto.randomUUID(), svcId, subTitle, subSlug, idx + 1, now, now);
      });
    }
  }

  // Seed Property Segments
  const segCount = db
    .prepare("SELECT COUNT(*) as cnt FROM property_segments")
    .get() as { cnt: number };
  if (segCount.cnt === 0) {
    const segments = [
      {
        slug: "residential",
        title: "Residential Vastu",
        shortTitle: "Residential Vastu",
        summary:
          "Vastu guidance for apartments, independent homes, villas, and residential renovations.",
        req: "Residential consultations examine main entrances, living areas, kitchens, bedrooms, study zones, water storage, and natural daylight flow.",
        scope:
          "Floor plan analysis, directional alignment, room-wise functional recommendations, colour guidance, and non-demolition remedies.",
        image: "/images/space-residential.jpg",
        order: 1,
      },
      {
        slug: "commercial",
        title: "Commercial Vastu",
        shortTitle: "Commercial Vastu",
        summary:
          "Thoughtful spatial alignment for offices, retail showrooms, clinics, and business premises.",
        req: "Commercial assessments address reception placement, leadership cabins, workstations, accounts areas, client seating, and entrance orientation.",
        scope:
          "Workspace layout evaluation, direction-based desk and cabin planning, colour selection, and practical non-structural remedies.",
        image: "/images/space-commercial.jpg",
        order: 2,
      },
      {
        slug: "industrial",
        title: "Industrial Vastu",
        shortTitle: "Industrial Vastu",
        summary:
          "Practical Vastu planning for factories, warehouses, manufacturing units, and industrial plants.",
        req: "Industrial consultations evaluate site entry and dispatch gates, heavy machinery zones, raw material storage, finished goods bays, and administrative blocks.",
        scope:
          "Site orientation study, zone allocation for production and utilities, workflow alignment, and customized industrial remedies.",
        image: "/images/space-industrial.jpg",
        order: 3,
      },
      {
        slug: "plot-property",
        title: "Plot & Property Vastu",
        shortTitle: "Plot & Property Vastu",
        summary:
          "Pre-purchase site evaluation and directional assessment for open plots and upcoming developments.",
        req: "Plot evaluations consider road alignment, site shape, slope, surrounding context, and suitability for residential or commercial construction.",
        scope:
          "On-site inspection, compass orientation measurement, pre-construction layout guidance, and site suitability briefing.",
        image: "/images/space-plot.jpg",
        order: 4,
      },
    ];
    const stmt = db.prepare(`
      INSERT INTO property_segments (
        id, slug, title, short_title, summary, requirements_overview,
        consultation_scope, image_url, sort_order, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?)
    `);
    for (const seg of segments) {
      stmt.run(
        crypto.randomUUID(),
        seg.slug,
        seg.title,
        seg.shortTitle,
        seg.summary,
        seg.req,
        seg.scope,
        seg.image,
        seg.order,
        now,
        now
      );
    }
  }

  // Seed Product Categories & Products
  const catCount = db
    .prepare("SELECT COUNT(*) as cnt FROM product_categories")
    .get() as { cnt: number };
  if (catCount.cnt === 0) {
    const categories = [
      { slug: "vastu-yantra", name: "Vastu Yantra", desc: "Traditional geometric yantras prepared for directional and spatial balancing." },
      { slug: "pyramids", name: "Pyramids", desc: "Precision-crafted Vastu pyramids used in non-demolition remedial applications." },
      { slug: "vastu-strips", name: "Vastu Strips", desc: "Metal and directional Vastu strips for targeted non-structural corrections." },
      { slug: "vastu-correction-products", name: "Vastu Correction Products", desc: "Curated traditional correction tools for residential and commercial spaces." },
      { slug: "energy-balancing-products", name: "Energy Balancing Products", desc: "Traditional products selected to support calm and balanced space energy." },
      { slug: "specialized-remedies", name: "Specialized Remedies", desc: "Property-specific remedy items recommended following individual assessment." },
    ];
    const catMap = new Map<string, string>();
    const insCat = db.prepare(`
      INSERT INTO product_categories (id, slug, name, description, sort_order, status, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, 'published', ?, ?)
    `);
    categories.forEach((c, idx) => {
      const id = crypto.randomUUID();
      catMap.set(c.slug, id);
      insCat.run(id, c.slug, c.name, c.desc, idx + 1, now, now);
    });

    const products = [
      {
        cat: "pyramids",
        slug: "brass-crystal-vastu-pyramid",
        name: "Brass & Crystal Vastu Pyramid",
        short: "Precision-crafted brass and natural crystal pyramid for directional and spatial balance.",
        full: "Used as a traditional non-demolition Vastu remedy element after reviewing directional zones and property layout requirements.",
        usage: "Placement depends on the specific directional evaluation of your residential or commercial floor plan.",
        mat: "Crafted brass frame with natural clear crystal core.",
        image: "/images/service-products.jpg",
      },
      {
        cat: "vastu-strips",
        slug: "directional-vastu-metal-strips",
        name: "Directional Vastu Correction Strips",
        short: "Non-structural metal correction strips used for entrance and zone balancing.",
        full: "Traditional Vastu strips selected for targeted directional balancing without structural modification to floors or walls.",
        usage: "Recommended for use under qualified consultant guidance based on compass orientation.",
        mat: "Brass, copper, and stainless alloy variants.",
        image: "/images/service-advanced-remedies.jpg",
      },
      {
        cat: "vastu-yantra",
        slug: "copper-vastu-yantra-plate",
        name: "Traditional Copper Vastu Yantra",
        short: "Etched copper geometric yantra for residential and workplace directional alignment.",
        full: "A traditional Vastu yantra prepared for residential homes, offices, and commercial establishments seeking structured directional remedies.",
        usage: "Installed in an appropriate zone identified during consultation.",
        mat: "Pure etched copper plate with protective finish.",
        image: "/images/service-dosh-nivaran.jpg",
      },
    ];
    const insProd = db.prepare(`
      INSERT INTO products (
        id, category_id, slug, name, short_description, full_description,
        usage_guidance, material_details, image_url, show_price, is_featured, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 1, 'published', ?, ?)
    `);
    for (const p of products) {
      insProd.run(
        crypto.randomUUID(),
        catMap.get(p.cat) ?? null,
        p.slug,
        p.name,
        p.short,
        p.full,
        p.usage,
        p.mat,
        p.image,
        now,
        now
      );
    }
  }

  // Seed Courses
  const courseCount = db
    .prepare("SELECT COUNT(*) as cnt FROM courses")
    .get() as { cnt: number };
  if (courseCount.cnt === 0) {
    const insCourse = db.prepare(`
      INSERT INTO courses (
        id, slug, title, short_description, curriculum_overview,
        mode_of_learning, duration, show_schedule, show_fee, image_url,
        is_featured, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 0, 0, ?, 1, 'published', ?, ?)
    `);
    insCourse.run(
      crypto.randomUUID(),
      "foundations-of-vedic-vastu",
      "Foundations of Vedic & Practical Vastu",
      "Structured introduction to directional principles, five elements, and residential floor plan reading under the guidance of Ajay Gaurh.",
      "Covers directional orientation, Pancha Mahabhuta principles, entrance analysis, room zoning, and practical case discussion.",
      "Online & In-Person Mentorship (On Enquiry)",
      "Details shared on enquiry",
      "/images/course-vastu-study.jpg",
      now,
      now
    );
    insCourse.run(
      crypto.randomUUID(),
      "applied-astrology-and-nadi-mentorship",
      "Astrology & Nadi Mentorship Program",
      "Focused study covering Parashari Astrology, Bhrigu Nandi Nadi, and Nakshatra Nadi fundamentals for aspiring practitioners.",
      "Guided conceptual study combining classical frameworks with practical chart reading methodology.",
      "Guided Mentorship (On Enquiry)",
      "Details shared on enquiry",
      "/images/service-vastu-visit.jpg",
      now,
      now
    );
  }

  // Seed Article Categories & 3 Educational Insights
  const artCount = db
    .prepare("SELECT COUNT(*) as cnt FROM articles")
    .get() as { cnt: number };
  if (artCount.cnt === 0) {
    const cats = [
      { slug: "residential-vastu", name: "Residential Vastu", desc: "Practical Vastu concepts for homes and apartments." },
      { slug: "vastu-remedies", name: "Vastu Remedies", desc: "Non-demolition approaches and colour guidance." },
      { slug: "consultation-guide", name: "Consultation Guide", desc: "Understanding how a professional Vastu assessment works." },
    ];
    const catMap = new Map<string, string>();
    const insCat = db.prepare(`
      INSERT INTO article_categories (id, slug, name, description, sort_order, status, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, 'published', ?, ?)
    `);
    cats.forEach((c, idx) => {
      const id = crypto.randomUUID();
      catMap.set(c.slug, id);
      insCat.run(id, c.slug, c.name, c.desc, idx + 1, now, now);
    });

    const insArt = db.prepare(`
      INSERT INTO articles (
        id, category_id, slug, title, excerpt, content, cover_image_url,
        author_name, reading_time_minutes, published_at, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 'Ajay Gaurh', ?, ?, 'published', ?, ?)
    `);
    insArt.run(
      crypto.randomUUID(),
      catMap.get("residential-vastu") ?? null,
      "understanding-vastu-for-residential-spaces",
      "Understanding Vastu for Residential Spaces",
      "How orientation, natural light, functional zoning, and balanced proportions contribute to a calm and comfortable home.",
      "Vastu Shastra is a traditional Indian architectural system that studies how a building interacts with cardinal directions, sunlight, airflow, and the natural elements.\n\nWhen planning or evaluating a home, a practical Vastu review begins with accurate directional mapping rather than guesswork. Key areas include the main entrance orientation, natural daylight in living areas, kitchen placement, bedroom zoning, and unobstructed movement pathways.\n\nRather than treating Vastu as a rigid set of rules, Natural Vastu evaluates how each family actually uses their home so that recommendations remain practical, harmonious, and respectful of the existing structure.",
      "/images/insight-residential.jpg",
      4,
      new Date(Date.now() - 2 * 86400_000).toISOString(),
      now,
      now
    );
    insArt.run(
      crypto.randomUUID(),
      catMap.get("vastu-remedies") ?? null,
      "non-demolition-vastu-remedies-explained",
      "Non-Demolition Vastu Remedies Explained",
      "Practical ways directional and spatial imbalances can be addressed in completed apartments and commercial spaces without structural changes.",
      "Many homeowners and business operators move into finished buildings where structural alterations are neither permitted nor practical. Modern Vastu consultancy recognizes this reality and focuses on non-demolition remedies.\n\nDepending on the property layout and directional findings, non-structural solutions may involve thoughtful room re-purposing, direction-aligned colour choices, lighting adjustments, elemental balancing, and carefully selected traditional Vastu products such as directional strips or pyramids.\n\nEvery space has unique constraints, which is why remedies are always customized after reviewing the specific floor plan.",
      "/images/service-dosh-nivaran.jpg",
      4,
      new Date(Date.now() - 7 * 86400_000).toISOString(),
      now,
      now
    );
    insArt.run(
      crypto.randomUUID(),
      catMap.get("consultation-guide") ?? null,
      "what-to-expect-during-a-vastu-consultation",
      "What to Expect During a Vastu Consultation",
      "A step-by-step overview of how Natural Vastu assesses residential, commercial, and industrial properties from initial enquiry to implementation.",
      "A professional Vastu consultation begins by understanding the property type, current layout, and specific concerns of the homeowner or business team.\n\nDuring the assessment, accurate directional degrees are verified, floor plans are mapped across traditional directional grids, and functional usage of each zone is reviewed. For commercial and industrial sites, workflow, entry points, and operational zoning are studied alongside traditional Vastu principles.\n\nFollowing the analysis, clients receive clear, prioritized recommendations—focusing on practical steps that fit naturally into the property.",
      "/images/insight-commercial.jpg",
      5,
      new Date(Date.now() - 14 * 86400_000).toISOString(),
      now,
      now
    );

    const insDraft = db.prepare(`
      INSERT INTO articles (
        id, category_id, slug, title, excerpt, content, cover_image_url,
        author_name, reading_time_minutes, published_at, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 'Ajay Gaurh', ?, NULL, 'draft', ?, ?)
    `);
    insDraft.run(
      crypto.randomUUID(),
      catMap.get("vastu-remedies") ?? null,
      "direction-based-colour-guidance",
      "Direction-Based Colour Guidance for Homes and Offices",
      "An overview of how traditional Colour Vastu aligns wall tones and room finishes with cardinal directions.",
      "Colour choices influence how bright, calm, or warm a room feels throughout the day. In Colour Vastu, room orientation and functional purpose are reviewed together before selecting paint tones and interior materials.\n\nDraft note for client review: Confirm specific room-wise palette examples before publishing.",
      "/images/service-colour-vastu.jpg",
      4,
      now,
      now
    );
    insDraft.run(
      crypto.randomUUID(),
      catMap.get("consultation-guide") ?? null,
      "traditional-vastu-considerations-for-commercial-properties",
      "Traditional Vastu Considerations for Commercial Properties",
      "How reception, leadership rooms, accounts areas, and operational flow are reviewed during commercial consultancy.",
      "Commercial properties such as offices, clinics, and showrooms balance customer entry flow with focused workspaces. A Vastu review examines main entrance orientation, seating directions, accounts placement, and daylight distribution.\n\nDraft note for client review: Review and approve before publishing.",
      "/images/space-commercial.jpg",
      5,
      now,
      now
    );
    insDraft.run(
      crypto.randomUUID(),
      catMap.get("residential-vastu") ?? null,
      "property-planning-and-vastu-considerations",
      "Property Planning and Vastu Considerations Before Construction",
      "Key directional and site orientation checks to review when evaluating an open plot or early architectural floor plan.",
      "Reviewing directional alignment at the plot or pre-construction floor plan stage allows architects and property owners to plan entrances, open setbacks, and utilities thoughtfully before building begins.\n\nDraft note for client review: Confirm before publishing.",
      "/images/space-plot.jpg",
      4,
      now,
      now
    );
  }

  // Seed FAQs
  const faqCount = db
    .prepare("SELECT COUNT(*) as cnt FROM faqs")
    .get() as { cnt: number };
  if (faqCount.cnt === 0) {
    const faqs = [
      {
        q: "What is a Vastu consultation?",
        a: "A Vastu consultation is a structured evaluation of your residential, commercial, industrial, or plot layout based on directional alignment, natural elements, and functional zoning. Natural Vastu provides practical, property-specific recommendations suited to your space.",
        cat: "General",
      },
      {
        q: "Do you offer residential and commercial consultations?",
        a: "Yes. Natural Vastu offers dedicated Vastu consultations for apartments, independent homes, offices, retail showrooms, clinics, factories, industrial units, and open plots.",
        cat: "Services",
      },
      {
        q: "Is demolition necessary for every Vastu remedy?",
        a: "No. In most completed homes and commercial premises, structural demolition is not required. Natural Vastu emphasizes practical, non-demolition remedies including layout adjustments, colour guidance, energy balancing, and appropriate Vastu correction products.",
        cat: "Remedies",
      },
      {
        q: "How can I book a consultation?",
        a: "You can submit a consultation enquiry through our Book Consultation page or contact us directly by phone (+91 7388733717 / +91 6394727197) or email (naturalvastu@gmail.com). Our team will review your property details and coordinate scheduling.",
        cat: "Booking",
      },
      {
        q: "Do you provide industrial Vastu guidance?",
        a: "Yes. We provide specialized Factory and Industrial Vastu consultations covering site orientation, entry and dispatch gates, production zones, utilities, storage, and administrative blocks.",
        cat: "Industrial",
      },
      {
        q: "How can I enquire about Vastu products?",
        a: "You can browse our Vastu Products catalogue and submit a product enquiry directly from any product page, or speak with our consultancy team for guidance on selecting products suited to your property.",
        cat: "Products",
      },
      {
        q: "Are on-site and online consultations both available?",
        a: "Yes. Depending on your location and property needs, Natural Vastu supports both on-site visits and floor-plan-based remote consultations. Preferred mode and availability are coordinated after reviewing your enquiry.",
        cat: "Booking",
      },
      {
        q: "How are consultation charges determined?",
        a: "Consultation scope and charges depend on property type, size, location, and whether an on-site visit or layout assessment is required. Exact details are shared transparently after reviewing your enquiry.",
        cat: "General",
      },
      {
        q: "Do I need a property floor plan before booking?",
        a: "Sharing a floor plan or directional layout sketch helps us prepare thoroughly, though it is optional at the enquiry stage. You can attach a floor plan or property photos directly in the booking form.",
        cat: "Booking",
      },
      {
        q: "Is follow-up guidance provided after consultation?",
        a: "Yes. We provide implementation guidance so you can apply recommended spatial, colour, or non-demolition adjustments clearly, and our team remains reachable for follow-up questions.",
        cat: "General",
      },
    ];
    const insFaq = db.prepare(`
      INSERT INTO faqs (id, question, answer, category, sort_order, is_featured_home, status, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, 1, 'published', ?, ?)
    `);
    faqs.forEach((f, idx) => {
      insFaq.run(crypto.randomUUID(), f.q, f.a, f.cat, idx + 1, now, now);
    });
  }

  // Seed Media Assets
  const mediaCount = db
    .prepare("SELECT COUNT(*) as cnt FROM media_assets")
    .get() as { cnt: number };
  if (mediaCount.cnt === 0) {
    const mediaList: Array<[string, string, string, string, string, string]> = [
      ["natural-vastu-logo.png", "/images/natural-vastu-logo.png", "image/png", "Natural Vastu official house logo with transparent background", "Official Client Brand Logo (Transparent PNG)", "brand"],
      ["hero-indian-home.jpg", "/images/hero-indian-home.jpg", "image/jpeg", "Contemporary Indian residence with warm stone, timber details, and landscaped courtyard", "Homepage Hero Architectural Image", "homepage"],
      ["about-interior.jpg", "/images/about-interior.jpg", "image/jpeg", "Sunlit contemporary living room with natural timber and indoor greenery", "About Natural Vastu Interior", "homepage"],
      ["about-detail.jpg", "/images/about-detail.jpg", "image/jpeg", "Warm oak architectural millwork and natural plaster hallway detail", "About & Why Natural Vastu Detail", "homepage"],
      ["service-vastu-visit.jpg", "/images/service-vastu-visit.jpg", "image/jpeg", "Architectural floor plan and brass directional compass", "Vastu Visit Service", "services"],
      ["service-dosh-nivaran.jpg", "/images/service-dosh-nivaran.jpg", "image/jpeg", "Balanced natural stone, timber, and brass architectural details", "Vastu Dosh Nivaran Service", "services"],
      ["service-products.jpg", "/images/service-products.jpg", "image/jpeg", "Brass and natural crystal Vastu pyramid on travertine stone", "Vastu Products", "products"],
      ["service-energy-vastu.jpg", "/images/service-energy-vastu.jpg", "image/jpeg", "Sunlit courtyard interior with lush natural greenery", "Energy Vastu Service", "services"],
      ["service-colour-vastu.jpg", "/images/service-colour-vastu.jpg", "image/jpeg", "Direction-aligned interior design colour swatches", "Colour Vastu Service", "services"],
      ["service-advanced-remedies.jpg", "/images/service-advanced-remedies.jpg", "image/jpeg", "Brass Vastu correction strips and copper geometric plate", "Advanced Remedies Service", "services"],
      ["space-residential.jpg", "/images/space-residential.jpg", "image/jpeg", "Modern residential villa exterior with courtyard", "Residential Vastu", "spaces"],
      ["space-commercial.jpg", "/images/space-commercial.jpg", "image/jpeg", "Contemporary corporate office building facade", "Commercial Vastu", "spaces"],
      ["space-industrial.jpg", "/images/space-industrial.jpg", "image/jpeg", "Modern industrial warehouse and manufacturing facility", "Industrial Vastu", "spaces"],
      ["space-plot.jpg", "/images/space-plot.jpg", "image/jpeg", "Open residential and commercial land plot surrounded by greenery", "Plot and Property Vastu", "spaces"],
      ["course-vastu-study.jpg", "/images/course-vastu-study.jpg", "image/jpeg", "Architectural study desk with reference books and compass", "Learning and Courses", "courses"],
      ["insight-residential.jpg", "/images/insight-residential.jpg", "image/jpeg", "Sunlit residential living and dining area", "Residential Vastu Insights", "insights"],
      ["insight-commercial.jpg", "/images/insight-commercial.jpg", "image/jpeg", "Contemporary architectural office interior", "Commercial Vastu Insights", "insights"],
    ];
    const insMedia = db.prepare(`
      INSERT INTO media_assets (id, file_name, url, mime_type, alt_text, caption, folder, is_client_approved, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
    `);
    for (const m of mediaList) {
      insMedia.run(crypto.randomUUID(), m[0], m[1], m[2], m[3], m[4], m[5], now, now);
    }
  }

  // Seed SEO Metadata
  const seoCount = db
    .prepare("SELECT COUNT(*) as cnt FROM seo_metadata")
    .get() as { cnt: number };
  if (seoCount.cnt === 0) {
    const seoRows: Array<[string, string, string, string]> = [
      ["/", "Natural Vastu | Vastu Consultant in Kanpur & Uttar Pradesh", "Personalized Vastu guidance for residential, commercial, and industrial spaces by Ajay Gaurh (MCA) in Kanpur, Uttar Pradesh. Non-demolition remedies since 2005.", "ProfessionalService"],
      ["/about", "About Natural Vastu | Practical Vastu Consultancy in Kanpur", "Learn about Natural Vastu, our architectural approach to Vastu Shastra, vision, mission, and non-demolition consultancy led by Ajay Gaurh.", "Organization"],
      ["/about/ajay-gaurh", "Ajay Gaurh | Astrologer & Vastu Consultant in Kanpur", "Profile of Ajay Gaurh (MCA, Computer Engineer), Astrologer and Vastu Consultant with 18+ years of experience since 2005.", "Person"],
      ["/services", "Vastu Services | Visit, Dosh Nivaran, Energy & Colour Vastu", "Explore Natural Vastu services: On-site Vastu Visit, Vastu Dosh Nivaran, Energy Vastu, Colour Vastu, and Advanced Remedies.", "Service"],
      ["/products", "Vastu Products | Yantra, Pyramids & Correction Strips", "Enquire about curated Vastu products including Vastu Yantra, Pyramids, Vastu Strips, and Energy Balancing remedies from Natural Vastu.", "CollectionPage"],
      ["/courses", "Vastu & Astrology Learning | Courses by Ajay Gaurh", "Explore Vastu and Vedic Astrology learning and mentorship programs guided by Ajay Gaurh at Natural Vastu.", "Course"],
      ["/insights", "Vastu Insights & Articles | Natural Vastu", "Read educational articles on residential Vastu, non-demolition remedies, directional colours, and consultation preparation.", "Blog"],
      ["/book-consultation", "Book a Vastu Consultation | Natural Vastu Kanpur", "Submit a consultation enquiry for residential, commercial, industrial, or plot Vastu assessment in Kanpur and across India.", "ContactPage"],
      ["/contact", "Contact Natural Vastu | Ashok Nagar, Kanpur", "Contact Natural Vastu at 110/14, 80 Feet Road, Ashok Nagar, Kanpur, UP 208012 or call +91 7388733717 / +91 6394727197.", "ContactPage"],
    ];
    const insSeo = db.prepare(`
      INSERT INTO seo_metadata (id, route_path, title, meta_description, schema_type, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    for (const r of seoRows) {
      insSeo.run(crypto.randomUUID(), r[0], r[1], r[2], r[3], now, now);
    }
  }
}
