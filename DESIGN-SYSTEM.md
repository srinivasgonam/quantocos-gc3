# DESIGN-SYSTEM.md

The single source of truth for the Quantocos visual system. Values live in
`src/styles/tokens.css`; this document explains **why** each exists and **where**
it may be used. Change values in the tokens file only, never inline.

Direction: *premium futuristic corporate minimalism — Fibonacci geometry and
controlled light.* Restraint is the brand. Every effect below has a rule that
says when **not** to use it.

---

## 1. Foundations

### 1.1 Ratio

φ = 1.6180339887 · φ⁻¹ = 0.6180339887 (61.8 %) · minor = 0.3819660113 (38.2 %).

φ is used as a *consistency device*, not a claim of beauty: one proportion reused
across grid, type and spacing so unrelated decisions feel related. Forced where
it would hurt usability (forms, tables, legal prose, navigation), φ is **not**
used.

### 1.2 Colour tokens

| Token | HEX / value | Role | Notes |
|---|---|---|---|
| `--void` | `#05060A` | Page background | near-black, cool cast; avoids pure-#000 halation |
| `--void-1` | `#090B11` | Raised band | alternating section rhythm |
| `--void-2` | `#0E1018` | Glass base | surfaces |
| `--void-3` | `#151823` | Hover surface | |
| `--soma` | `#F3EFE6` | Primary text | warm off-white, ≈17.6:1 on void |
| `--soma-rgb` | `243 239 230` | Alpha base | for the opacity ramp below |
| `--text-muted` | `rgb(soma / .74)` | Secondary body | ≈9.9:1 |
| `--text-subtle` | `rgb(soma / .60)` | Captions, labels | ≈6.5:1 |
| `--line` | `rgb(soma / .12)` | Decorative hairlines | non-text |
| `--line-strong` | `rgb(soma / .22)` | Separators | |
| `--line-ui` | `rgb(soma / .44)` | Input borders | ≥3:1 non-text |
| `--gold` | `#C9A35B` | Accent | ≈8.6:1 on void |
| `--gold-light` | `#E4C788` | Accent hover / highlight | ≈12.4:1 |
| `--gold-deep` | `#9C7A3C` | Gradient shadow stop | decorative only |
| `--gold-metal` | `135° #E9CF95 → #C9A35B 46% → #A8813F` | Metallic fill | buttons, bars |
| `--on-gold` | `#05060A` | Text on gold | ≈8.6:1 |

**Spectrum (light refracted through glass), desaturated ≈70%:**

`--spec-1 #FF6B6B · --spec-2 #FFB86B · --spec-3 #F2E06D · --spec-4 #6FE3A0 ·
--spec-5 #66D4F5 · --spec-6 #7D8BFF · --spec-7 #C27DFF`

`--spectrum` (conic) and `--spectrum-linear` (90°) compose them. **Rule:**
spectrum appears only as a **1 px outline** — logo ring, story focal ring,
featured card, active tab, the primary CTA's edge glow (`.btn-glow`, see §2). Never as a fill,
never continuously animated except one slow rotation on the hero ring (disabled
under reduced motion). Saturation ≤ 0.8–0.85.

**Frosted glass:** `--glass-fill rgb(14 16 24 / .66)` (text passes AA with **no**
backdrop), `--glass-fill-strong rgb(14 16 24 / .86)` for menus, `--glass-border
rgb(soma / .10)`, `--glass-blur 16px`, `--glass-sat 140%`. Glass is reserved for
sticky header, mega panels, pricing/calculator panels and a few feature cards —
places with geometry or gradients behind. Under `prefers-reduced-transparency`
the fill becomes opaque and blur drops to 0.

**Edge light:** `--edge-highlight inset 0 1px 0 rgb(255 255 255 / .07)`,
`--edge-rim inset 0 0 0 1px rgb(soma / .06)`, `--edge-shadow 0 21px 55px -21px
rgb(0 0 0 / .8), 0 2px 8px rgb(0 0 0 / .35)` — a machined edge, not skeuomorphism.

**Gold discipline:** ≤ 1 non-CTA gold element per viewport section. Gold marks
**importance** (price, credit number, gate marker, key icon), never decoration.

### 1.3 Typography

| Role | Face | Source |
|---|---|---|
| Display / headings | **Sora Variable** | geometric, circular counters echo the ring motif |
| Body | **Inter Variable** | screen legibility, tabular figures |
| Labels / numbers | **IBM Plex Mono** | credits, prices, G-numbers, eyebrows |
| Arabic | **IBM Plex Sans Arabic** | companion to Plex, applied via `:root[lang^='ar']` |

Scale is a **√φ (1.272)** ladder so *every second step equals φ* — fast enough to
signal hierarchy, slow enough to stay usable:

`13 · 15 · 17 · 21 · 27 · 35 · 44 · 56 · 72 px`

