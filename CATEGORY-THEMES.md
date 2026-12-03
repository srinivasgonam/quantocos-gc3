# CATEGORY-THEMES.md: plan (awaiting approval)

Each category of the site gets its own **design style**: hero composition, picture
positioning, section composition, card style, background treatment, geometry motif and
typographic rhythm. **Colour stays gold-only.** The only colour variation is one existing
`--spec-*` token per category, used as a 1px hairline. Content, prices, forms, header,
footer, mega menu, mobile bar, locale switcher, breadcrumbs and the home page are not
touched.

---

## 0. Baseline and open points to confirm before I start

**A. Uncommitted changes already in the working tree** (from the earlier theme and hero
work; these are what is live on GitHub Pages today):

| Change | Files | Visible effect today | Suggestion |
|---|---|---|---|
| Theme plumbing: `themes.ts`, `data-theme` on `<html>`, pod cards and hub cards; `--t-*` tokens that `--gold*` derive from; SVG gold stops changed to `var(--gold)` | `src/data/themes.ts`, `tokens.css` (THEMES section), `base.css`, `Base.astro`, `PodCards.astro`, `Hub.astro`, `PageArt.astro`, `StoryStage.astro`, `GateStepper.astro`, `Faq.astro` | None. `themeFor()` always returns `'brand'`, so everything resolves to the same gold. | **Keep.** Your new brief says to keep `themes.ts` and `data-theme`. |
| Cream light surface gets a faint gold tint (`color-mix(#f3efe6 93%, accent)`) | `base.css` | Very slight warm shift on light bands. | **Revert to pure `#f3efe6`** (it is a colour change the brief does not allow), unless you like it. |
| Earth-from-space hero replaced the ring video and LightTunnel on the home page | `Home.astro`, `EarthHero.astro` (new); ring video, poster, `LightTunnel.astro`, `hero-video-intro.ts` deleted | Home hero is the Earth. | This came from a separate request, not the themes task. **Keep** (it is live), or tell me to restore the ring video. |
| GitHub Pages deploy workflow | `.github/workflows/deploy.yml` | None locally. | **Keep.** |

I will not revert anything until you confirm the rows above.

**B. Conflicts between the brief and the current code**

1. **Fonts.** Rule 4 says Sora (display) and IBM Plex Mono (labels). The code uses **Inter
   for all three** (`--font-display`, `--font-body` and `--font-mono` in `tokens.css`,
   commit `6e9390a` "Switch typography to Inter"). I will **not change fonts** in this
   task. Tell me if Sora and Plex Mono should come back; that is a one-line token change,
   and it alters every page including home.
2. **MagicBento** is built for the six operating-model pillars (fixed gate, credit and
   agent artwork); it cannot hold deliverables. For capabilities I will give the existing
   deliverables `Blocks kind="tagged"` grid a **bento layout** (CSS only, 1:1.618 feature
   cell) instead.
3. **Extra photos do not exist.** `photos.ts` has **one photo per page** (each photo is used
   once). Proposals that need a 2nd or 3rd photo on the same page (the capability
   "mid-page photo strip" and the company "photo mosaic") will use **geometry** for the
   extra frames (CapGlyph, GoldenRect, PageArt tiles), as rule 6 requires.
4. **`npm run check`** currently reports 2 errors from files inside `_backups/` (a copied
   `nav.ts`). I will exclude `_backups/` in `tsconfig.json`; this is not a site change.
5. **Git.** `category-themes` will branch from `main` with the baseline above committed as
   its first commit ("baseline: live state"), so the theme diff stays reviewable on its
   own. Nothing is pushed or deployed.

---

## 1. Page → category

