# V20 redesign report

December 2026, branch `redesign-v20-vastu`, from `main` at `70fc9db`. Before and after screenshots are the JPGs beside this file (old on the left, new on the right).

## What was wrong

- Heroes and cards showed villas, interiors, floor-plan desks and drafting tools, so the site read as architecture or property.
- Most of those pictures were computer-generated; three had no recorded source.
- All six service pages shared one layout and unrelated pictures, such as drafting dividers for Advanced Remedies.
- Nothing showed directions, the mandala or the elements before a visitor reached Learning.
- Some wording claimed more than the client's material supports.

## Design system

- **Concept:** Direction. Elements. Harmony. One line-drawing system on the 9×9 grid, real compasses and natural materials, no buildings.
- **Colour:** teal `#125D60`, deep teal `#173C3B`, ivory `#F8F6EF`, sand `#E8E0D2`, brass `#B39A68` for lines, darker brass `#84693A` where contrast matters.
- **Type:** DM Sans 400, 500, 600. Sizes live in `src/app/globals.css`.
- **Heroes:** editorial split, immersive photograph (Services), compact (property pages, lists, contact, booking).
- **Drawings:** compass dial, Vastu Purusha Mandala, four directional plans, four process stages, five element symbols, Jyotish chart, three product outlines, line work.
- **Interactive:** compass explorer, colour-by-direction wheel, plan reader. All work by keyboard and touch.

## Pages

| Page | Decision | Result |
|---|---|---|
| Home | Redesigned | Compass-dial hero, mandala, Panch Tatva, compass explorer, services, four plans |
| About | Redesigned | Manuscript hero, founder portrait, timeline from client facts, mandala |
| Founder profile | Retained, edited | Genuine portrait and facts kept |
| Vastu Services | Redesigned | Compass hero, a drawing or photograph specific to each service |
| Vastu Visit | Redesigned | Plan reader |
| Vastu Dosh Nivaran | Redesigned | Order of change; what a dosh is and is not |
| Vastu Products (service) | Redesigned | Product drawings |
| Energy Vastu | Redesigned | Light and air diagram, labelled as not a measured energy map |
| Colour Vastu | Redesigned | Pigments and direction colour wheel |
| Advanced Remedies | Redesigned | Carved mandala and 81-part drawing |
| Residential, Commercial, Industrial, Plot | Redesigned | Own plan reader and questions; no profit or safety claims |
| Astrology | Redesigned | Jantar Mantar and a North Indian chart |
| Products and details | Redesigned | Drawings, labelled as drawings |
| Learning and course details | Redesigned | Compass explorer and elements; client fees and modules kept |
| Insights and articles | Restyled | New pictures and headline; article text unchanged |
| Contact, Booking | Retained, restyled | Forms and validation unchanged |
| Case studies | Redesigned | States that none are published; shows teaching plans |
| FAQs, privacy, terms | Retained | New tokens, header and footer |
| Disclaimer | Edited | New photo credits |
| 404 | Restyled | |
| Pricing | Not created | No approved pricing exists |

## Checks

| Check | Result |
|---|---|
| Type check, lint, 26 unit tests, production build | Pass |
| 35 routes at 320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440, 1920px | No horizontal overflow |
| axe (WCAG 2.2 AA rules and best practice) at 390 and 1440px | No violations. Automated checks do not prove full conformance |
| Console errors, failed requests, broken internal links | None |
| 45 interaction checks: menu, keyboard, focus, explorers, search, back and forward, reduced motion, all four enquiry forms with success, server error and no endpoint | Pass, using a local mock endpoint |
| Skeletons for 9 routes | Reviewed against the new layouts. Home at desktop width was not captured |
| Loader | Not changed in V20 and not re-tested |

**Performance.** Median of three runs, 390px, local server, 4× CPU slowdown, 1.6 Mbps, 150ms latency. Laboratory figures, not field data.

| Page | LCP before | LCP after | CLS before | CLS after | Transfer before | after |
|---|---|---|---|---|---|---|
| Home | 1172 ms | 996 ms | 0.000 | 0.031 | 313 KB | 318 KB |
| Services | 816 ms | 800 ms | 0.000 | 0.027 | 328 KB | 334 KB |
| Vastu Visit | 868 ms | 748 ms | 0.000 | 0.000 | 290 KB | 309 KB |
| Learning | 900 ms | 796 ms | 0.053 | 0.058 | 298 KB | 317 KB |
| Booking | 648 ms | 684 ms | 0.000 | 0.000 | 255 KB | 268 KB |

Within the LCP and CLS targets. Layout shift rose slightly on Home and Services. INP needs real visitors.

**Not tested:** Lighthouse (not installed), Firefox (not installed), Safari (not available on Windows), real phones, screen readers.

## SEO, data and security

- Every URL, canonical, sitemap entry and existing structured-data type is kept. Service and property pages gained FAQ data that matches the visible questions. No ratings or reviews were added.
- There is no database, CMS or admin in this codebase, so no data was migrated or changed. `data/natural-vastu.db` was not touched.
- No secrets are in the frontend. Forms never say "sent" without a successful response.

## Removed

- 13 photographs and their WebP copies, listed in `../IMAGE_ASSET_INVENTORY.md`.
- `DirectionExplorer.tsx` and `PanchTatvaExplorer.tsx`, replaced by the new explorers; the unused hero label option.
- No dependencies were added or removed.

## Self-assessment

A designer's judgement, not a measurement.

| Criterion | /10 | Evidence or gap |
|---|---|---|
| Recognisable as Vastu | 9 | Directions, mandala and elements in the first two screens |
| Distinct from property and architecture sites | 9 | No building photographs remain |
| Originality | 8 | Own drawing system |
| Home page | 9 | |
| Service pages differ from each other | 8 | Own visual and feature; the surrounding sections share an order |
| Property pages | 8 | |
| About and founder | 7 | Only one founder photograph exists |
| Astrology | 8 | |
| Products | 6 | No genuine product photographs |
| Learning | 8 | No teaching photographs |
| Insights | 7 | Three articles |
| Contact and booking | 8 | No live endpoint |
| Typography | 9 | |
| Colour | 9 | |
| Mobile | 8 | Emulated only |
| Accessibility | 9 | Automated and keyboard checks |
| Performance | 9 | Table above |
| SEO | 8 | Final domain not set |
| Trust and honest content | 8 | Vastu content awaits approval |
| Brand fit | 7 | Logo is hard to read at header size |

## Decisions that differ from the brief

- **Logo width.** The brief asks for 150 to 160px wide in a 76px bar. The logo is nearly square, so that width would be over 100px tall. It is shown 64px high, about 93px wide. A horizontal version would solve this.
- **Script.** Sanskrit names are romanised; no Devanagari font is loaded.

## Needed from the client

1. A form endpoint. Until then enquiries finish by WhatsApp or email.
2. The final domain.
3. Ajay Gaurh's approval of the direction, guardian, element and colour associations, the plans, the mandala, the Jyotish chart, the 45 Devtas and Marma wording, and the new questions.
4. Photographs of real products, consultations and classes.
5. Confirmation of years of experience (18+ on the site, 20 on one flyer), course fees, the four-stage process, WhatsApp number and social links.
6. Legal review of the privacy policy, terms and disclaimer.
