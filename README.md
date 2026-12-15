# Natural Vastu — Production Website & Admin CMS

Complete Next.js App Router website, consultation enquiry pipeline, enquiry-first Vastu product & course catalogue, educational insights, and dynamic Admin Dashboard for **Natural Vastu** (led by Ajay Gaurh, MCA — Kanpur, Uttar Pradesh, India).

## Technology Stack

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript (Strict), Tailwind CSS v4, Radix UI, Lucide Icons
- **Forms & Validation:** React Hook Form + Zod (client & server validation)
- **Backend & Database:**
  - **Production:** Supabase PostgreSQL (with Row Level Security), Supabase Auth, Supabase Storage
  - **Local Development Fallback:** Server-side SQLite (`node:sqlite` at `./data/natural-vastu.db`) so every CRUD route, enquiry workflow, and admin page operates persistently out of the box when Supabase credentials are not yet configured.
- **Transactional Email:** Resend (`RESEND_API_KEY`)
- **Testing:** Vitest + Testing Library

## Quick Start (Local Development)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment template:
   ```bash
   cp .env.example .env.local
   ```
3. Run development server:
   ```bash
   npm run dev
   ```
   - Public site: `http://localhost:3000`
   - Admin login: `http://localhost:3000/admin/login` (initial local credentials in `.env.example` — change immediately before any deployment).

## Production Supabase Setup

1. Create a Supabase project and run the SQL migrations in order inside the Supabase SQL Editor (or via Supabase CLI `supabase db push`):
   - `supabase/migrations/0001_initial_schema.sql`
   - `supabase/migrations/0002_seed_data.sql`
   - `supabase/migrations/0003_storage_buckets.sql`
2. Create the initial Super Admin user in **Supabase Auth -> Users**, then insert a matching row in `public.admin_profiles`:
   ```sql
   INSERT INTO public.admin_profiles (id, email, full_name, role, is_active)
   VALUES ('<AUTH_USER_UUID>', 'admin@naturalvastu.com', 'Ajay Gaurh', 'super_admin', TRUE);
   ```
3. Set all environment variables in `.env.local` / Vercel Project Settings:
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_SESSION_SECRET` (64+ random chars)
   - `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `ADMIN_NOTIFICATION_EMAIL`
4. Deploy to Vercel (`vercel --prod` or Git integration).

## Verification Commands

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```