| Category | Pages (en-US id) | Hero variant | `--spec` hairline |
|---|---|---|---|
| core (unchanged) | home, book, privacy, terms, 404 | current | none |
| capabilities | capabilities, cap-creative, cap-digital, cap-strategy, cap-interactive, cap-automation, cap-remau | `showcase` | `--spec-7` violet |
| solutions | solutions, sol-internal, sol-external, sol-growth, sol-operations | `editorial` | `--spec-5` cyan |
| industries | industries, ind-real-estate, ind-professional, ind-retail, ind-technology | `panorama` | `--spec-4` green |
| model | gc3, how, why | `blueprint` | `--spec-6` indigo |
| pricing | pricing, pilot, calculator, custom-pod | `compact` | `--spec-3` yellow |
| resources | resources, insights, faq | `magazine` | `--spec-1` coral |
| company | about, structure, trust, security, contact | `statement` | `--spec-2` amber |

Locale pages (`/en-gb/…`, `/ar-ae/…`) use their page id, so they inherit the same
category automatically.

**Hairline rule.** The `--spec` colour is decorative, 1px, and used on at most two kinds of
detail per page: the active state of the sticky in-page nav (`lp-toc`), and the rim of the
one featured element. It is **never** the only state indicator: the existing
text/background state stays, so contrast never depends on it. It is hidden in forced-colors.

---

## 2. Categories

### capabilities: "Studio showcase"
- **Hero (`showcase`).** The photo bleeds to the inline-end edge of the viewport, 61.8% wide,
  ~4:3 on desktop. A dark scrim runs from the copy side (gradient from `--void`). Copy sits
  over the scrim on the start side and is not boxed. A large CapGlyph watermark for the track
  (≈377px, 1px strokes, 6% opacity, behind the copy) replaces the current PageArt column.
  Hub: the same with the `c0` photo and the pod ring PageArt as the watermark. Mobile: the
  photo goes on top at full width, 4:3, with the copy below.
- **Picture positioning.** `object-position` from `photos.ts`. The crop is right-weighted;
  RTL mirrors it.
- **Sections.**
  - Deliverables use the bento layout: the first item is a 1:1.618 feature cell spanning
    2 rows, the rest are a 2-column grid, all with the same glass rim.
  - A full-bleed **CapGlyph band** goes between "How" and "Deliverables": the track glyph
    repeated along a 1px construction line, as a geometric strip (in place of a second
    photo).
  - Problem items become large-number "studio cards" with a 13px radius.
- **Cards.** Taller, with a glass rim. The hover lifts the border. The featured card has the
  violet hairline.
- **Background.** Darker hero (scrim) and alternating `--void-1` bands as now.
- **Geometry.** CapGlyph, large and faint.
- **Type rhythm.** The h1 is one step larger (`--fs-display`) and section heads are tighter.

### solutions: "Outcome editorial"
- **Hero (`editorial`).** Reversed φ split: a **tall portrait photo on the inline-start side**
  (38.2%, 4:5, a crop of the 16:9 file via `object-position`), with copy on the end side
  (61.8%). No scrim; there is a 1px rule between the columns. Hub uses `s0` (already
  near-square).
- **Sections.**
  - Problem → value is shown as a **two-column ledger**: "Problem" items on the left, the
    value statement on the right, separated by hairline rules.
  - Numbered blocks become **big numerals** (`--fs-3xl`, mono, `--text-subtle`) with a
    hairline above each item and no card box.
  - More white space: `--section-y` × 1.236 on this category.
- **Cards.** Flat, no fill, top hairline only; the cyan hairline marks the active toc item.
- **Background.** No bands. Alternation uses hairline section rules instead of `--void-1`
  fills (light bands stay where they are today).
- **Geometry.** Minimal: a single PageArt "outcomes" line drawing next to the stats strip.
- **Type rhythm.** Larger leads (`--fs-lg`), narrow measure (`--container-narrow`) for prose
  sections.

### industries: "Sector panorama"
- **Hero (`panorama`).** A **full-width 21:9 photo banner** at the top (inside the page width
  on mobile, full-bleed at ≥960px). The hero copy sits in a **glass panel overlapping the
  bottom edge** of the banner by 89px, aligned to the start side, max 61.8% wide.
  Breadcrumbs stay above the banner.