Line-height: display `1.08`, snug `1.236` (= 2×0.618), body `1.618` (φ). Display
tracking `-0.022em`; label tracking `0.14em`. Arabic removes negative tracking
and raises body line-height to 1.75. Body is never below 17 px / weight 400.

### 1.4 Space & layout

Fibonacci spacing: **3 · 5 · 8 · 13 · 21 · 34 · 55 · 89 · 144**. Section rhythm
`clamp(55, 9vw, 144)`; tight `clamp(34, 6vw, 89)`; gutter `clamp(21, 4vw, 55)`.

Container `1220px` (≈754 × φ); reading measure `754px` (≈68ch). Grid split is
`1.618fr / 1fr` (61.8 : 38.2) — `.phi-grid`, reversible with `.phi-grid--rev`.
Radii are Fibonacci: `3 · 8 · 13 · 21 · pill`. Responsive variation replaces the
raw numbers per breakpoint; the ratios, not the pixels, are the constant.

### 1.5 Motion

`--ease-phi cubic-bezier(.382,0,.236,1)` · `--ease-out cubic-bezier(.2,.8,.2,1)`.
Durations `144 · 233 · 610 · 987 ms`. Motion only *enhances* complete static
content. `prefers-reduced-motion` zeroes durations and every scene renders in its
final state; scroll is never hijacked.

---

## 2. Component language

- **Buttons** — `.btn` (ghost, hairline border), `.btn--gold` (metallic, the one
  primary action per decision point), `.btn--text`. Focus = gold ring at ≥3:1.
- **Edge glow** — `.btn-glow`, added to `.btn--gold` on the main CTA of a hero
  or closing band only (home hero + final scene, `PageHero`, `CtaBand`, landing
  hero, contact hero): never the header, footer, mobile bar or mid-page buttons,
  so at most one glows per viewport. A 1 px spectrum ring (≤ 0.85 opacity,
  faded toward the top) plus a soft blurred bloom under the bottom edge.
  Colours are tokens only: gold-light → gold → spec-1 → spec-7 → spec-6 →
  spec-5. **Static at rest**; on hover/focus the bloom brightens and widens,
  the button lifts 1 px and the colours drift (6 s loop), holding where they
  stop. Pressed: bloom tightens and dims. Durations use `--t-base`; reduced
  motion removes drift and lift. Focus keeps the gold ring; forced-colors hides
  the glow. Tune via `--glow-*` in tokens.css.
