# Natural Vastu — Enterprise SEO, GEO & Technical Audit and Growth Plan (V17.0)

## 1. Environment, Architecture & Audit Scope
- **Framework & Rendering:** Next.js 15 (`15.5.29`), App Router with `output: "export"` and `trailingSlash: true` in `next.config.ts`, deploying static HTML/CSS/JS bundles to Cloudflare Workers Static Assets (`wrangler.jsonc`).
- **Content & Lead Architecture:** Centralized typed business records in `src/data/static-site.ts` and `src/types/database.ts`. Enquiries submit via `NEXT_PUBLIC_FORM_ENDPOINT` (optional HTTPS endpoint) with WhatsApp / `mailto:` handoff fallback.
- **Measurement Access Limits (Explicit Disclosure):** No Google Search Console, Google Analytics 4, Bing Webmaster Tools, Google Business Profile admin access, or paid keyword/backlink tools (Ahrefs/Semrush) are connected in this workspace, and headless Chrome remote debugging is unavailable (`DevToolsActivePort` ENOENT). All technical findings below are verified directly from codebase inspection, unit tests, static builds, and HTML/XML crawl verification of `out/`.

---

## 2. Baseline SEO Audit & Remediation Matrix

| Severity | Affected Scope | Verified Baseline Evidence | Solution Implemented | Status |
|---|---|---|---|---|
| **High** | All 34 indexable HTML routes | `og:url` was absent across all exported HTML pages (`hasOgUrl: false`) and internal pages reused the homepage default `og:image`. | Created `buildPageMetadata()` in `src/lib/seo/metadata.ts`; every route now emits `og:url`, page-specific `og:image`, and complete Twitter/OG tags. | Fixed |
| **High** | `Breadcrumbs.tsx` JSON-LD | `BreadcrumbList` emitted URLs without trailing slashes (e.g., `/services`) conflicting with `trailingSlash: true` canonicals and `sitemap.xml`. | Updated `Breadcrumbs.tsx` to use `toCanonicalUrl()`, aligning every `BreadcrumbList` item with canonical URLs. | Fixed |
| **High** | `JsonLd.tsx` & Schema Graph | JSON-LD did not escape `<` characters against `</script>` injection and lacked linked `@id` entity graph (`#organization`, `#website`, `#person`) plus `WebSite`, `AboutPage`, `ContactPage`, `Course`, and `FAQPage` schemas. | Created `serializeJsonLd()` and centralized schema builders in `src/lib/seo/structured-data.ts`; connected `Organization` + `WebSite` + `Person` + route schemas. | Fixed |
| **High** | Cloudflare Static Headers | No `public/_headers` security or long-lived asset cache policy existed for `out/`. | Added `public/_headers` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, immutable asset caching). | Fixed |
| **Medium** | Homepage & Service Titles/Descriptions | `/` title placed brand first (`62` chars), `/` H1 lacked explicit `"Vastu consultancy"`, and service/space/product descriptions ranged `76–177` chars. | Aligned `/` title (`Vastu Consultant in Kanpur | Natural Vastu`), `/` H1 (`Personalized Vastu consultancy for every space.`), and tuned per-route titles/descriptions across all pages. | Fixed |
| **Medium** | Redirects & Duplicate Aliases | No static redirect rules existed for convenience aliases (`/consultation/`, `/learning/`, `/vastu-visit/`). | Added `src/lib/seo/redirects.ts` and `public/_redirects` with non-looping `301` rules verified by automated tests. | Fixed |
| **Medium** | `sitemap.ts` & `robots.ts` | `sitemap.ts` emitted static `changefreq`/`priority` and identical dates; `robots.ts` lacked explicit `/api/` and `/admin/` rules. | Updated `sitemap.ts` with per-record `updated_at`/`published_at` timestamps and clean `toCanonicalUrl()`; updated `robots.ts` cleanly. | Fixed |
| **Medium** | GEO / AI Discovery & Schema Readiness | No `/llms.txt` entity summary existed, and `database.ts` records lacked typed `SeoMetaFields`. | Added factual `public/llms.txt` and extended `src/types/database.ts` with `SeoMetaFields` (without emitting `<meta name="keywords">`). | Fixed |
| **Medium** | Privacy-Safe Analytics | No conversion/CTA instrumentation existed for `generate_lead`, phone, WhatsApp, or consultation intent. | Added `GoogleAnalytics.tsx`, `AnalyticsTracker.tsx`, `src/lib/analytics.ts`, and `useEnquiry.ts` tracking (fires `generate_lead` strictly on confirmed submission; zero PII). | Fixed |
| **Low** | Internal Topical Cross-Linking | `/services/[slug]`, `/spaces/[slug]`, `/about/ajay-gaurh`, and `/insights/[slug]` lacked direct bidirectional cluster links. | Added contextual cross-links between founder writing, service methodology pages, property pages, and educational tools. | Fixed |