- **Sections.**
  - **Sector fact strip** directly under the hero: the hub stats (or, on sub-pages, the
    track chips and price chip) as a horizontal mono strip with vertical hairline dividers.
  - **Alternating rows** down the page: the value/fit section and the how-it-works section
    alternate the visual side (PageArt geometry, since there is only one photo per page).
- **Cards.** Wide horizontal cards (image-free) with a green hairline on the featured one.
- **Background.** A faint horizon gradient under the banner (`--void` → `--void-1`).
- **Geometry.** PageArt "sectors".

### model: "Blueprint / systems" (gc3, how, why)
- **Hero (`blueprint`).** **Geometry-led**: large PageArt (spiral, gates or outcomes, as now)
  at 61.8% width on the end side over a **faint construction grid** (1px `--line` grid at
  34px, masked radially). The page photo becomes a **small inset frame** (233px, 3:2,
  13px radius) under the hero copy.
- **Sections.**
  - Process content (GateStepper, steps) gets **diagram framing**: corner ticks,
    mono labels such as "FIG. 01", and the construction grid behind it.
  - The existing in-page photos (`podStaffed`, `rightBuy`) become small inset frames.
- **Cards.** Square-ish (3px radius), outlined, with mono indices; the indigo hairline marks
  the featured panel.
- **Background.** Construction grid on the hero and diagram sections only.
- **Geometry.** Spiral, ring and gate arc, all shown larger.
- **Type rhythm.** Mono labels are more prominent, with tighter, technical spacing.

### pricing: "Clarity" (pricing, pilot, calculator, custom-pod)
- **Hero (`compact`).** **Centred, short hero**: eyebrow, h1 at one step smaller, intro and
  chips, no art column. The page photo shows as a **small round inset** (89px) beside the
  eyebrow so it stays in use without dominating. Tell me if you would rather drop the
  pricing photos entirely.
- **Sections.** Pricing panels and the calculator **move visually up**: the stats strip is
  tighter and the first section starts right under the hero. The comparison and terms are
  shown as a crisp table-like list (hairline rows). Minimal decoration: no bands, no glow
  except the one hero CTA.
- **Cards.** Glass pricing panels as now; the featured plan uses the yellow hairline.
- **Background.** Plain `--void`.
- **Geometry.** None in the hero; credit tiles appear only where they explain credits.

### resources: "Insight magazine" (resources, insights, faq)
- **Hero (`magazine`).** A text-only masthead: a large h1 with a hairline under the eyebrow.
  The page photo becomes the image of a **large featured card** (16:9 on top, title and
  meta below):
  - resources: the featured card is the first library item, with the `p5` photo.
  - insights: the featured card is note 1 with its photo, plus the contents list.
  - faq: the masthead only, with the photo as the featured card above the contents.
- **Sections.** The library becomes a **list grid** with thin top rules, mono meta labels
  (tag · action) and no boxes. Insight notes keep their φ grid, with photos at 16:9.
- **Cards.** Rule-separated, with the coral hairline on the featured card.
- **Background.** Plain; generous white space.
- **Geometry.** Removed from the hero (the magazine is photo- and type-led).

### company: "Corporate statement" (about, structure, trust, security, contact)
- **Hero (`statement`).** Wide margins, a **large statement h1** (`--fs-display`), and the
  intro set as a pull quote. The visual is a **golden-rectangle mosaic** of the page's one
  photo (the 1.618 tile) plus GoldenRect and PageArt tiles (the 1 and 0.618 tiles). No
  invented photos.
- **Sections.**
  - **Commitments/seal is promoted** right after the hero on about and trust (the existing
    Commitments component, already used on landing pages).
  - The claim panels get statement typography.
- **Cards.** Calm, larger padding and wide gutters; the amber hairline is on the seal rim.
- **Background.** One soft band per page at most.
- **Geometry.** GoldenRect and the seal.
- **Contact.** The form and its layout are untouched; only the hero variant changes.

---

## 3. Text wireframes

### capabilities

