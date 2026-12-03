# DESIGN-RESEARCH.md

Research notes that informed the design system. Each section ends with the **decision** taken for Quantocos. Claims about aesthetics are treated as design heuristics, not proven laws.

---

## 1. Fibonacci ratio and the golden ratio

**What it is.** φ = (1 + √5) / 2 ≈ 1.6180339887. Consecutive Fibonacci numbers (8, 13, 21, 34, 55, 89, 144) approach φ as a ratio. Splitting a length at φ gives 61.8 % / 38.2 %.

**What the evidence supports.** The popular claim that φ is universally "most beautiful" is not well supported — preference studies give mixed results and many celebrated examples are retro-fitted. What φ *does* reliably give a designer is a **single, consistent proportion** that can be reused across type, space and layout so that unrelated decisions feel related. That consistency, not magic, is the value.

**Where it helps on the web**
- **Asymmetric two-column splits** (61.8 / 38.2) read as intentional and give a clear primary column — useful for hero copy + visual, or content + aside.
- **Spacing scales** from Fibonacci numbers produce steps that are distinct enough to signal hierarchy (each ≈ 1.6× the last) without a jump as harsh as doubling.
- **Type scales**: a pure φ scale (×1.618 per step) grows too fast for UI — five steps already exceed 11× base. A **√φ (≈ 1.272) scale**, where every *second* step equals φ, keeps the ratio while providing usable intermediate sizes.
- **Composition**: placing the focal point at a 0.382 / 0.618 intersection (close to, but not the same as, the rule of thirds) gives a calm off-centre balance.
- **Illustration**: the golden spiral (quarter arcs inscribed in Fibonacci squares) is a recognisable, mathematically honest motif — and conveniently, it is a picture of *many small parts accumulating into one ordered whole*, which is exactly the GC³ story.

**Where it does not help:** forms, tables, legal text and navigation should follow content and accessibility needs; forcing φ there harms usability.

**Decision.** φ is used (a) for the 61.8/38.2 grid, (b) for the spacing scale 8–144, (c) as a √φ type scale, (d) for card aspect ratios on feature cards (1 : 1.618), and (e) as the core geometric motif. Forms, tables and legal pages use plain readable layouts.

## 2. Geometric visual systems

Reference patterns: Swiss/International grid systems (one grid, strictly reused), Bauhaus primitive geometry, data-visualisation-led brands (diagrams that explain rather than decorate), and technical drawing (fine 1 px strokes, construction lines, labelled nodes).

Principles extracted:
1. **A small, closed vocabulary.** Circle, arc, node, line, square. Nothing outside it.
2. **Every shape carries meaning.** A ring = the pod; nodes = specialists/tracks; arcs = flow between gates; squares = Fibonacci units of work (credits).
3. **Construction visible.** Showing faint construction lines (the Fibonacci squares behind a spiral) signals rigour and transparency — on-brand for a company whose proposition is published pricing and written scope.
4. **Repetition with variation.** Each capability gets the same ring system with a different node arrangement, so pages are recognisably related yet distinct.

**Decision.** Six capability glyphs built from the same parts (ring + nodes + arcs). One master "pod" diagram (centre node + six orbiting tracks). A five-gate arc diagram. A Fibonacci credit-tile diagram for pricing. All inline SVG, 1–1.5 px strokes, no raster imagery.

## 3. Premium dark interfaces

