# Image inventory and licences

Updated December 2026 for the V20 redesign. Every image is stored in `public/images/` and served as WebP at 400, 800, 1200 and 1600px by `npm run images`. Nothing is hotlinked.

## Photographs (Unsplash licence)

[Unsplash licence](https://unsplash.com/license): free for commercial use, attribution not required. Creators are credited on `/disclaimer` anyway. None of these is presented as a Natural Vastu client, product, employee or consultation.

| File (.jpg) | Source and creator | Size | WebP at 800px | Used for | Alt text |
|---|---|---|---|---|---|
| `vastu-directional-compass` | [Chris Lawton](https://unsplash.com/photos/4ozvhBh2LoY) | 1600×1066 | 27 KB | Vastu Visit, share image, products/insights/contact/booking share image | Open brass compass in low sunlight on weathered wood |
| `brass-compass-closeup` | [focal insight photography](https://unsplash.com/photos/kHLfwJ252yY) | 1600×2400 | 59 KB | Home hero dial; article: What to Expect | Brass compass on woven cloth |
| `antique-compass-dial` | [Luella Wong](https://unsplash.com/photos/9CyTsG4GpjU) | 1600×1065 | 27 KB | Services hero | Antique compass dial marked with the eight directions |
| `panch-tatva-earth` | [engin akyurt](https://unsplash.com/photos/in8CoZMm8io) | 1600×2400 | 131 KB | Panch Tatva (Home, Learning) | see `src/data/elements.ts` |
| `panch-tatva-water` | [Jo Szczepanska](https://unsplash.com/photos/Zo6KoEAVF_k) | 1600×1069 | 33 KB | Panch Tatva (Home, Learning) | see `src/data/elements.ts` |
| `panch-tatva-fire` | [Sonika Agarwal](https://unsplash.com/photos/SqeJSuNUwIg) | 1600×1066 | 7 KB | Panch Tatva (Home, Learning) | see `src/data/elements.ts` |
| `panch-tatva-air` | [Bharath Kumar](https://unsplash.com/photos/h-tSpD7gWyg) | 1600×2000 | 6 KB | Panch Tatva (Home, Learning) | see `src/data/elements.ts` |
| `panch-tatva-space` | [Sonny Mauricio](https://unsplash.com/photos/kIr8e-01eAw) | 1600×2400 | 13 KB | Panch Tatva (Home, Learning) | see `src/data/elements.ts` |
| `jantar-mantar-dial` | [Ravi Kumar Meena](https://unsplash.com/photos/0k3ohtAd7DU) | 1600×2134 | 49 KB | Astrology hero; article: Residential Spaces | Stone sundial at Jantar Mantar in Jaipur under a clear sky |
| `jantar-mantar-marble` | [Ibrahim Rifath](https://unsplash.com/photos/bWt9MtW1PT4) | 1600×1066 | 42 KB | Learning hero; Foundations course hero; Astrology share image | Marble scales of an astronomical instrument at Jantar Mantar, Jaipur |
| `stone-mandala-ceiling` | [Vikramaditya Singh Rathore](https://unsplash.com/photos/5b8kEcuAjoM) | 1600×2070 | 209 KB | Advanced Remedies | Concentric carving on an old stone ceiling, set inside a square |
| `pigment-bowls` | [Nina Luong](https://unsplash.com/photos/bj0J8RftIK4) | 1600×1066 | 43 KB | Colour Vastu | Metal bowls of yellow, red, violet and pink pigment |
| `terracotta-lamps` | [VD Photography](https://unsplash.com/photos/CHNCCEnC74A) | 1600×1066 | 29 KB | Article: Non-Demolition Remedies | decorative on listing |
| `palm-leaf-manuscripts` | [Jepretualang](https://unsplash.com/photos/Dzqq4IOXToA) | 1600×1066 | 54 KB | About hero; Astrology and Nadi course hero | Stacked palm-leaf manuscripts with inscribed writing |

To confirm: the page for `palm-leaf-manuscripts` is titled "A stack of old books" and names neither script nor origin, so the site does not claim any.

## Client originals

| File | Source | Used for |
|---|---|---|
| `natural-vastu-logo.png` | Client-supplied logo, unaltered | Header, footer, loader, metadata |
| `founder-ajay-gaurh.jpg` | `docs/client-source/portrait-ajay-gaurh.jpeg` | Home, About, founder profile |
| `docs/client-source/*` | Client flyers, portrait and course PDF | Kept as source records; not published |

## Original drawings

Drawn for this site as SVG components in `src/components/illustrations/`: compass dial, Vastu Purusha Mandala, directional plans, process stages, element symbols, Jyotish chart, product drawings and line work. All need Ajay Gaurh's review; see `redesign-v20/REPORT.md`.

## Removed in V20

Recoverable from git (`70fc9db`). `about-interior`, `hero-commercial`, `hero-indian-home`, `hero-industrial`, `space-residential`, `space-plot`, `course-vastu-study`, `insight-remedies`, `service-dosh-nivaran`, `service-advanced-remedies`, `service-colour-vastu`, `service-products`, `service-vastu-visit`. Most were computer-generated villas and interiors; three had no recorded source. No source file refers to them any more.