```
Hub /capabilities/
[breadcrumbs]
|  eyebrow · H1 (display)            ░░░░░░░░ c0 photo bleeding → edge ░░░|
|  lead · [Book ✦] [Pricing]          ░░ scrim ░░  (watermark: pod ring) ░░|
[stats strip]
[6 track cards, studio style, featured = violet hairline]
[model band] [PodCards] [shared bento] [GateStepper] [FAQ] [CTA]

Sub /capabilities/creative/
| eyebrow · H1 · lead · chip · CTAs   ░░░░ c1 photo 61.8% bleeding ░░░░|  (CapGlyph watermark)
[toc · active = violet hairline]
[problem: studio cards] [value φ split + tracks glass]
[how steps] [— CapGlyph band —] [deliverables BENTO ▣▢▢ / ▣▢▢] [catalogue]
[commitments] [engagement] [FAQ] [CTA] [pager]
```

### solutions

```
Hub /solutions/
| ▓ s0 portrait ▓ | eyebrow · H1 · lead · CTAs |
[stats strip + outcomes line]
[outcome cards: flat, top rule]  [scoping ledger] [credits ledger] [shared] [FAQ] [CTA]

Sub /solutions/internal-communications/
| ▓ s1 4:5 ▓ | H1 · lead · chips · CTAs |
[toc · cyan active]
[PROBLEM │ VALUE ledger, 01 02 03 big numerals]
[how · big numerals] [deliverables, rule list] [commitments] [engagement] [FAQ] [CTA]
```

### industries

```
Hub /industries/
[breadcrumbs]
[══════ i0 21:9 panorama, full bleed ══════]
   ┌ glass: eyebrow · H1 · lead · CTAs ┐  ← overlaps banner bottom
[fact strip │ stat │ stat │ stat ]
[sector cards: wide, horizontal] [who: art ⇄ text] [conditions] [outside] [FAQ] [CTA]

Sub /industries/real-estate/
[══════ i1 21:9 ══════]  ┌ glass hero copy ┐
[fact strip: track chips · price chip]
[toc · green active] [problem] [value: text ⇄ art] [how: art ⇄ text] [deliverables] …
```

### model

```
/gc3/  (hub)
| eyebrow · H1 · lead · CTAs   ┊ grid ┊  PageArt spiral (large) ┊ |
| [▢ m1 inset 233px]                                         |
[stats] [pod: text + FIG.01 pod ring + ▢ inset] [tracks tabs] [ledger FIG.02] [gates FIG.03] …

/how-it-works/
| H1 · lead · ▢ m3 inset | gate arc over construction grid |
[stats] [friction] [stages FIG.01] [GateStepper FIG.02] [month] [onboarding] [FAQ] [CTA]
```

### pricing

```
/pricing/  (hub)
            (◯ m4)  eyebrow
            H1 (centred, compact)
            lead · chips · [Book ✦] [Pilot]
[stats, tight] [PodCards, featured = yellow hairline] [calculator glass] [pilot] [terms list] …

/pricing/pilot-sprint/
            (◯ m5) eyebrow · H1 · lead · CTAs   (centred)
[facts] [terms panel] [why] [flow] [example sets] [FAQ] [CTA]
```

### resources

```
/resources/  (hub)
EYEBROW ────────────
H1 (large masthead) · lead · CTAs
[ FEATURED: p5 16:9 / title · meta ]  (coral rim)
[library list grid: rule · TAG · title · text · action]
[checklists] [glossary] [note] [FAQ] [CTA]

/insights/
masthead · [FEATURED note 1: photo 16:9 + title] · [contents list]
[notes 2–4, φ grid, photos 16:9] [FAQ] [CTA]
```

### company

