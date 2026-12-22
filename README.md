# Natural Vastu website

Static marketing and enquiry site for Natural Vastu, Kanpur. Next.js 15 (App Router, static export), React 19, strict TypeScript, Tailwind CSS v4.

There is no server, database or admin in this codebase. The earlier Supabase and admin backend was removed in commit `6bf3c4b`; recover it from git history if it is needed again.

## Develop

```bash
npm install
npm run dev
```

## Check and build

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

The build writes `out/`, which `wrangler.jsonc` serves as Cloudflare static assets.

## Environment

Both values are public and are fixed at build time.

| Variable | Effect |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap and social previews. |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Where enquiry forms POST JSON. When empty, visitors finish by sending a prefilled WhatsApp or email message. The forms say "sent" only after a 2xx response. |

## Edit content

| What | Where |
|---|---|
| Contact details, services, products, FAQs, articles, testimonials | `src/data/static-site.ts` |
| Service detail pages | `src/data/vastu-service-details.ts` |
| Professional course fees and modules | `src/data/courses-curriculum.ts` |
| Founder profile | `src/data/founder.ts` |
| Colours, type sizes, motion | `src/app/globals.css` |

**Photographs:** put a JPG in `public/images/`, run `npm run images` to create the WebP sizes, then reference `/images/name.jpg`. Record its source in `docs/IMAGE_ASSET_INVENTORY.md`.

**Products** show without a photograph until `image_url` is set to a genuine product photo.

**Testimonials** appear on the homepage as soon as an approved entry exists; until then the section is not rendered.

The client's original flyers, course PDF and portrait are in `docs/client-source/`, outside the public site.
