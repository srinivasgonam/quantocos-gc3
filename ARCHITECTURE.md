# ARCHITECTURE.md

How the Quantocos GC³ site is built, routed, localised and verified. Static
output, no runtime framework, no deployment performed by this project.

Stack: **Astro 7 · TypeScript · semantic HTML · modern CSS · lightweight vanilla
JS · SSG**. Only real dependency is Fontsource (self-hosted fonts). No React, no
animation library.

---

## 1. Directory map

```
quantocos-corporate-v2/
├─ astro.config.mjs          site origin, trailingSlash, static build
├─ src/
│  ├─ pages/
│  │  ├─ index.astro         ← redirect-free home; built from the router too
│  │  ├─ [...slug].astro     single router: every page × every built locale
│  │  ├─ 404.astro           robots/noindex, no mobile bar
│  │  ├─ sitemap.xml.ts      generated from the page registry
│  │  └─ robots.txt.ts
│  ├─ layouts/Base.astro     <head>, SEO, hreflang, JSON-LD, chrome
│  ├─ templates/             LandingTemplate (11-part conversion page)
│  ├─ views/                 Home (8 scenes), Hub, Model, How, Pricing, Pilot,
│  │                         CalculatorPage, CustomPod, Why, Corporate, Library,
│  │                         Contact, Legal
│  ├─ components/            Header, Footer, MobileCtaBar, LocaleSwitcher,
│  │                         PageHero, Blocks, CapabilityTabs, GateStepper,
│  │                         PodCards, CompareTable, Engagement, Commitments,
│  │                         Calculator, EnquiryForm, Faq, CtaBand, Breadcrumbs,
│  │                         Icon, LineItems, Logo
│  │  └─ geometry/           StoryStage, PageArt, CapGlyph (inline SVG)
│  ├─ content/
│  │  ├─ types.ts            Landing / Meta / QA / Tagged shapes
│  │  ├─ en-US/*.ts          home, capabilities, solutions, industries,
│  │  │                      commercial, corporate, hubs, library, legal
│  │  └─ index.ts            pack registry + fallback resolution
│  ├─ data/
│  │  ├─ pages.ts            page registry (id, path, parent, template)
│  │  ├─ commercial.ts       PODS, CREDIT_RATE, PILOT, catalogues (single source)
│  │  ├─ navigation.ts       mega menu + footer nav (one copy, localised)
│  │  ├─ site.ts             COMPANY, SOCIAL, CTA destinations, form endpoint
│  │  └─ redirects.ts        301 map → dist/_redirects
│  ├─ i18n/
│  │  ├─ locales.ts          BCP 47 locale defs + translation status
│  │  ├─ routes.ts           href(), staticPaths(), alternates(), trail()
│  │  ├─ index.ts            useT(), formatUSD/Number/Date, coverage()
│  │  └─ ui/<code>.ts        UI dictionaries (fallback to en-US)
│  ├─ scripts/               nav, tabs, gates, calculator, forms, reveal, story
│  └─ styles/                tokens.css (design tokens) + base.css (primitives)
└─ scripts/                  postbuild.mjs (_redirects), qa.mjs, make-og.mjs
```

## 2. Routing & page registry

`src/data/pages.ts` is the only place a page is declared. `[...slug].astro` calls
`staticPaths()` (`src/i18n/routes.ts`), which crosses **every page × every built
locale** and returns `{ slug, props: { pageId, locale } }`. Adding a page = add
one entry to `PAGES` + its content + a view branch; adding a locale = one entry
in `locales.ts`. URL shape is `/{prefix}/{path}/` with `trailingSlash: 'always'`.

Home is authored twice (root `index.astro` and the router) by design so the root
URL never depends on a redirect.

## 3. Content model

`ContentPack = typeof en-US` (`src/content/index.ts`). A locale without its own
pack resolves to its configured `contentSource` and is flagged `isFallback`,
which is only possible in preview builds. Landing pages share one `Landing`
interface (11 fields) so capabilities, solutions and industries render through a
single template. Commercial facts (prices, credits, catalogues, pilot terms) live
once in `src/data/commercial.ts` and are imported everywhere — no duplicated
numbers.

## 4. Internationalisation

- Seven locales configured (`en-US` default at `/`; `en-GB`, `en-AE`, `en-AU`,
  `fr-FR`, `de-DE`, `ar-AE` at `/xx-xx/`).
- **Translation status** gates publishing: `approved` only by default.
  `in-review / in-translation / not-started` build **only** with
  `QC_PREVIEW_LOCALES=1` and are `noindex` with a preview banner.
- Unreviewed locales show the English source, never machine translation. UI
  dictionaries are deliberately empty until reviewed (`useT` falls back).
