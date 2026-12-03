import type { Landing } from '../types';

/* Source: capabilities/*.html and the home-page capability tabs (CONTENT-INVENTORY §1, §3–8). */

const capProcess = {
  title: 'From brief to release, with a gate between each step.',
  intro: 'The pod does not skip a gate because a deadline moved. It re-scopes at the next gate instead.',
  items: [
    { title: 'Brief', text: 'The property, audience, channels and deadline are written into one scope.' },
    { title: 'Direction', text: 'The pod agrees the treatment and the production route at Gate 2.' },
    { title: 'Production', text: 'Specialists build the items; internal QA checks them at Gate 3.' },
    { title: 'Review and release', text: 'You review at Gate 4, then Gate 5 releases the files and sources.' },
  ],
};
const capFaqHead = { title: 'Before you brief this track.', intro: 'Straight answers on scope, price and what happens at the boundary.' };
const capDeliverablesHead = { title: 'What the pod actually makes.', intro: 'The list is a catalog, not a promise of volume. The brief decides which items run in a given month.' };
const capCta = { title: 'Bring a real brief to the first call.', text: 'We will tell you which track carries it, what the pod can absorb this month, and where the scope ends.' };
const back = { label: 'All six capability tracks', page: 'capabilities' };
const next = { label: 'Plans and pricing', page: 'pricing' };