```
/company/  (hub)
H1 statement (display, wide margins)       ┌──────────┬────┐
lead as pull-quote · CTAs                  │ p1 photo │ GR │  golden mosaic
                                           │  1.618   ├──┬─┤  (photo + geometry)
                                           └──────────┴──┴─┘
[COMMITMENTS seal, promoted] [stats] [where] [claim statement] [explore] [FAQ] [CTA]

/trust/
H1 statement · pull-quote │ mosaic (p3 + seal tile + GoldenRect)
[commitments seal] [checks] [gates] [not published] [limits] [CTA]
```

---

## 4. Files

| File | Change |
|---|---|
| `src/data/categories.ts` | **new**: `CategoryId`, `categoryFor(pageId)`, `heroVariantFor(category)` |
| `src/layouts/Base.astro` | add `data-category` on `<html>` (keeps `data-theme`) |
| `src/styles/categories.css` | **new**: all category-scoped rules, `:root[data-category='…']`, tokens only, logical properties, RTL, reduced-motion and forced-colors blocks |
| `src/components/PageHero.astro` | `variant` prop (showcase · editorial · panorama · blueprint · compact · magazine · statement); default = current markup, so core pages are unchanged |
| `src/templates/LandingTemplate.astro` | passes the variant; category hook classes (`lp--bento`, CapGlyph band slot, fact strip); no content change |
| `src/views/Hub.astro` | passes the variant; hook classes; fact strip and featured-card markers |
| `src/views/Model.astro`, `How.astro`, `Why.astro` | blueprint variant; inset-frame class on existing photos; "FIG." labels (decorative, `aria-hidden`) |
| `src/views/Pricing.astro`, `Pilot.astro`, `CalculatorPage.astro`, `CustomPod.astro` | compact variant |
| `src/views/Library.astro` | magazine variant; featured-card wrapper using the existing hero photo |
| `src/views/Corporate.astro`, `Contact.astro` (contact branch only, form untouched) | statement variant; Commitments promoted on about and trust |
| `src/components/geometry/GoldenRect.astro` | only if a `slot`/size prop is needed for the mosaic (no visual change elsewhere) |
| `tsconfig.json` | exclude `_backups/` so `astro check` passes |
| `DESIGN-SYSTEM.md` | new "Category themes" section |
| `src/data/themes.ts` | comment updated to point at `categories.ts` (logic unchanged) |

**Not touched:** `src/content/**`, `src/data/commercial.ts`, `src/data/photos.ts`,
`Header`, `Footer`, `MobileCtaBar`, `LocaleSwitcher`, `Breadcrumbs`, `EnquiryForm`,
`Calculator` internals, `Home.astro`, `Legal.astro`, `404.astro`, the `book` branch of
`Contact.astro`.

---

## 5. QA I will run

- `npm run check` (0 errors), `npm run build`, `npm test` (0 broken links).
- One hub and one sub-page per category plus home at 1440px and 390px: no horizontal
  overflow, one h1, all images load.
- Reduced motion; RTL with `QC_PREVIEW_LOCALES=1` on `/ar-ae/` (mirrored bleed, panorama
  overlap and mosaic).
- AA contrast on hero copy over the scrim and the panorama glass panel.
- Home and core pages unchanged: the HTML of `/`, `/book-a-discovery-call/`,
  `/legal/privacy/`, `/legal/terms/` and `/404.html` is diffed against the baseline build.

---

# Part 2: Layout systems per category (approved 2026-12-03, implemented)

Patterns are studied from the reference sites, never copied: ServiceNow (SN),
TCS, Superside (SS). Every heading, paragraph, price, list item, FAQ and CTA
still renders. Section order keeps problem → value → how → deliverables →
proof → CTA, and the closing CTA stays last. Each category allows at most 2
card styles and one gold CTA per section. Core pages are untouched.

## New shared building blocks (reusable, no per-page copies)