- `hreflang` + `x-default` are derived from **published** locales only; the
  selector lists **built** locales and links the equivalent page (no IP redirect,
  no stored preference).
- RTL: logical CSS properties; Arabic font stack via `:root[lang^='ar']`;
  `unicode-bidi: plaintext` keeps mixed-direction copy correct.
- Formatting: `Intl` for USD numbers/dates; currency is USD for every locale
  until regional pricing is approved. No invented offices, phones or prices.

## 5. SEO

Per page (`Base.astro`): unique title + description, canonical, hreflang +
x-default, Open Graph/Twitter with a local `og:image`, `theme-color`, manifest.
JSON-LD: `Organization` + `WebSite` site-wide; `BreadcrumbList` on inner pages;
`Service`/`Offer` with published prices on capability and pricing pages (omitted
for scoped pods). `sitemap.xml.ts` lists published pages only; `robots.txt.ts`
points to it. `404` is `noindex`. No external images, no third-party scripts.

## 6. Interaction layer (vanilla, progressive)

`Header` mega menu + drawer, `LocaleSwitcher`, `CapabilityTabs`, `GateStepper`,
`Calculator`, `EnquiryForm`, `reveal`, `story` — all small ES modules imported per
component. Every component is complete without JS; scripts only add behaviour.

- **Calculator** (`scripts/calculator.ts`): pool slider (snaps to step, updates
  `aria-valuetext`), presets, 23-item estimator, fit-to-pool suggestion, reset.
  Rates/pools/labels read from data attributes rendered from `commercial.ts`.
- **Forms** (`scripts/forms.ts`): submit validation → linked errors + focus to a
  summary; endpoint absent → builds a `mailto:` and states nothing was sent;
  endpoint present → JSON POST, 2xx = success, else error. Never fakes success.
- **Nav/story**: IntersectionObserver state changes only; reduced-motion renders
  the final state; scroll is never locked.
- **Circular pod carousel** (`components/pods/PodCarousel.astro` +
  `scripts/pod-carousel.ts`): a dependency-free port of React Bits' "Circular
  Carousel" cylinder — 3D ring, bent-card tile slices, drift autoplay, momentum
  drag, spring snap, click-to-focus, parallax and rise intro. Renders the six
  pods; `pcchange`/`pcfocus` keep it in sync with the detail tabs. Falls back to
  a static pod grid without JS and to a static ring under reduced motion.

## 7. Forms integration contract

`site.forms.endpoint = null` today (honest mailto fallback). To enable server
delivery, set it in `src/data/site.ts`; the form POSTs JSON:
`{ form, page, submittedAt, name, email, company, outcome, deadline, tracks[],
consent: true }` with `Content-Type: application/json`. A 2xx renders the success
message; any other status renders the error message. No success is shown without
a real 2xx.

## 8. Build, preview, test

```
npm install
npm run dev                         # local dev
npm run build                       # production (en-US only, indexable)
QC_PREVIEW_LOCALES=1 npm run build  # all locales, preview banners, noindex
npm run preview                     # serve dist/
npm run check                       # astro check (0 errors/warnings)
npm test                            # scripts/qa.mjs
```

`npm run build` runs `astro build` then `postbuild.mjs` (writes
`dist/_redirects`, 34 legacy 301s). `scripts/qa.mjs` crawls `dist/`: internal
links and `#anchors` resolve, one `<h1>` per page, title/description/canonical/
lang/viewport present, no `<img>` without `alt`, sitemap/robots clean of
localhost. Current result: **37 pages · 4843 internal links · 280 anchored ·
0 broken**.

## 9. Accessibility & performance

Semantic landmarks, skip link, visible focus, keyboard-operable menus with
Escape/focus return, `aria-live` form status, 44 px touch targets, reduced-motion
/ reduced-transparency / forced-colors support. Static HTML + hashed CSS, fonts
self-hosted with `unicode-range` subsets, inline critical styles per Astro,
no JS framework. SVGs are inline and cheap; no raster imagery beyond brand icons.

## 10. Deployment notes (not performed)

Output is a plain static `dist/`. `_redirects` targets Netlify/Cloudflare Pages.
Set the production origin once via `QC_SITE_URL` (canonicals/hreflang/sitemap
derive from it). Nothing is committed or pushed; all work is local for review.

## 11. Documentation set

`CONTENT-INVENTORY.md` (source facts) · `CONTENT-ISSUES.md` (conflicts, unresolved
items) · `PAGE-MAPPING.md` (source → new) · `DESIGN-RESEARCH.md` (rationale) ·
`DESIGN-SYSTEM.md` (tokens/components) · `ARCHITECTURE.md` (this file).