export const capabilities: Record<string, Landing> = {
  'cap-creative': {
    id: 'cap-creative', kind: 'capability', tracks: ['creative'],
    meta: { title: 'Creative Pod — campaigns, brand and social from $3,000 a month | Quantocos GC³', description: 'Creative Pod: campaign, brand, social and motion work from a named creative team, $3,000 a month for 120 credits at one rate.' },
    eyebrow: 'Capability track · Creative',
    title: 'Creative that carries the brand, not just the campaign.',
    intro: 'A Creative Pod gives you a named creative lead, designers, motion and copy inside one monthly credit pool. Campaigns, social systems and brand work run through the same five approval gates as every other track.',
    value: 'Brand, campaigns and everyday communications, produced by one connected creative team.',
    problems: ['Posts and updates stall behind other work', 'Creative looks different on every channel'],
    scenario: { label: 'month', text: 'A 40-person services firm needs twelve posts, a staff update and a sales deck.' },
    friction: { title: 'Why this work stalls in a normal supplier model.', items: [
      { title: 'The brand drifts between suppliers', text: 'Each freelancer interprets the brand differently, and nobody owns the system between projects.' },
      { title: 'Production queues hide the delay', text: 'The concept is approved, then the files sit in a handover queue with no named owner.' },
      { title: 'Every asset restarts the brief', text: 'A social cut needs the same context as the campaign film, but the context is rebuilt each time.' },
    ] },
    deliverables: { ...capDeliverablesHead, items: [
      { tag: 'Concept', title: 'Campaign concepting', text: 'A single idea carried across film, static, social and sales material.' },
      { tag: 'Performance', title: 'Ad systems', text: 'Repeatable formats with rules, not one-off assets.' },
      { tag: 'Channels', title: 'Social kits', text: 'Platform-ready sets with copy, crops and motion variants.' },
      { tag: 'System', title: 'Brand and identity', text: 'Marks, type, colour, layout and the usage rules around them.' },
      { tag: 'Motion', title: 'Motion and edit', text: 'Films, cutdowns and animated systems built from the same source.' },
      { tag: 'Sales', title: 'Pitch and sales design', text: 'Decks, one-pagers and proposal systems that match the campaign.' },
    ] },
    process: capProcess,
    fit: { title: 'A brand team with more demand than production capacity.', text: 'The Creative Pod fits when the brand system exists but the output cannot keep up, or when a campaign needs one team across film, static and social.', list: ['A campaign with more than one channel', 'A brand that needs a system, not a logo', 'A team that can approve work weekly'] },
    faq: { ...capFaqHead, items: [
      { q: 'Does the pod replace our in-house designers?', a: 'No. It adds production capacity and a system the in-house team can direct. The brand owner stays inside your company.' },
      { q: 'Who approves creative direction?', a: 'Your nominated approver does, at Gates 2 and 4. The pod prepares the options and the rationale, but it does not approve its own work.' },
      { q: 'What if we only need one campaign?', a: 'Start with the Pilot Sprint. It gives 60 credits over 14 days for $1,500, and the fee is credited if you subscribe within 14 days of the pilot ending.' },
    ] },
    back, next, cta: capCta,
  },

  'cap-digital': {
    id: 'cap-digital', kind: 'capability', tracks: ['digital'],
    meta: { title: 'Digital Pod — pages, email, SEO and analytics, $6,000 a month | Quantocos GC³', description: 'Digital Pod: landing pages, lifecycle email, SEO content operations and analytics setup, $6,000 a month for 240 credits.' },
    eyebrow: 'Capability track · Digital',
    title: 'Digital work that ships on the same system as the brand.',
    intro: 'The Digital Pod covers the surfaces your buyer actually touches: pages, email, search content and the measurement that tells you what happened. It is one team with the creative track, not a separate agency handover.',
    value: 'Visibility, engagement and growth through connected digital marketing.',
    problems: ['The website is invisible in search', 'New leads depend on referrals alone'],
    scenario: { label: 'month', text: 'A regional company wants search visibility and a steady content engine.' },
    friction: { title: 'Why this work stalls in a normal supplier model.', items: [
      { title: 'The page and the campaign disagree', text: 'Creative and digital are bought separately, so the landing page undercuts the promise in the ad.' },
      { title: 'Measurement arrives after the spend', text: 'Analytics is instrumented once and never checked against the questions the team actually asks.' },
      { title: 'Content operations depend on one person', text: 'The calendar works until the person holding it leaves, then the cadence stops.' },
    ] },
    deliverables: { ...capDeliverablesHead, items: [
      { tag: 'Web', title: 'Landing pages', text: 'Designed, built and instrumented as one deliverable.' },
      { tag: 'Email', title: 'Lifecycle email', text: 'Sequences, templates and the rules that keep them consistent.' },
      { tag: 'Search', title: 'SEO content operations', text: 'Briefs, publishing cadence and internal linking as a repeatable process.' },
      { tag: 'Measurement', title: 'Analytics setup', text: 'Events, definitions and dashboards tied to the questions the team asks.' },
      { tag: 'CRO', title: 'Experiment design', text: 'A prioritised test queue with a written readout for each result.' },
      { tag: 'Operations', title: 'Content systems', text: 'Component libraries and editorial rules that outlive a single campaign.' },
    ] },
    process: capProcess,
    fit: { title: 'A marketing team whose page and campaign are built by different suppliers.', text: 'The Digital Pod fits when the buyer journey crosses several surfaces and nobody owns the whole path. It also suits a team that wants measurement defined before spend.', list: ['A launch that needs pages and email together', 'A content operation that must survive staff changes', 'Analytics that answers a real question'] },
    faq: { ...capFaqHead, items: [
      { q: 'Do you build in our CMS?', a: 'Yes, where the platform allows a clean component build. The brief records the platform, access and handover requirements before work starts.' },
      { q: 'Can the pod work with our analytics stack?', a: 'Yes. We instrument against the events you already collect, and we document every definition we add.' },
      { q: 'Is SEO content included?', a: "Content operations are included; ranking outcomes are not promised. Search results depend on factors outside any supplier's control." },
    ] },
    back, next, cta: capCta,
  },

  'cap-strategy': {
    id: 'cap-strategy', kind: 'capability', tracks: ['strategy'],
    meta: { title: 'Strategy Pod — positioning, messaging and GTM, $9,000 a month | Quantocos GC³', description: 'Strategy Pod: positioning, message architecture, go-to-market planning and decision memos, $9,000 a month for 360 credits.' },
    eyebrow: 'Capability track · Strategy',
    title: 'Strategy you can hand to the people doing the work.',
    intro: 'A Strategy Pod turns an ambiguous commercial question into a written position, a message architecture and a plan with owners. The output is built for execution inside the same account, not for a shelf.',
    value: 'Research, insight and business intelligence turned into confident decisions.',
    problems: ['Positioning is unclear to the market', 'Every team describes the business differently'],
    scenario: { label: 'month', text: 'A company entering a new segment needs a positioning and messaging system.' },
    friction: { title: 'Why this work stalls in a normal supplier model.', items: [
      { title: 'The deck does not survive Monday', text: 'A strategy is presented, admired and then disconnected from the workstreams that must carry it.' },
      { title: 'Positioning is asserted, not tested', text: 'Teams pick a phrase in a workshop without checking whether the buyer uses the same language.' },
      { title: 'Nobody owns the trade-offs', text: 'Every option is kept open, so the plan has no priority order and no decision record.' },
    ] },
    deliverables: { ...capDeliverablesHead, items: [
      { tag: 'Position', title: 'Positioning', text: 'A written position with the trade-offs made explicit.' },
      { tag: 'Messaging', title: 'Message architecture', text: 'The claims, proof and language a team can reuse.' },
      { tag: 'GTM', title: 'Go-to-market planning', text: 'Sequence, owners and decision points for a launch.' },
      { tag: 'Research', title: 'Research synthesis', text: 'Interview and market material reduced to decisions.' },
      { tag: 'Alignment', title: 'Workshop facilitation', text: 'Structured sessions that end with a record, not a wall of notes.' },
      { tag: 'Governance', title: 'Decision memos', text: 'One page per decision, with the options and the reason.' },
    ] },
    process: capProcess,
    fit: { title: 'A leadership team that has to make a decision and defend it.', text: 'The Strategy Pod fits before a launch, a repositioning or a portfolio choice, when the cost of an unclear decision is higher than the cost of the pod.', list: ['A market entry or repositioning', 'A portfolio or pricing decision', 'A story that sales and marketing must share'] },
    faq: { ...capFaqHead, items: [
      { q: 'How is a strategy engagement scoped?', a: 'The question, the decision date and the output are agreed first. The pod then sizes the work in credits rather than selling an open-ended retainer.' },
      { q: 'Do you run the workshops in person?', a: 'Workshops run remotely by default, with in-person sessions scoped separately. The deliverable is the decision record, not the session itself.' },
      { q: 'What if the answer is to do nothing?', a: 'That is a valid output. A decision memo can recommend stopping, and the pod will say so in writing.' },
    ] },
    back, next, cta: capCta,
  },

  'cap-interactive': {
    id: 'cap-interactive', kind: 'capability', tracks: ['interactive'],
    meta: { title: 'Interactive Pod — 3D, AR, prototypes and demos | Quantocos GC³', description: 'Interactive Pod: experience design, prototypes, 3D, AR and product demos, scoped per client on the same GC³ credit model.' },
    eyebrow: 'Capability track · Interactive',
    title: 'Interactive experiences that survive contact with a browser.',
    intro: 'The Interactive Pod designs and builds the things people click, drag and explore: product demos, 3D scenes, campaign experiences and prototype systems. Scope and credits are agreed per engagement because the build is never the same twice.',
    value: '3D, augmented reality and immersive experiences that connect your business with customers.',
    problems: ['Products are hard to show online', 'Launch pages look like every competitor’s'],
    scenario: { label: 'project', text: 'A manufacturer wants an augmented reality product experience for a trade show.' },
    friction: { title: 'Why this work stalls in a normal supplier model.', items: [
      { title: 'The prototype is the only artefact', text: 'A demo is built for a pitch, then cannot be extended into the real experience.' },
      { title: 'Performance is discovered late', text: 'The 3D scene looks right on a studio machine and fails on a mid-range laptop.' },
      { title: 'Accessibility is added after launch', text: 'Keyboard paths and reduced-motion states are treated as a final clean-up task.' },
    ] },
    deliverables: { ...capDeliverablesHead, items: [
      { tag: 'Design', title: 'Experience design', text: 'The interaction model before the build starts.' },
      { tag: 'Build', title: 'Prototypes', text: 'Testable builds that can become the production system.' },
      { tag: 'Spatial', title: '3D and AR', text: 'Scenes and product viewers with a performance budget.' },
      { tag: 'Demo', title: 'Product demos', text: 'Guided demos that show the product without a sales call.' },
      { tag: 'Motion', title: 'Motion systems', text: 'Interaction motion with reduced-motion states built in.' },
      { tag: 'Access', title: 'Accessibility passes', text: 'Keyboard paths, focus order and contrast checked before release.' },
    ] },
    process: capProcess,
    fit: { title: 'A team that needs to show the product, not describe it.', text: 'The Interactive Pod fits when the experience is the product or the proof. Scope is agreed per client because the build depends on devices, browsers and the performance budget.', list: ['A product demo for sales or investors', 'A campaign experience with 3D or AR', 'A prototype that must become production'] },
    faq: { ...capFaqHead, items: [
      { q: 'Why is this track scoped, not priced?', a: 'Because a product demo and a 3D campaign experience have different build costs. Scoping protects both sides from a price that fits neither.' },
      { q: 'Do you hand over source files?', a: 'Yes. Source files, build notes and assets are released at Gate 5 under the engagement letter.' },
      { q: 'How do you handle performance?', a: 'The brief sets a performance budget and target devices. QA tests against both before release.' },
    ] },
    back, next, cta: capCta,
  },

  'cap-automation': {
    id: 'cap-automation', kind: 'capability', tracks: ['automation'],
    meta: { title: 'Automation Pod — AI agents, workflows and internal tools | Quantocos GC³', description: 'Automation Pod: AI agents, workflow automation, internal tools and evaluation guardrails, scoped per client on one credit model.' },
    eyebrow: 'Capability track · Automation',
    title: 'Automation that removes a step, then proves it did.',
    intro: 'The Automation Pod maps a workflow, builds the agents and integrations that carry it, and leaves behind an evaluation record. Scope is agreed per client, because the right build depends on the systems you already run.',
    value: 'Intelligent agents and connected workflows that take repetitive work off your team.',
    problems: ['Staff re-enter the same data across tools', 'Handoffs break between systems'],
    scenario: { label: 'project', text: 'A sales team wants quote requests routed and tracked without manual entry.' },
    friction: { title: 'Why this work stalls in a normal supplier model.', items: [
      { title: 'The demo works, the workflow does not', text: 'A model is shown on clean examples, then meets the messy exceptions that define the real process.' },
      { title: 'Nobody can explain a failure', text: 'Without an evaluation record, the team cannot tell whether the agent or the handoff failed.' },
      { title: 'Automation adds a new queue', text: 'The tool saves one step and creates a review queue that nobody staffed.' },
    ] },
    deliverables: { ...capDeliverablesHead, items: [
      { tag: 'Map', title: 'Workflow mapping', text: 'The current process written down before anything is automated.' },
      { tag: 'Agents', title: 'AI agents', text: 'Task agents with defined tools, boundaries and escalation paths.' },
      { tag: 'Systems', title: 'Integrations', text: 'Connections to the systems that already hold the work.' },
      { tag: 'Tools', title: 'Internal tools', text: 'Small interfaces for the steps a person still needs to own.' },
      { tag: 'Quality', title: 'Evaluation records', text: 'A written test set and the results for each release.' },
      { tag: 'Control', title: 'Guardrails', text: 'Permissions, logging and a human approval point where risk requires it.' },
    ] },
    process: capProcess,
    fit: { title: 'An operations team with a process that consumes more attention than it should.', text: 'The Automation Pod fits when the workflow is understood well enough to describe, and when a failed step can be detected. It is scoped per client for that reason.', list: ['A repeatable process with clear exceptions', 'A system boundary that can be documented', 'A team willing to own the human approval point'] },
    faq: { ...capFaqHead, items: [
      { q: 'Will the automation work every time?', a: 'No. We map the process, build against a defined test set and report the results. The evaluation record shows what passed and what did not.' },
      { q: 'Who owns the agents and prompts?', a: 'You do, under the IP assignment in the engagement letter. The pod documents how each agent is built and operated.' },
      { q: 'What about data and permissions?', a: 'Access is scoped to the workflow, logged, and reviewed at each release. Sensitive steps keep a human approval point.' },
    ] },
    back, next, cta: capCta,
  },

  'cap-remau': {
    id: 'cap-remau', kind: 'capability', tracks: ['remau'],
    meta: { title: 'REMAU — real estate listing films, floor plans and agent brand | Quantocos GC³', description: 'REMAU: real estate listing films, floor-plan animation, agent branding and portal cutdowns, scoped per client inside GC³.' },
    eyebrow: 'Capability track · REMAU',
    title: 'Real estate media built for the listing, not the showreel.',
    intro: 'REMAU is the real estate track inside GC³: listing films, floor-plan animation, agent brand systems and portal-ready cutdowns. It is scoped per client because a single tower and a 40-listing agency need different production lines.',
    value: 'Marketing and business support built for real estate operations.',
    problems: ['Listings wait for the photographer', 'Every agent uses a different look'],
    scenario: { label: 'month', text: 'A brokerage needs a launch calendar and consistent media across agents.' },
    friction: { title: 'Why this work stalls in a normal supplier model.', items: [
      { title: 'Listings wait for the photographer', text: 'A new instruction sits idle while production is scheduled, and the launch window narrows.' },
      { title: 'Every agent has a different look', text: 'Individual agents assemble their own assets, so the brand fragments across portals.' },
      { title: 'One asset, many formats', text: 'The film, portal cutdown, floor plan and social clip are produced as separate projects.' },
    ] },
    deliverables: { ...capDeliverablesHead, items: [
      { tag: 'Film', title: 'Listing films', text: 'Property films shot and cut for portal, web and social.' },
      { tag: 'Plan', title: 'Floor-plan animation', text: 'Plans animated to show flow and scale.' },
      { tag: 'Brand', title: 'Agent brand systems', text: 'Templates that keep every agent on the same identity.' },
      { tag: 'Distribution', title: 'Portal cutdowns', text: 'One shoot turned into every format the portals require.' },
      { tag: 'Tour', title: '360 tours', text: 'Navigable tours with a consistent interface and captions.' },
      { tag: 'Launch', title: 'Launch kits', text: 'The full set of assets for a new instruction, delivered together.' },
    ] },
    process: capProcess,
    fit: { title: 'A developer, agency or brokerage with a steady flow of instructions.', text: 'REMAU fits when listings are lost to production delay or when agents produce assets independently. Scope is agreed per client against the number of instructions and the formats required.', list: ['A launch calendar with fixed dates', 'A multi-agent brand that must stay consistent', 'A portfolio with recurring media needs'] },
    faq: { ...capFaqHead, items: [
      { q: 'Is REMAU only for developers?', a: 'No. It serves developers, brokerages and agencies. The scope changes with the number of instructions and the formats required.' },
      { q: 'Can you work with our existing photography?', a: 'Yes. Existing assets can be graded, cut and systemised, with new capture scoped where the library is thin.' },
      { q: 'How fast is a listing delivered?', a: 'Delivery timing is agreed in the brief for each instruction. We do not publish a fixed turnaround promise, because it depends on access and format.' },
    ] },
    back, next, cta: capCta,
  },
};