| Component | What it does | Without JS |
|---|---|---|
| `SplitHead` | Section head with the headline on the start side and the intro on the end side (SN) | Pure CSS |
| `TabPanels` | Tabbed sections (SN). The server renders every panel with its own h2/h3, and JS turns them into an ARIA tablist with arrow keys | All panels stack in order, so nothing is ever hidden without JS |
| `ImageBand` | Full-width 21:9 photo band with an overlapping text panel (TCS) | Pure CSS |
| `AltRows` | Rows that alternate image and text (TCS); each image is a photo or a geometry tile | Pure CSS |
| `Bento` | Fibonacci bento grid (SS): one 2×2 feature cell plus 1×1 cells | Pure CSS |
| `RoundPanel` | One large rounded panel, r-21, for wrapping a section (SN) | Pure CSS |

LandingTemplate, Hub, Model/How/Why, Pricing/Pilot/Calculator/CustomPod, Library
and Corporate each pick a `layout` from their category. No page file is copied.
At 390px every layout stacks into one column: tabs become a scrollable tab row,
and the text panels of image bands move under the image.

Legend: `▓` = photo (from photos.ts, rounded rectangle) · `◇` = geometry (PageArt/CapGlyph/GoldenRect) · `[G]` = gold CTA

---

## 1 · CAPABILITIES → Superside showcase

**Sub-page (cap-creative)**
```
HERO  showcase    eyebrow / OVERSIZED h1 ────────────┐  ▓ photo bleeds 61.8% to edge
                  intro · chips · [G] Book · Pricing │  ◇ glyph watermark
─────────────────────────────────────────────────────────────────────────────
PROBLEM           OVERSIZED section heading (fs-display), full width
                  3 studio cards in a row (card style A: label + big numeral)
VALUE             SplitHead (h2 left / fit text right)
                  [ fit checklist ]  [ tracks panel ◇ ]   problems · scenario · [G]
HOW               4 steps on one line (existing stepper)
DELIVERABLES      OVERSIZED heading
                  BENTO  ┌──────────┬─────┬─────┐  feature cell = first item
                         │ feature  │  B  │  B  │  cells = card style B
                         │  2×2  ◇  ├─────┼─────┤  (clear label on top)
                         │          │  B  │  B  │
                         └──────────┴─────┴─────┘  + full catalogue <details>
PROOF             Commitments (existing)
ENGAGEMENT        RoundPanel
FAQ · CTA
```
**Hub (capabilities)**: same hero. Stats row, then six track **showcase cards**
in a bento (first track 2×2, label + glyph + summary + "Open track"), then model,
pods, shared resources, month (gates), FAQ, CTA. Each section has an oversized heading.

## 2 · SOLUTIONS → ServiceNow clean enterprise

**Sub-page (sol-internal)**
```
HERO  split       ┌ breadcrumbs ───────────────────────────────────────────┐
                  │ eyebrow / h1 (start)      │ intro + chips (end)         │
                  │ [G] Book · Pricing        │                             │
                  └────────────────────────────────────────────────────────┘
                  RoundPanel ▓ wide photo (16:9, r-21) under the split
PROBLEM           SplitHead · 3 outcome cards in a clean grid (card style A)
VALUE             RoundPanel: fit text + checklist │ tracks list ◇
HOW → DELIVER.    TabPanels  [ How it runs | Deliverables | Engagement ]
                  each panel: clean grid of card style B
PROOF             Commitments
FAQ · CTA
```
**Hub (solutions)**: split hero + RoundPanel photo. Stats, outcome cards (2-col
clean grid), then TabPanels [Scoping | Credits | Shared] for the hub's own
sections, FAQ, CTA.

## 3 · INDUSTRIES → TCS corporate editorial

**Sub-page (ind-real-estate)**
```
HERO  ImageBand   ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ full-width 21:9 cinematic band ▓▓▓▓▓▓▓▓▓▓▓▓▓
                     ┌ glass text panel overlapping the band ┐
                     │ eyebrow / h1 / intro / [G] Book       │
                     └───────────────────────────────────────┘
                  Fact strip: capabilities involved ◇ ◇ ◇
PROBLEM           AltRows   ◇ GoldenRect │ problem list
VALUE                       fit + checklist │ ◇ tracks panel     (mirrored)
HOW                         ◇ steps diagram │ steps text
DELIVERABLES      Insight-style cards (card style B, ◇ glyph top)
PROOF             Commitments
ENGAGEMENT · FAQ · CTA
```
**Hub (industries)**: ImageBand hero, stats as a divided fact strip, then the
**sectors as AltRows** (row 1: ◇ sector art │ title/text/link; row 2 mirrored …),
who/conditions/outside, FAQ, CTA. The only photo is the hero; the rows use
geometry (no new imagery).

