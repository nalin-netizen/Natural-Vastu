# Natural Vastu — Production Readiness & Outstanding Client Approval Checklist

## 1. Security & Integrity Controls Implemented
- **No public admin registration**; accounts provisioned strictly by authorized admins.
- **Brute-force rate limiting** on `/api/admin/auth/login` (5 attempts / 10 min / IP) and public submission endpoints.
- **Zod validation** on all public and admin APIs, plus honeypot spam protection and duplicate-submission window checks.
- **Row Level Security (RLS)** defined in `supabase/migrations/0001_initial_schema.sql` restricting public reads to `status = 'published'` (and `client_approved = TRUE` for case studies & testimonials).
- **Private storage** (`consultation-documents`) for customer floor plans and photos, served only via authenticated `/api/admin/attachments/[id]` (or Supabase signed URLs).
- **No fabricated statistics, reviews, prices, course schedules, or AI-generated founder portraits.**

## 2. Outstanding Client Approval Checklist (Required Before Public Go-Live)

1. **Original Logo & Transparent Variant (Section 05)**
   - Current asset uses a faithful placeholder SVG (`public/images/natural-vastu-logo.svg` & `natural-vastu-logo-transparent.svg`).
   - Action: Supply the original client logo files and upload/set them in **Admin -> Website Settings**.
2. **Approved Founder Photograph of Ajay Gaurh (Section 15)**
   - Currently displays a clean editorial credentials card instead of a portrait to comply with the rule against fake portraits.
   - Action: Upload Ajay Gaurh's approved photograph in **Admin -> Media Library**, set `Founder Photo URL`, and enable `Founder Photo Client-Approved for Production` in **Website Settings**.
3. **Architectural & Product Photography Replacement (Sections 10, 12, 13, 14, 17)**
   - Hero, Dosh Nivaran, and Study desk use photorealistic architectural imagery; remaining service/space/product slots currently use clean architectural vector visuals.
   - Action: Replace any desired slots with client-owned/licensed photography via **Admin -> Media Library**.
4. **Editorial Review of Initial Insights, FAQs & Legal Pages (Sections 20, 21, 38)**
   - Review the 3 seeded educational articles (`/insights`), 6 FAQs (`/faq`), and legal pages (`/privacy-policy`, `/terms-and-conditions`, `/disclaimer`) with client & legal counsel before launch.
5. **Case Studies & Testimonials Approval (Section 19)**
   - Currently empty/hidden publicly. Add real client-approved case studies and testimonials via Admin when written permission is obtained.
6. **External Service Credentials (Section 30 & 41)**
   - Configure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_SESSION_SECRET`, and `RESEND_API_KEY` in the production hosting environment.
7. **Consultation Process Confirmation (Section 16)**
   - Confirm the 5-step approach wording with Ajay Gaurh.