Observed in high-end technology and automotive sites: very dark (not pure #000) backgrounds, warm off-white text, generous negative space, restrained single accent, thin rules instead of heavy cards, large confident type.

Pitfalls: pure white on pure black causes halation for some readers (especially with astigmatism); thin light text below ~16 px loses legibility; low-contrast "elegant" grey text fails WCAG.

**Decision.** Void Black `#05060A` (near-black with a cool cast), Soma White `#F3EFE6` (warm off-white) for text — contrast ≈ 18.6 : 1. Secondary text never below 4.5 : 1. Body size 17 px minimum, weight 400 (not 300).

## 4. Frosted glass (glassmorphism)

Pattern: translucent fill + `backdrop-filter: blur()` + hairline light border + subtle top highlight. Works only when something visibly sits *behind* the panel; on a flat black page it becomes a grey box.

Risks: contrast varies with what scrolls underneath; heavy blur is expensive on low-end mobile GPUs; browsers without `backdrop-filter` need a solid fallback.

**Decision.** Glass is reserved for: the sticky header, mega-menu panels, the pricing/calculator panels and key feature cards — places where geometry or gradients sit behind. Fill is always dark enough (≥ 0.62 opacity of `#0E1018`) that text contrast passes with *no* backdrop. `@supports not (backdrop-filter)` falls back to an opaque surface. Blur capped at 18 px.

## 5. Light-spectrum edge treatments

Pattern: a thin conic or linear spectrum gradient used as a border (via a masked pseudo-element) — reads like light refracted through glass. Overuse becomes "gamer RGB".

Neat brand fit: the existing Quantocos mark is literally a spectrum ring around a dark disc. The spectrum outline is therefore *the brand mark extended into the interface*, not an arbitrary effect.

**Decision.** Spectrum gradient appears only as **1 px outlines** on: the logo ring, the primary story focal ring, the featured pricing card, the active capability tab and focus-visible states of the main CTA. Saturation lowered (~70 %) and opacity ≤ 0.85. Never as a fill, never animated continuously (one slow rotation on the hero ring only, disabled under reduced motion).

## 6. Edge light and gold accents

Edge light: a 1 px inner top highlight (`inset 0 1px 0 rgba(255,255,255,.07)`) plus a soft outer shadow gives panels a machined, physical edge without skeuomorphism.

Gold: in luxury identity work gold reads premium only when scarce. A muted metallic (`#C9A35B`) beats saturated yellow. A subtle two-stop gradient (`#E4C788 → #B48C45`) suggests metal under light.

**Decision.** Gold is used for: primary buttons, prices and credit numbers, gate markers, the G-number labels, and small key icons. Rule of thumb: ≤ 1 gold element per viewport section besides the CTA.

## 7. Visual storytelling on corporate sites

Effective scroll narratives (product launch pages, annual-report microsites) share traits:
- **One continuous visual object** that changes state between scenes, rather than unrelated illustrations per section.
- **Text leads, visuals follow** — every scene must still make sense as static content (also essential for SEO, screen readers and reduced motion).
- **Short scenes**, each with one idea and one heading.
- **Scroll-triggered state changes, not scroll-jacking.** The page scrolls normally; elements react via IntersectionObserver.

**Decision.** The home page is eight scenes that track one geometric object: scattered nodes (fragmented vendors) → converge to a ring (the pod) → the ring sprouts six track nodes → the ring gains a manager core + credit pool → nodes align on a five-gate arc → Fibonacci tiles become plan pools → seal of commitments → single gold point (the call). Implemented with CSS classes toggled by IntersectionObserver; no animation library. With `prefers-reduced-motion`, every scene renders in its final state.

## 8. Conversion-focused corporate landing pages (B2B services)

Well-established B2B CRO practice:
- **One primary action per page**, repeated at natural decision points (after value proposition, after proof, at the end), with one quieter secondary action.
- **Price transparency near the CTA** reduces "I'll ask later" drop-off for SMB buyers; Quantocos already publishes prices — this is a differentiator to surface, not bury.
- **Risk reversal next to the CTA**: here, the published Pilot Sprint credit-back and no setup/exit fees.
- **Specific over superlative.** The source already avoids invented proof; the design must make *verifiable commitments* feel as strong as testimonials (seal-like treatment, plain numbers).
- **Short forms.** Three to six fields; inline validation on blur/submit, errors linked to fields, focus moved to first error, status announced via `aria-live`.
- **No interruptive pop-ups**; sticky mobile CTA bar is acceptable if dismissible and does not cover content.
- **Answer objections inline** (FAQ near the end of each landing page).

**Decision.** Reusable 11-part landing template (headline → problem → value → visual story → capabilities → how it works → deliverables → commitments → pricing → FAQ → CTA). Primary CTA "Book a Discovery Call" everywhere; secondary is contextual ("Start the 14-day pilot", "See plans and pricing", "Open the credit calculator"). A compact trust row (gates · published price · IP · no setup fee) sits beside every closing CTA. A dismissible mobile CTA bar appears after the hero.

## 9. Accessibility constraints that shape the visuals

- WCAG 2.2 AA: 4.5 : 1 text, 3 : 1 non-text (focus rings, input borders, icons that convey meaning), 24×24 px minimum target size (2.5.8), focus not obscured by sticky header (2.4.11) — handled with `scroll-padding-top`.
- `prefers-reduced-motion`, `prefers-reduced-transparency` (glass becomes opaque), `forced-colors` (borders return as system colours).
- RTL: use logical properties (`margin-inline-start`, `inset-inline-end`) everywhere so `dir="rtl"` mirrors layout automatically; geometry that implies sequence (the gate arc) flips via `scaleX(-1)` with text kept unmirrored.

## 10. Typography research

Candidates evaluated for display: Sora (geometric, circular counters echo the ring motif, wide variable weight range, OFL), Space Grotesk (quirkier), Outfit (softer), Fraunces (serif, more editorial than futuristic).
Body: Inter (already the source's body face; excellent screen legibility, tabular figures).
Labels/numbers: IBM Plex Mono (technical, clear tabular figures for credit values).
Arabic: IBM Plex Sans Arabic (designed as a companion to Plex, harmonises with the mono labels).

**Decision.** Sora Variable (display/headings) · Inter Variable (body) · IBM Plex Mono (labels, credits, prices) · IBM Plex Sans Arabic (ar). All self-hosted via Fontsource, `font-display: swap`, unicode-range subset so only needed scripts download.
