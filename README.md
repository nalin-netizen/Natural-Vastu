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
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional Google Analytics 4 measurement ID (`G-...`). Loads GA4 with `anonymize_ip: true` and privacy-safe CTA/enquiry events (zero PII). |

## Edit content

| What | Where |
|---|---|
| Contact details, services, products, FAQs, articles, testimonials | `src/data/static-site.ts` |
| Service detail pages | `src/data/vastu-service-details.ts` |
| Professional course fees and modules | `src/data/courses-curriculum.ts` |
| Founder profile | `src/data/founder.ts` |
| Directions, elements, direction colours, teaching plans | `src/lib/direction-zones.ts`, `src/data/elements.ts`, `src/data/direction-colours.ts`, `src/data/directional-plans.ts` |
| Questions on service and property pages | `src/data/vastu-service-details.ts`, `src/data/space-faqs.ts` |
| Colours, type sizes, radius, shadow, layers, motion | `src/app/globals.css` |
| Page grid, section spacing, headings | `src/components/ui/Layout.tsx` |

**Photographs:** put a JPG in `public/images/`, run `npm run images` to create the WebP sizes, then reference `/images/name.jpg`. Record its source in `docs/IMAGE_ASSET_INVENTORY.md`.

**Drawings** (compass, mandala, plans, chart, product outlines) are SVG components in `src/components/illustrations/`. They are teaching diagrams and should be approved by the consultant.

**Products** show a line drawing until `image_url` is set to a genuine product photo.

**Testimonials** appear on the homepage as soon as an approved entry exists; until then the section is not rendered.

The client's original flyers, course PDF and portrait are in `docs/client-source/`, outside the public site.

## Loading and page transitions

| What | Where |
|---|---|
| First-visit loader. Appears only when the first paint takes over 1.8s, and leaves within 1s. | `src/components/loading/BrandLoader.tsx` |
| When navigation feedback appears: bar at 160ms, skeleton at 700ms, "taking longer" message at 8s | `src/lib/navigation-state.ts` |
| Skeleton for each page. Update it when a page's hero or opening section changes shape. | `src/components/loading/RouteSkeleton.tsx` |
| Colours and animation timings | `src/app/globals.css` |

Do not add `loading.tsx` or a route-level `error.tsx`. In this static export, `loading.tsx` appears only after the data has arrived and moves page content into a hidden block of the HTML; `error.tsx` causes hydration errors when its script arrives late. `PageTransition` and `PageErrorBoundary` do both jobs.