- **Delivery marquee** — `DeliveryMarquee`, home only, directly under the hero.
  A slow endless strip (70 s loop) of real catalogue deliverables, each with
  its track glyph. Never client names or logos (see Trust: "No invented
  results"). Approved exception to "do not animate continuously": it pauses on
  hover and focus, has a Pause/Play button (WCAG 2.2.2), and renders as a
  static wrapped list under reduced motion.
- **Hero ring video** — home hero only (`src/scripts/hero-video-intro.ts`). Background layer under a dark overlay (radial rgb(5 6 10/.55→.25) + bottom fade to `--void`). Plays once per session (sessionStorage `q-hero-intro`, 3.5 s, muted, no loop) and rests on its last frame; the copy fades up from 2.6 s, 0.11 s apart. Repeat visits, reduced motion, a URL hash or a scrolled load show the last frame with the copy visible; Save-Data, blocked autoplay or a media error show `hero-ring-poster.jpg`. Click or any key skips to the end. Copy visible without JS. (`CrystalBall` remains available but is not used in the hero.)
- **Hero light tunnel** — home hero only (`LightTunnel.astro`). Canvas of gold comets swirling down a fibre tunnel toward the viewer; the vanishing point leans toward the cursor. Fades in when the ring video ends (or at once when the intro is skipped or not played) and replaces the last frame. Under the hero overlay; on-screen/visible-tab only, DPR ≤ 1.5, one still frame under reduced motion.
- **Panels** — `.panel` + `.glass`/`.spec-edge`. Edge light on top, hairline rim,
  soft shadow; spectrum outline only on the featured element.
- **Cards** — hairline border + `rgb(soma / .015)` fill; hover lifts the border,
  not the layout. Aspect ratio 1 : 1.618 on feature cards.
- **Chips** — mono, pill, gold dot; used for verifiable facts (price, credit rate,
  gate count). Never for decoration.
- **Eyebrow / scene index** — mono label; scene index is a gold-ringed numeral
  (01–08) that anchors the storytelling sequence.
- **Geometry** — one closed vocabulary: circle, arc, node, line, square. Every
  shape carries meaning: ring = the pod, nodes = specialists/tracks, arcs = flow
  between gates, squares = Fibonacci credit units. Construction lines are shown
  faintly on purpose (rigour, transparency). Inline SVG only, 1–1.5 px strokes.

Geometry components: `geometry/CapGlyph` (six capability glyphs from the same
parts), `geometry/StoryStage` (scattered → converged), `geometry/PageArt`
(spiral / ring / point variants), `components/Commitments` (seal), plus the
master pod ring and gate arc drawn inline on their pages. `pods/PodCarousel`
extends the language into 3D: a cylinder ring of bent pod cards with guide
rings, spectrum rim and edge light — motion explains the model (drag to turn the
team), and a static ring remains under reduced motion.

---

## 3. Accessibility contract

- WCAG 2.2 AA: text ≥ 4.5:1, non-text ≥ 3:1 (focus rings, input borders, icons).
- Targets ≥ 24 px (44 px for primary controls); focus never obscured by the
  sticky header (`scroll-padding-top`).
- `prefers-reduced-motion`, `prefers-reduced-transparency`, `forced-colors`
  handled; spectrum returns as a system colour in forced-colors.
- RTL: logical properties everywhere; geometry that implies sequence flips via
  `scaleX(-1)` with text kept readable. Mixed-direction text uses
  `unicode-bidi: plaintext` so English fallback copy keeps correct punctuation in
  an RTL page.
- Spectrum and glass are **never** load-bearing for meaning or contrast.

## 4. Rules of restraint (do not)

Do not add colours outside this token set. Do not fill with spectrum. Do not blur
content that must be read. Do not put glass on every card. Do not animate
continuously. Do not force φ into forms, tables or legal prose. Do not invent
imagery — the geometry *is* the imagery.

## 5. Category themes

Categories differ by **design style, not colour**. `src/data/categories.ts`
maps every page to a category (`categoryFor()`); `Base.astro` sets
`<html data-category="…">` (omitted on core pages, so they are unchanged);
`src/styles/categories.css` holds the section rules, scoped to `main`; the hero
composition is the `variant` prop of `PageHero.astro` (defaults per category).

| Category | Pages | Hero variant | Hairline | Style |
|---|---|---|---|---|
| core | home, book, privacy, terms, 404 | default | — | unchanged |
| capabilities | capabilities, cap-* | showcase | `--spec-7` | photo bleeds 61.8 % to the end edge under a scrim, glyph watermark; studio cards, bento deliverables (1.618 : 1 : 1), glyph band |
| solutions | solutions, sol-* | editorial | `--spec-5` | 4:5 portrait on the start side, rule-divided copy; problem → outcome ledger with sticky heading, mono numerals, flat ruled cards, wider rhythm |
| industries | industries, ind-* | panorama | `--spec-4` | 21:9 banner, glass copy panel overlapping it; capability fact strip, stats band with dividers, mirrored value row, horizontal sector cards |
| model | gc3, how, why | blueprint | `--spec-6` | construction grid behind geometry, wide rounded photo panel below; "FIG. 0n" labels, 3 px radii, gridded gate diagram, mono stats |
| pricing | pricing, pilot, calculator, custom-pod | compact | `--spec-3` | centred hero, wide rounded photo panel below (r-21, never round); hairline term rows |
| resources | resources, insights, faq | magazine | `--spec-1` | text masthead under a rule; featured 16:9 story card; list grid with top rules |
| company | about, structure, trust, security, contact | statement | `--spec-2` | display h1, pull-quote intro, golden mosaic (photo + GoldenRect + art); commitments seal after the hero (about, trust) |

Rules: existing tokens only, gold the single accent; the only colour variation
is the category hairline (`--cat-hair`, a `--spec-*` token) on 1 px details:
the featured `.spec-edge` rim and the in-page nav underline, hidden in forced
colours. Photos only from `photos.ts`; where a layout wants more imagery, use
geometry (PageArt, CapGlyph, GoldenRect). Header, mega menu, footer, mobile bar,
locale switcher, breadcrumbs, forms and the home page are never themed. All
rules use logical properties, so RTL mirrors automatically.

### 5.1 Layout systems per category

Each category also has one layout system (CATEGORY-THEMES.md part 2), built from
reusable parts in `src/components/layout/`:

- `TabPanels`: progressive tabs. Every panel is server-rendered in reading order.
  Without JS the tab row stays hidden and the panels stack; with JS you get an ARIA
  tablist with arrow keys, Home/End, and #hash deep links. Used on solutions
  (landing: how / deliverables / engagement; hub: scoping / credits / shared) and
  model (gc3, how).
- `AltRow`: alternating media/text rows, with a photo or geometry as the media.
  Used for industries (landing rows, hub sectors) and the company explore rows.
- `ImageBand`: a full-width photo band with a solid text panel overlapping it. Used
  on company/about.
- `PlanCompare`: the plan table, built from `commercial.ts` only.
- `LpEngagement`: the landing pricing section, placed per layout.
- `.rpanel`: a large r-21 rounded panel. The PageHero `split` variant is the
  solutions hero.

Rules: at most 2 card styles per category, one gold CTA per section, content
unchanged (a text diff of every en-US page against the pre-theme build shows 0
missing strings), and every layout stacks into one column below 960px.
