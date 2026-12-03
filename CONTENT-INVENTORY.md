# CONTENT-INVENTORY.md — Quantocos source audit

**Source:** https://rakeshpasupuleati11-bot.github.io/quantocos-website/
**Audited:** 29 November 2026 (full crawl, read-only — the source site was not modified)
**Method:** `sitemap.xml` (30 URLs) + breadth-first crawl of every internal link from every page. The crawl found the same 30 HTML pages; no orphan pages exist. `robots.txt` and `llms.txt` were also read. Disallowed paths (`/portal/`, `/admin/`, `/build.py`, `/site-facts.json`, backups) were **not** fetched.

**Verbatim text of every page** (navigation and footer stripped) is preserved in [`docs/source-extract/`](docs/source-extract/). That folder is the line-by-line reference; this document summarises structure, facts, images and links. The new site's content files in `src/content/en-US/` were written from these extracts.

---

## 0. Global elements (present on every page)

| Element | Content |
|---|---|
| Brand | "Quantocos" wordmark + spectrum-ring mark (`assets/img/quantocos-mark.png`, 238×238: a dark disc inside a full-hue spectrum ring) |
| Primary nav (home) | Solutions (By outcome ×4, By industry ×4), Pricing, How it works (The model: stages/gates, What GC³ is, Six tracks, Pod vs agency vs freelancer; Start here: Pilot Sprint — $1,500, Plans, Credit calculator, Terms in summary), Resources (Library, Insights, FAQ, Glossary, Checklists, About) |
| Header CTAs | "Talk to us" → contact.html; "Book a Discovery Call" → **contact.html on the home page, talk-to-an-expert.html on inner pages** (see CONTENT-ISSUES #4) |
| Mobile drawer | Adds "Start the 14-day pilot — $1,500" → pricing.html#pilot |
| Footer statement | "GC³ — the Global Cloud Capability Center. Creative, digital, strategy, interactive, automation and real estate media on one subscription model." |
| Footer location | "Named specialists work from India, overlapping your business day; some markets are served through independent delivery partners (for example Singapore)." |
| Contact | hello@quantocos.com (only published contact route; **no phone number, no street address**) |
| Social | LinkedIn `linkedin.com/company/quantocos`, Instagram `instagram.com/quantocos/`, Facebook `facebook.com/quantocos`, X `x.com/QuantocosL`, YouTube `youtube.com/@quantocos` |
| Legal line | © 2026 Quantocos Global Systems LLP · registered identifier ACY-3556 |
| Entity disclaimer | LLP is the parent entity of GC³ and responsible for services. Independent contracted delivery partners in some markets are not group offices, subsidiaries or agents and do not speak for it. Marks: GC³, Prism, Apara, April, Friday, CoBridge, Sigma, Qore, HPCF, ASTX, Caksh, QREK, QRT, D3, E2E framework. Products in development are not generally available; no roadmap date is a commitment. Services under a written engagement letter. |
| Footer legal links | Terms, Privacy, Cookies (privacy#cookies), Accessibility (privacy#accessibility), Modern slavery statement (privacy#modern-slavery), Sitemap |
| Strip | "Quantocos Global Systems LLP · GC³ · services under a written engagement letter" |

Verbatim: `docs/source-extract/_global-footer.md`.

---

## 1. Homepage
- **Source:** `/index.html` → **New:** `/`
- **Title / meta:** "Monthly communications team for US SMBs | Quantocos" / "One monthly subscription for internal and external communications: staff updates, customer emails, social posts, web pages and decks. From $3,000 a month."
- **Hero:** eyebrow "GC³ · Global Cloud Capability Center"; H1 "Your communications team. One monthly subscription."; sub "Creative, marketing, digital and everyday business communications, planned and produced by one named pod."; chips "From $3,000 a month · $25 a credit, one rate · Five approval gates". CTAs: Book a Discovery Call (contact.html), Explore capabilities (#pods).
- **02 Why one team:** "Stop coordinating vendors. Start directing one team." Scattered today vs With GC³ comparison across Vendors/Team, Ownership, Standard, Cost, Status (5 rows). Closing line "One connected team. One coordinated workflow. One predictable monthly subscription."
- **03 Capabilities:** six-tab selector. For each pod: price, What it is, Problems it solves (2), Published deliverables with credits (4), Typical month/project (illustrative scenario).
  - Creative — $3,000/120 cr — Social static post 1.5 · Carousel 3.5 · Monthly social pack 17.25 · Brand guidelines 28.75 — "A 40-person services firm needs twelve posts, a staff update and a sales deck."
  - Digital — $6,000/240 cr — On-page optimization 2.25 · SEO article 5.75 · Keyword research & cluster map 7.25 · Technical SEO audit 11.5 — "A regional company wants search visibility and a steady content engine."
  - Strategy — $9,000/360 cr — Messaging framework 11.5 · Competitive landscape analysis 14.5 · Market research report 23 · Brand strategy & positioning 28.75 — "A company entering a new segment needs a positioning and messaging system."
  - Interactive — scoped — 3D product render set 8.75 · 3D product model 17.25 · Social AR filter 17.25 · WebAR product experience 43.25 — "A manufacturer wants an augmented reality product experience for a trade show."
  - Automation — scoped — Simple workflow 3 · Standard workflow 8.75 · Automation discovery & audit 8.75 · Complex workflow 23 — "A sales team wants quote requests routed and tracked without manual entry."
  - REMAU — scoped — Listing films · Floor-plan animation · Portal cutdowns · Agent brand systems (no credits) — "A brokerage needs a launch calendar and consistent media across agents."
- **04 How it works:** Business need → Capabilities → Delivery team (named manager, specialists, AI agents) → Five gates → Deliverables. Gates: Brief approval, Direction selection, Internal QA, Client review, Go-live.
- **05 Build your team:** "Three pods publish their price. Three are scoped in writing before work starts. Every pod runs on the same $25 credit rate." Need-to-pod mapping (Brand & everyday content → Creative; Website, search & demand → Digital; Positioning & research → Strategy; Immersive/automation/real estate → scoped pods). Pilot line: "$1,500 for 60 credits… $1,500 comes off your first month. Unused pilot credits are refunded."
- **06 What you can check — "Built on commitments, not adjectives":** named pod manager; five approval gates; published pricing; IP assignment ("included in the contract pack, not negotiated per project"); DPA and security pack ("Published and available before you sign" — see ISSUES #7); pilot credit-back.
- **Closing CTA:** "Your next communications team is already within reach." "Tell us what the next ninety days have to deliver…" → Book a Discovery Call, See plans and pricing.
- **Images:** `assets/v2/art/gates.svg`, `pricing.svg`, `capabilities.svg` (gold line plates). Not reused; replaced by the new geometric system.
- **Links:** all pods, pricing#calculator, contact.html.

## 2. Capabilities overview
- **Source:** `/capabilities.html` → **New:** `/capabilities/`
- **H1:** "Six capability tracks. One operating model." Intro on four suppliers vs one pod/credit pool/gates.
- **Stats:** 6 tracks; 3 published pod prices from $3,000; $25 per credit; 0 setup or exit fees; 5 gates per deliverable.
- **Track summaries:** Creative (campaign concepting, ad systems, social kits, brand systems, motion) $3,000/120; Digital (landing pages, lifecycle email, SEO content ops, measurement) $6,000/240; Strategy (positioning, message architecture, GTM plans, decision memos) $9,000/360; Interactive (experience design, prototypes, 3D & AR, demos) scoped; Automation (AI agents, workflow automation, internal tools, evaluation guardrails) scoped; REMAU (listing films, floor-plan animation, agent brand, tours) scoped.
- **The model:** pod = named manager + specialists + AI agents; brief written once (Gate 1); manager owns the account; internal QA; IP assigns under engagement letter.
- **Shared by every pod (6):** written brief at Gate 1; internal QA before review; one credit ledger; IP assignment; no setup/exit fee (month to month, written notice); named humans, not a ticket desk.
- **Month:** Brief → Direction (G2) → Internal QA (G3) → Your review (G4) → Go-live (G5).
- **FAQ (3):** buy one track — yes; scoped pricing — written scope + monthly figure first; mid-month scope change — priced in credits, approved first.
- **Image:** `art/capabilities.svg`. **CTAs:** Talk to an expert, See plans and pricing.

## 3–8. Capability track pages (shared template)
Each: breadcrumb, H1, intro, price chip, The friction (3), Deliverables (6, "a catalog, not a promise of volume"), How the month runs (Brief, Direction/G2, Production/G3, Review & release G4/G5 — "The pod does not skip a gate because a deadline moved. It re-scopes at the next gate instead."), Where it fits (3 bullets), FAQ (3), Back/Next links, CTA "Bring a real brief to the first call."

| Source → New | H1 | Price | Friction | Deliverables | Fit | FAQ (facts) |
|---|---|---|---|---|---|---|
| `/capabilities/creative.html` → `/capabilities/creative/` | Creative that carries the brand, not just the campaign. | $3,000 / 120 cr | brand drifts between suppliers; production queues hide delay; every asset restarts the brief | Campaign concepting; Ad systems; Social kits; Brand and identity; Motion and edit; Pitch and sales design | multi-channel campaign; brand needing a system; team that approves weekly | doesn't replace in-house designers; your approver signs G2/G4; one campaign → Pilot Sprint 60 cr/14 days/$1,500 credited if subscribe within 14 days |
| `/capabilities/digital.html` → `/capabilities/digital/` | Digital work that ships on the same system as the brand. | $6,000 / 240 cr | page & campaign disagree; measurement after spend; content ops depend on one person | Landing pages; Lifecycle email; SEO content operations; Analytics setup; Experiment design; Content systems | launch needing pages + email; content op surviving staff change; analytics answering a real question | builds in your CMS where clean; works with your analytics stack; SEO content ops included, **ranking outcomes not promised** |
| `/capabilities/strategy.html` → `/capabilities/strategy/` | Strategy you can hand to the people doing the work. | $9,000 / 360 cr | deck doesn't survive Monday; positioning asserted not tested; nobody owns trade-offs | Positioning; Message architecture; Go-to-market planning; Research synthesis; Workshop facilitation; Decision memos | market entry/repositioning; portfolio/pricing decision; shared sales–marketing story | scoped by question/decision date/output, sized in credits; workshops remote by default, in-person scoped separately; "do nothing" is a valid output |
| `/capabilities/interactive.html` → `/capabilities/interactive/` | Interactive experiences that survive contact with a browser. | Scoped per client | prototype is only artefact; performance discovered late; accessibility added after launch | Experience design; Prototypes; 3D and AR; Product demos; Motion systems; Accessibility passes | product demo for sales/investors; campaign with 3D/AR; prototype → production | scoped because builds differ; source files released at G5; performance budget + target devices set in brief, QA tests both |
| `/capabilities/automation.html` → `/capabilities/automation/` | Automation that removes a step, then proves it did. | Scoped per client | demo works, workflow doesn't; nobody can explain a failure; automation adds a queue | Workflow mapping; AI agents; Integrations; Internal tools; Evaluation records; Guardrails | repeatable process with clear exceptions; documentable system boundary; team owns human approval point | **won't work every time** — evaluation record shows pass/fail; you own agents & prompts (IP assignment); access scoped, logged, reviewed; human approval on sensitive steps |
| `/capabilities/remau.html` → `/capabilities/remau/` | Real estate media built for the listing, not the showreel. | Scoped per client | listings wait for photographer; every agent different look; one asset, many formats | Listing films; Floor-plan animation; Agent brand systems; Portal cutdowns; 360 tours; Launch kits | launch calendar with fixed dates; multi-agent brand; recurring portfolio media | developers, brokerages, agencies; existing photography can be graded/cut; **no fixed turnaround promise** |

Images: `art/creative.svg`, `digital.svg`, `strategy.svg`, `interactive.svg`, `automation.svg`, `remau.svg`, `deliverables.svg` (line diagrams) — replaced by new geometric illustrations.

## 9. Solutions overview
- **Source:** `/solutions.html` → **New:** `/solutions/`
- **H1:** "Start from the outcome, not the deliverable." Stats: 4 outcome pages; 6 tracks; 1 pod/credit pool/brief.
- Outcomes and track mixes: Internal comms (Creative · Strategy · Digital); External comms (Strategy · Creative · Digital); Growth & marketing (Creative · Digital · Strategy); Business operations (Automation · Digital · Strategy).
- **Scoping a pod (custom pod):** blend of tracks with one manager; tracks selected against brief, not bundles; credits at $25; scope changes approved first; rebalance at next billing date; monthly figure agreed in writing before first deliverable.
- **How credits work:** $25 fixed; pools 120/240/360; estimated in writing at Gate 1; unused credits visible on statement; pilot credits back.
- **Shared (6):** one brief, one manager, one ledger, one review rhythm (weekly review, monthly statement, five gates), one quality path, one written exit.
- **FAQ (3):** solutions span tracks; no need to choose a solution; sector context on Industries pages.

## 10–13. Solution pages (shared template)
| Source → New | H1 | Tracks | Friction | Deliverables | Process | Fit / limits | FAQ facts |
|---|---|---|---|---|---|---|---|
| `/solutions/internal-communications.html` → `/solutions/internal-communications/` | Get the whole team telling the same story. | Creative · Strategy · Digital | every function rewrites; leadership film one-off; managers get a slide not a script | Message architecture; Leadership video; Town-hall visuals; Manager toolkits; Onboarding library; Change communications | Narrative review → Production set → Internal QA → Rollout support ("A quarterly narrative, produced monthly") | change programme with date; leaders willing to be filmed; internal approver. Less useful when message undecided | intranet access usually not needed; remote filming default, in-person scoped with travel/crew; sensitive announcements limited to named pod + approver |
| `/solutions/external-communications.html` → `/solutions/external-communications/` | One story, told the same way everywhere. | Strategy · Creative · Digital | written by committee; story changes by channel; launch ends at launch | Narrative and proof; Launch sequencing; Campaign assets; Spokesperson materials; Announcement pages; Issues templates | Position & proof → Sequence (G2) → Production → After-launch | launch/funding/market entry; founder as voice; internal approver. **Does not replace media relations or legal review** | no media relations; writes announcement copy; legal review is a required gate |
| `/solutions/growth-marketing.html` → `/solutions/growth-and-marketing/` | A campaign that keeps producing after launch. | Creative · Digital · Strategy | assets for one placement; page & ad disagree; nobody owns test queue | Performance creative; Landing pages; Lifecycle email; Measurement plan; Test queue; Content operations | Brief & baseline → Build the set → Run & read → Rebalance | multi-channel campaign; analytics access + owner; monthly decision rhythm. **Not a media buying team** | **no performance promise**; no media buying; result defined at Gate 1, else "observation" |
| `/solutions/business-operations.html` → `/solutions/business-operations/` | Remove the step, then prove the time came back. | Automation · Digital · Strategy | handoff has no owner; report rebuilt monthly; new tool adds queue | Workflow map; AI agents; Internal tools; Reporting; SOP library; Evaluation records | Map → Design (G2) → Build & test (G3) → Release & record | stable workflow; system access; named approver. Not a licence to automate a process nobody understands | doesn't always work — evaluation record; you own agents; scoped per client |

## 14. Industries overview
- **Source:** `/industries.html` → **New:** `/industries/`
- **H1:** "Built for the way your sector buys." GC³ is not a vertical product.
- Sectors & mixes: Real estate (REMAU · Creative · Digital); Professional services (Strategy · Creative · Digital); Retail & e-commerce (Creative · Digital · Automation); Technology & startups (Strategy · Interactive · Digital).
- **Who it fits:** "US SMBs and mid-market teams with recurring work… across the US, UK, EU, UAE and ANZ." Owner/operator approver; recurring demand; shareable context; decision rhythm.
- **Four conditions:** recurring demand; named approver (Gates 2 & 4); shareable context; defined outcome.
- **Where it does not fit:** single small task (→ Pilot Sprint); no approver; regulated advice (legal, medical, financial, tax); permanent on-site presence.
- **FAQ:** not US-only — operating geography US, UK, EU, UAE, ANZ, ask if outside; **no sector-specific price**; pilot available across sectors.

## 15–18. Industry pages (shared template)
| Source → New | H1 | Tracks | Deliverables | Process | FAQ facts | Next link |
|---|---|---|---|---|---|---|
| `/industries/real-estate.html` → `/industries/real-estate/` | Every listing launches on time, in one brand. | REMAU · Creative · Digital | Listing films; Floor-plan animation; Agent brand systems; Portal cutdowns; 360 tours; Launch kits | Instruction intake → Treatment (G2) → Production & QA → Launch release (G5) | same as REMAU FAQ; no fixed turnaround | REMAU track |
| `/industries/professional.html` → `/industries/professional-services/` | Win the work with the same rigour you deliver it. | Strategy · Creative · Digital | Proposal system; Credential decks; Thought leadership; Client onboarding; Website; Pitch support | Audit → System design (G2) → Build (G3) → Maintain | confidentiality — case material only as approved; partner approval agreed at G1; firm keeps subject expertise and final approval. Does not replace BD or legal review | External comms |
| `/industries/retail.html` → `/industries/retail-ecommerce/` | Seasonal demand, without the seasonal scramble. | Creative · Digital · Automation | Campaign calendar; Product content; Lifecycle email; Seasonal launches; Social systems; Reporting | Calendar lock → System build (G2) → Production waves → In-season support | peak volume agreed in credits; physical shoots quoted separately; platform template build where clean. Not merchandising/media buying | Growth & marketing |
| `/industries/technology.html` → `/industries/technology-startups/` | Explain the product before the market asks twice. | Strategy · Interactive · Digital | Product marketing; Demo builds; Launch assets; Website; Investor materials; Developer content | Release review → Message update → Asset build → Release (G5) | deep reference docs stay with engineering; real data only with approved environment, synthetic default; narrative & materials but **no fundraising advice or introductions** | Interactive track |

## 19. GC³ model
- **Source:** `/gc3.html` → **New:** `/gc3/`
- **H1:** "One subscription. One pod. One credit ledger." GC³ = Global Cloud Capability Center.
- **Pod staffing:** one manager accountable; specialists from bought tracks; AI agents inside documented workflow; internal QA before review. Pod assembled once against brief and stays together.
- **Credit ledger:** $25 across every pod; pools 120/240/360; unused credits visible before next cycle; no setup/exit fee. Monthly statement shows drawn, remaining, rebalanced.
- **Five gates:** G1 Brief approval (scope, deliverables, credit estimate in writing); G2 Direction selection; G3 Internal QA; G4 Client review (comments logged and resolved); G5 Go-live (files, sources, handover notes). "A gate is a decision, not a status update."
- **What GC³ is not (6):** not an agency retainer; not a freelancer marketplace; not a software licence; not an open-ended queue; not a fixed turnaround promise; not a substitute for licensed advice.
- **FAQ:** **no minimum term** (month to month, written notice); unused credits visible, rollover/refund per engagement letter; change tracks at a billing boundary.

## 20. How it works
- **Source:** `/how-it-works.html` → **New:** `/how-it-works/`
- **H1:** "Stages run the month. Gates approve each deliverable."
- **Friction:** work starts before scope; review after production; nobody sees the balance.
- **Five stages:** Discover, Direction (G2), Produce, Review (G3+G4), Release (G5).
- **Gates:** G1–G5 each with a named approver.
- **A month:** Monday brief (Week 1); Weekly review; Credit check; Monthly statement; Rebalance point; Written change.
- **Onboarding (first two weeks):** Kickoff; Access and brand; First brief (G1); First gate (G2→G3 within agreed window). Onboarding, brand ingestion, brief clarification and asset handover not charged as extras.
- **FAQ:** first brief usually ready in week one, first deliverable through gates in week two (depends on access/approvals); G4 window agreed in engagement letter, not delivery promise; missed gate → work waits, no silent credit use.

## 21. Pricing (incl. Pilot Sprint, calculator, terms)
- **Source:** `/pricing.html` (+ `#pilot`, `#calculator`, `#terms`) → **New:** `/pricing/`, `/pricing/pilot-sprint/`, `/pricing/credit-calculator/`, `/pricing/custom-pod/`
- **H1:** "Three plans. Published prices." 120 cr $3,000 · 240 cr $6,000 · 360 cr $9,000. "One credit is $25 of published catalog work."
- **Calculator:** range slider **min 20, max 480, step 20, default 120**; output = credits × $25; presets Creative 120, Digital 240, Strategy 360, Pilot 60. "This is arithmetic, not a quote, and it does not include anything outside the published catalog."
- **Published example line items:** Social static post 1.5 cr $37.50; Website or landing page copy 3.5 cr $87.50; Landing page design, copy and build 17.25 cr $431.25; Monthly social pack (12 posts) 17.25 cr $431.25; Explainer video 60–90 s 28.75 cr $718.75. "The pod manager estimates the month in credits before work starts."
- **Pilot Sprint:** $1,500, 60 credits, 14 days; real engagement with a real brief; credited against first month if subscribe within 14 days of pilot ending; unused pilot credits refunded; ends on its own, no lock-in; scope agreed in writing first. Pilot CTA → `contact.html?plan=pilot`.
- **Terms in summary:** no setup/exit fee, month to month with written notice; never charged as extras: onboarding, brand ingestion, brief clarification, asset handover, monthly pod review; change requests priced in credits and approved first; not included: media spend, third-party licences and travel billed at cost with approval.
- **FAQ:** why three priced / three scoped; rollover per engagement letter; pilot credited.

## 22. Why Quantocos
- **Source:** `/why-quantocos.html` → **New:** `/why-quantocos/`
- **H1:** "One accountable team beats four suppliers." Comparison table (8 rows × Freelancer / Agency retainer / In-house hire / GC³ pod): Who you brief; How scope is set; How price works; When work stalls; Where quality is checked; Who owns the output; Speed to start ("First brief in week one"); Best when.
- **Economics:** $3,000/120, $6,000/240, $9,000/360; $25; no setup/exit fee; scoped tracks quoted in writing.
- **Six conditions:** fewer handoffs; named manager; visible credits; fixed gates; honest limits (media buying, regulated advice, permanent on-site work outside); written exit.
- **FAQ:** **not necessarily cheaper than an agency** — claim is transparency and fewer handoffs; doesn't replace in-house team; can run alongside an agency.

## 23. Resources
- **Source:** `/resources.html` (+ `#checklists`, `#glossary`) → **New:** `/resources/`
- Four briefing checklists: Brand; Audience; Asset; Approval (who signs G2 & G4).
- Glossary (14 terms): Pod, Credit, Gate, Stage, Brief, Scope, Rebalance, Statement, Published pod, Scoped pod, Pilot Sprint, Internal QA, Review window, IP assignment — definitions preserved verbatim in content files.
- Note: "We do not publish sample client results, named case studies or benchmarks we cannot verify."
- FAQ: checklists usable without being a client — no email gate; checklists double as brief template.

## 24. Insights
- **Source:** `/insights.html` → **New:** `/insights/` (four notes kept on one page with anchors `#cost`, `#gates`, `#pods`, `#measure`)
- Notes: "What work costs when it is priced in credits"; "Gates are slower than deadlines, on purpose"; "Why a pod is not a small agency"; "Measuring creative work without inventing numbers" (3 paragraphs each, verbatim).
- FAQ: client work published only with written permission; quotable with attribution to Quantocos Global Systems LLP and a link.

## 25. FAQ
- **Source:** `/faq.html` → **New:** `/faq/`
- 4 groups, 19 Q&As: Pricing (5), The model (5), Working together (5), Legal and ownership (4). Notable facts: "Named specialists work from India, overlapping your business day"; AI agents do not approve work or replace the named manager; operating geography US, UK, EU, UAE, ANZ; Singapore partner example; **"We do not claim certifications we do not hold."**

## 26. Company
- **Source:** `/company.html` → **New:** `/company/` (About) + `/company/structure/` (Structure & identity) + `/trust/` (Trust & quality)
- **Facts:** Legal name Quantocos Global Systems LLP; registered identifier ACY-3556; parent entity of GC³ responsible for services; marks list; delivery partners independent, not group offices.
- **Quality — four checks:** Brief standard; Specialist review (second specialist in track); Internal QA (G3); Record (QA outcome & review comments recorded).
- **Where we work:** operating geography US, UK, EU, UAE, ANZ; specialists in India; delivery partners e.g. Singapore; contact hello@quantocos.com; products list; in-development disclaimer.
- **Certifications note:** "We do not claim certifications, security accreditations or client results we cannot evidence."
- **FAQ:** one company (parent) not a group of subsidiaries; sessions remote by default; concerns to hello@quantocos.com with engagement reference, logged and answered in writing.

## 27. Contact
- **Source:** `/contact.html` → **New:** `/contact/`
- **H1:** "Talk to a person who can scope the work." Routes: Email; Send a brief (form); Working session (30–45 minutes → talk-to-an-expert).
- **Form:** Name*, Work email*, "What do you need, and by when?"*, consent checkbox*. **No server endpoint** — prepares an email in the visitor's mail app (mailto:hello@quantocos.com).
- **Entity details:** legal name; ACY-3556; email; working location; engagement letter.
- **FAQ:** no phone — email first so brief stays in writing; NDA can be sent with the first message.

## 28. Talk to an expert
- **Source:** `/talk-to-an-expert.html` → **New:** `/book-a-discovery-call/`
- **H1:** "Bring one real brief to the call." 30–45 minutes · written follow-up · no obligation.
- **Bring:** outcome; date and why; constraints (brand, systems, approvers, budget).
- **Form:** Name*, Work email*, Company*, Outcome*, Deadline & why*, Constraints (optional), consent*. No scheduling endpoint — prepares email; team replies with times.
- **Next:** Reply (2–3 session times) → Session (30–45 min) → Written view (scope + credit estimate) → Your decision (pilot/subscription starts at G1, or keep the summary).
- **FAQ:** pod manager + lead-track specialist attend; not ready to buy is fine; recording with consent, not used in marketing without written permission.

## 29. Privacy policy
- **Source:** `/privacy.html` → **New:** `/legal/privacy/` — **text preserved verbatim** (legal content is not rewritten).
- Sections: Who we are (controller: the LLP); What this site collects (static, no account, no advertising cookie, no analytics; host logs; forms prepare an email); Enquiry use; Lawful bases (UK/EU); Cookies (only reduced-motion preference in local storage); Retention (up to **24 months** for non-engagement enquiries); Sharing; Your rights (answered within one month); Security; Children (under 16); Accessibility (WCAG 2.2 AA target, no third-party audit); Modern slavery statement; Changes and contact.

## 30. Terms of service
- **Source:** `/terms.html` → **New:** `/legal/terms/` — **text preserved verbatim**.
- Sections: scope (engagement letter + MSA prevail); plans and credits; Pilot Sprint; scope/gates/review; IP (assigns on full payment, sources at G5; tools/methods remain LLP's with licence); AI use and assurance (client material not used to train a public model; AI assurance note in contract pack); confidentiality (mutual NDA before first call, DPA before client data); acceptable use; liability (cap in MSA); term/termination/law (governing law in MSA). **Last reviewed 27 November 2026.**

## 31. `llms.txt` (machine-readable summary, not a navigable page)
- Contains pricing, a 127-item "GC3 Service SLA, Credit & Value Matrix v0.2" catalogue and Q&As. **Several statements contradict the HTML pages** (credit = billable hour; credits reset monthly; 48 business-hour G4 window; pages that no longer exist; back-office/SOC services). Recorded in CONTENT-ISSUES; **not used as a source of facts** for the new site except where an item also appears on an HTML page.

---

## Source image inventory

| Asset | Use on source | New site |
|---|---|---|
| `assets/img/quantocos-mark.png` (spectrum ring) | Logo | Rebuilt as inline SVG (same concept: dark disc, spectrum ring) — PNG kept in `public/brand/` |
| `assets/img/favicon.png`, `apple-touch-icon.png` | Icons | Reused (`public/brand/`) + new SVG favicon |
| `assets/img/og-v2.jpg` (bright illustration, person + robot) | Social share image | Not reused — off-palette for the new identity; new OG image generated from the geometry system |
| `assets/v2/art/*.svg` (18 gold line-art plates) | Page illustrations | Replaced by the new purpose-built geometric illustrations (no unrelated imagery) |
| `assets/fonts/Inter-var-latin.woff2` | Body font | Inter retained as body face (self-hosted via Fontsource) |

No photography, client logos, testimonials, case studies or team portraits exist on the source — none were added.