---

## 3. Security, Privacy & Technical Crawlability
- **HTTPS & Production Origin (`src/lib/site.ts`):** Uses `NEXT_PUBLIC_SITE_URL` (`https://naturalvastu.com` recommended in `.env.example`, currently defaulting cleanly to HTTPS deployment origin when env var is unset).
- **Zero Private Exposure:** No consultation records, customer PII, draft items, or admin routes are exposed in HTML, `sitemap.xml`, `robots.txt`, JSON-LD, or `llms.txt`.
- **Analytics Privacy:** Events transmit only `eventName`, `page_path`, and `enquiry_type`—never names, phones, emails, or messages.

---

## 4. Owner Setup Checklist (Search Console, Bing, GA4 & GBP)
Because account credentials are external to this codebase, complete these actions after production domain DNS goes live:
1. **Production URL Env:** Set `NEXT_PUBLIC_SITE_URL=https://naturalvastu.com` (or your final canonical HTTPS domain) before running `npm run build` and deploying `out/`.
2. **Google Search Console:** Verify the canonical domain property via DNS TXT record, submit `https://<domain>/sitemap.xml`, and run URL Inspection on `/`, `/services/`, `/about/ajay-gaurh/`, and `/book-consultation/`.
3. **Bing Webmaster Tools:** Verify the site (or import from GSC) and submit `https://<domain>/sitemap.xml`.
4. **Google Analytics 4:** Set `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-...` in build environment variables and verify events (`consultation_cta_click`, `phone_click`, `whatsapp_click`, `generate_lead`) in GA4 DebugView.
5. **Google Business Profile (Kanpur):** Ensure exact NAP consistency matching the site footer and JSON-LD:
   - **Name:** `Natural Vastu`
   - **Address:** `110/14, 80 Feet Road, Ashok Nagar, Kanpur, Uttar Pradesh 208012`
   - **Phones:** `+91 7388733717`, `+91 6394727197`
   - **Email:** `naturalvastu@gmail.com`

---

## 5. 90-Day Organic Growth Roadmap
- **Days 1–30 (Technical Stabilization & Local Signals):** Deploy updated build with canonical production domain, verify GSC & Bing Webmaster Tools, audit GBP categories/services/hours/authentic photos, and begin ethical post-consultation review requests (no incentives or gating).
- **Days 31–60 (Educational Cluster Expansion):** Expand consultant-reviewed Insights essays covering `Panch Tatva in Vastu`, `Eight Directions in Vastu`, `Colour Selection Principles`, and `Residential vs. Commercial Vastu Assessment`, linking each cleanly to `/services/[slug]`.
- **Days 61–90 (Authority & Performance Iteration):** Monitor Search Console query impressions/CTR, collect genuine client-approved testimonials or anonymized architectural scope case studies (`show_testimonials` / `show_case_studies`), and run field CWV verification in PageSpeed Insights once production traffic accumulates.