## 4 · MODEL (gc3, how, why) → ServiceNow platform

**gc3**
```
HERO  blueprint   eyebrow / h1 / intro / [G]      │ ◇ PageArt on grid + ▓ 233px inset
STATS             4 stats in a RoundPanel row
PLATFORM          TabPanels  [ The pod | Tracks | Credit ledger | What it is not ]
                  each panel: SplitHead + platform diagram ◇ (FIG. 0n) + list
GATES             RoundPanel holding the GateStepper diagram (FIG.)
FAQ · CTA
```
**how / why** use the same system. **how** has a TabPanels
[Frame | Steps | Meeting | Output] plus the gates in a RoundPanel. **why** has
the comparison table in a RoundPanel and evidence and keys as a clean grid.
The `.block-photo` stays a small framed inset.

## 5 · PRICING → Superside plan clarity

**pricing**
```
HERO  compact     ▓ small rounded inset (144×96, r-13)  ·  centred h1/intro/[G]
CALCULATOR        moved up: RoundPanel with the calculator first ("calculator up front")
PLANS             3 crisp plan cards (card style A), featured plan with --cat-hair rim
COMPARE           simple comparison table built from the same plan data
                  (credits / price / rate rows; no new numbers, read from commercial.ts)
PILOT             RoundPanel: pilot offer + [G]
TERMS             hairline rows (card style B)
FAQ · CTA
```
Moving the calculator before the plans is the one reorder. The comparison
table only re-presents figures that already exist in `commercial.ts`.
**pilot / calculator / custom-pod** share the compact hero, RoundPanel and
hairline rows. Their forms are untouched.

## 6 · RESOURCES → TCS insight magazine

**resources**
```
HERO  magazine    text masthead under a rule (h1 oversized, intro, [G])
FEATURED          large story card: ▓ 16:9 photo on top, tag / title / text / link
GRID              insight-magazine grid, 3 columns: card style A (◇ geometry top, tag, title)
CHECKLISTS        SplitHead + numbered list
GLOSSARY          2-column definition grid
NOTE · FAQ · CTA
```
**insights**: masthead, then the featured note (▓ large image on top), then the
remaining notes as a magazine grid of story cards linking down to the full
note text, which follows in reading order. **faq**: masthead, featured group
card, then groups.

## 7 · COMPANY → TCS corporate statement

**about**
```
HERO  statement   oversized h1 + pull-quote intro │ golden mosaic ▓ ◇ ◇
IMAGE BAND        ImageBand ▓ (the same hero photo, used once only: the mosaic
                  drops the photo when the band shows it) + overlapping
                  text panel = "where we work" statement
TRUST             Commitments seal (wide, after the band)
CLAIMS            statement block (fs-3xl)
EXPLORE           AltRows of the explore links (◇ tiles)
FAQ · CTA
```
**structure / trust / security / contact** use the same statement hero. Each
page's sections run as wide statement blocks alternating with a RoundPanel.
The trust section (Commitments) sits near the top on about and trust. Contact
keeps its form untouched.

---

## Implementation notes
- The PageHero variants from part 1 are reused. New variant: `split` (solutions, SN).
  Industries panorama becomes the ImageBand hero; capabilities and the rest keep theirs.
- The order changes only where noted (pricing: calculator before plans; solutions/model:
  sections grouped into tabs in their original order).
- Card styles: at most 2 per category (A and B above).
- QA as before: check, build, test (0 broken links), 1440/390, RTL, reduced motion,
  forced colours, no-JS (tabs stacked), and core pages identical to the baseline.
