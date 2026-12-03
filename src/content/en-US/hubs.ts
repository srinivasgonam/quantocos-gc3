/* Source: capabilities.html, solutions.html, industries.html (CONTENT-INVENTORY §2, §9, §14). */

export const capabilitiesHub = {
  meta: { title: 'Capabilities — six tracks, one subscription | Quantocos GC³', description: 'Six capability tracks on one subscription: creative, digital, strategy, interactive, automation and REMAU real estate media.' },
  eyebrow: 'Capabilities',
  title: 'Six capability tracks. One operating model.',
  intro: 'Most teams buy creative, digital, strategy and automation from four suppliers, then spend the month reconciling them. GC³ puts the six tracks inside one pod, one credit pool and one set of approval gates.',
  stats: [
    { value: '6', label: 'capability tracks with one delivery model' },
    { value: '3', label: 'published pod prices, from $3,000 a month' },
    { value: '$25', label: 'per credit, the same rate across every pod' },
    { value: '0', label: 'setup or exit fees' },
  ],
  tracksHead: { eyebrow: 'The six tracks', title: 'Choose the work, not the org chart.', text: 'Each track is a catalog with its own specialists, not a reseller list. Most engagements start with one track and add a second once the brief is stable.' },
  cards: [
    { page: 'cap-creative', track: 'creative', title: 'Creative', text: 'Campaign concepting, ad systems, social kits, brand systems and motion.' },
    { page: 'cap-digital', track: 'digital', title: 'Digital', text: 'Landing pages, lifecycle email, SEO content operations and measurement setup.' },
    { page: 'cap-strategy', track: 'strategy', title: 'Strategy', text: 'Positioning, message architecture, go-to-market plans and decision memos.' },
    { page: 'cap-interactive', track: 'interactive', title: 'Interactive', text: 'Experience design, prototypes, 3D and AR, and interactive product demos.' },
    { page: 'cap-automation', track: 'automation', title: 'Automation', text: 'AI agents, workflow automation, internal tools and evaluation guardrails.' },
    { page: 'cap-remau', track: 'remau', title: 'REMAU', text: 'Real estate media: listing films, floor-plan animation, agent brand and tours.' },
  ],
  model: {
    eyebrow: 'The model', title: 'One team, assembled around the brief.',
    text: 'A pod is a named manager, specialists from the tracks you bought and AI agents that carry repeatable work. The same pod holds the context from one deliverable to the next.',
    subTitle: 'The brief is written once and reused.',
    subText: 'Scope is agreed at Gate 1 and reported against each month, so the work does not restart with every request.',
    list: ['A named manager owns the account, not a queue', 'Every deliverable passes internal QA before you see it', 'IP assigns to you under the engagement letter'],
  },
  shared: {
    eyebrow: 'Shared by every pod',
    title: 'Six tracks only work as one system if the commercial and quality rules are identical. These are.',
    items: [
      { tag: 'Scope', title: 'A written brief at Gate 1', text: 'Scope, deliverables and a credit estimate are agreed before production starts.' },
      { tag: 'Quality', title: 'Internal QA before your review', text: 'Every item passes Gate 3 before it reaches your desk.' },
      { tag: 'Commercials', title: 'One credit ledger', text: 'Each deliverable draws from one pool at a published rate, with the balance visible.' },
      { tag: 'Ownership', title: 'IP assignment', text: 'Delivered work assigns to you under the engagement letter.' },
      { tag: 'Terms', title: 'No setup or exit fee', text: 'Month to month, with written notice before the next billing date.' },
      { tag: 'People', title: 'Named humans, not a ticket desk', text: 'You work with the manager and specialists assigned to your pod.' },
    ],
  },
  month: {
    eyebrow: 'How a month runs', title: 'Five gates, in the same order every time.',
    text: 'Stages run the month; gates approve each deliverable. The sequence does not change when the work is urgent.',
    items: [
      { title: 'Brief', text: 'You describe the outcome; we return a written scope with a credit estimate.' },
      { title: 'Direction', text: 'The pod presents a route at Gate 2, then produces against it.' },
      { title: 'Internal QA', text: 'Work is checked at Gate 3 before you are asked to look.' },
      { title: 'Your review', text: 'Gate 4 is your review window; comments are logged and resolved.' },
      { title: 'Go-live', text: 'Gate 5 releases the files, with source assets handed over.' },
    ],
  },
  faq: { title: 'The questions that decide the shape of the engagement.', intro: 'If a question is missing, ask it directly and you will get a written answer.', items: [
    { q: 'Can I buy one track without the others?', a: 'Yes. Each track has its own catalog and can run as a single-track pod. The credit rate stays the same.' },
    { q: 'How are the scoped tracks priced?', a: 'Interactive, Automation and REMAU are scoped per client. You get a written scope and a monthly figure before anything starts.' },
    { q: 'What happens when scope changes mid-month?', a: 'Changes are priced in credits at the published rate and approved before work begins. Nothing is added silently to an invoice.' },
  ] },
  cta: { title: 'Start with the work in front of you.', text: 'Tell us the outcome and the deadline. We will map it to a track, a pod and a credit estimate, with the scope written down before production.' },
};

export const solutionsHub = {
  meta: { title: 'Solutions by business outcome | Quantocos GC³', description: 'Four outcome-led solutions — internal and external communications, growth and marketing, business operations — from six capability tracks.' },
  eyebrow: 'Solutions',
  title: 'Start from the outcome, not the deliverable.',
  intro: 'Nobody briefs a supplier because they want a landing page. They want a launch that lands, a team that knows the story, or a process that stops leaking hours. These four pages start at that outcome and assemble the tracks around it.',
  stats: [
    { value: '4', label: 'outcome pages, each mapped to tracks' },
    { value: '6', label: 'tracks available to any solution' },
    { value: '1', label: 'pod, one credit pool, one brief' },
  ],
  head: { eyebrow: 'The four outcomes', title: 'Pick the outcome you are accountable for.', text: 'Each solution names the tracks that usually carry it. The brief decides the mix; no combination is fixed in advance.' },
  cards: [
    { page: 'sol-internal', title: 'Internal communications', text: 'Get a distributed team onto one story, with the assets to carry it.', tracks: ['creative', 'strategy', 'digital'] },
    { page: 'sol-external', title: 'External communications', text: 'Say one clear thing to the market, then back it with proof.', tracks: ['strategy', 'creative', 'digital'] },
    { page: 'sol-growth', title: 'Growth and marketing', text: 'Turn a campaign into a system that keeps producing after launch.', tracks: ['creative', 'digital', 'strategy'] },
    { page: 'sol-operations', title: 'Business operations', text: 'Remove the manual steps between a decision and its execution.', tracks: ['automation', 'digital', 'strategy'] },
  ],
  scoping: {
    eyebrow: 'Scoping a pod', title: 'A custom pod is a blend of tracks with one manager.',
    text: 'When the outcome crosses tracks, the pod is scoped as one brief with one manager and one credit pool. The monthly figure is agreed in writing before the first deliverable.',
    list: ['Tracks are selected against the brief, not sold as bundles', 'Credits are drawn at the published $25 rate', 'Scope changes are approved before work starts', 'The pod can be rebalanced at the next billing date'],
  },
  credits: {
    eyebrow: 'How credits work', title: 'One rate, one pool, visible before work starts.',
    text: 'Every deliverable is priced in credits at $25. The published pools of 120, 240 and 360 credits set the monthly subscription; the statement shows what was drawn and what remains.',
    list: ['$25 per credit, published and fixed', 'Credits are estimated in writing at Gate 1, before production', 'Unused credits stay visible on the monthly statement', 'The 14-day pilot ($1,500, 60 credits) credits back against the first month'],
  },
  shared: {
    eyebrow: 'Shared by all four solutions', title: 'The outcome changes; the operating model does not.',
    items: [
      { tag: 'Scope', title: 'One brief', text: 'The outcome, audience, channels and deadline are recorded once.' },
      { tag: 'Account', title: 'One manager', text: 'A named person owns the account across every track in the pod.' },
      { tag: 'Credits', title: 'One ledger', text: 'Every deliverable draws from the same pool, with a visible balance.' },
      { tag: 'Cadence', title: 'One review rhythm', text: 'Weekly working review, monthly statement, five fixed gates.' },
      { tag: 'Quality', title: 'One quality path', text: 'Internal QA happens before your review, not after it.' },
      { tag: 'Terms', title: 'One written exit', text: 'Month to month, with written notice before the next billing date.' },
    ],
  },
  faq: { title: 'Questions before you choose a route.', intro: 'If your outcome does not match one of the four, it can still be scoped. Ask directly.', items: [
    { q: 'Can a solution span more than one track?', a: 'Yes, and most do. The pod is staffed from the tracks the outcome requires, with one manager and one credit pool.' },
    { q: 'Do I have to choose a solution to start?', a: 'No. You can brief the work directly. The solution pages exist to help you frame the outcome and the tracks it needs.' },
    { q: 'Where does a sector fit in?', a: 'Sector context sits on the Industries pages. The solution describes the work; the industry page describes the buying rhythm around it.' },
  ] },
  cta: { title: 'Name the outcome and the date.', text: 'We will map it to tracks, set a credit estimate and write the scope down before production starts.' },
};

export const industriesHub = {
  meta: { title: 'Industries — real estate, professional services, retail, technology | Quantocos GC³', description: 'Sector pages for real estate, professional services, retail and technology, with the capability mix that fits each one.' },
  eyebrow: 'Industries',
  title: 'Built for the way your sector buys.',
  intro: 'GC³ is not a vertical product. The tracks stay the same; the examples, the proof and the approval rhythm change with the sector. These pages describe how the model meets four common buying patterns.',
  stats: [
    { value: '4', label: 'sector pages with their own examples' },
    { value: '6', label: 'tracks available in any sector pod' },
    { value: '1', label: 'model and one credit rate across all of them' },
  ],
  head: { eyebrow: 'Sector pages', title: 'Four patterns, four starting points.', text: 'Each page describes the recurring work in that sector and the tracks that usually carry it.' },
  cards: [
    { page: 'ind-real-estate', title: 'Real estate and property', text: 'Listing media, agent brand and launch kits, through the REMAU track.', tracks: ['remau', 'creative', 'digital'] },
    { page: 'ind-professional', title: 'Professional services', text: 'Proposal systems, credentials and client communications for firms that sell expertise.', tracks: ['strategy', 'creative', 'digital'] },
    { page: 'ind-retail', title: 'Retail and e-commerce', text: 'Product content, campaign calendars and lifecycle systems built around seasonal peaks.', tracks: ['creative', 'digital', 'automation'] },
    { page: 'ind-technology', title: 'Technology and startups', text: 'Product marketing, demo builds and launch assets for teams shipping fast.', tracks: ['strategy', 'interactive', 'digital'] },
  ],
  who: {
    eyebrow: 'Who it fits', title: 'US SMBs and mid-market teams with recurring work.',
    text: 'The model suits organisations that buy creative and digital work every month, across the US, UK, EU, UAE and ANZ. It is designed for owners and operators who want one accountable team rather than a list of suppliers.',
    list: ['An owner or operator who can approve work', 'Recurring demand, not a single asset', 'A brand or product that can share context', 'A decision rhythm the pod can plan against'],
  },
  conditions: {
    eyebrow: 'Where a pod fits', title: 'Four conditions, checked before a proposal.',
    text: 'If one of these is missing, the honest answer may be a smaller engagement or a different supplier.',
    items: [
      { title: 'Recurring demand', text: 'There is enough work each month to keep a pod busy.' },
      { title: 'A named approver', text: 'One person can say yes at Gates 2 and 4.' },
      { title: 'Shareable context', text: 'Brand, product and audience material can be handed over.' },
      { title: 'A defined outcome', text: 'The result can be written down and measured.' },
    ],
  },
  outside: {
    eyebrow: 'Where it does not fit', title: 'Saying no is part of the model.',
    items: [
      { title: 'A single small task', text: 'One asset or one page does not need a monthly pod; the Pilot Sprint is the better entry point.' },
      { title: 'No approver inside the company', text: 'Without a named decision-maker, work stalls at Gate 2 and the credit pool burns.' },
      { title: 'Regulated advice', text: 'Legal, medical, financial and tax advice requires licensed professionals; the pod produces communication, not regulated counsel.' },
      { title: 'Work that needs permanent on-site presence', text: 'The pod works remotely with overlapping hours; continuous physical presence is outside scope.' },
    ],
  },
  faq: { title: 'Before you place your sector.', intro: 'The model is the same everywhere; the fit is not.', items: [
    { q: 'Do you only work with US companies?', a: 'The site is written for US SMB owners, and the operating geography is the US, UK, EU, UAE and ANZ. If you are outside those markets, ask before briefing.' },
    { q: 'Is there a sector-specific price?', a: 'No. The three published pods carry one price, and the scoped tracks are quoted per client. Sector does not change the credit rate.' },
    { q: 'Can I start with the pilot in my sector?', a: 'Yes. The Pilot Sprint is available across sectors and gives 60 credits over 14 days for $1,500.' },
  ] },
  cta: { title: 'Tell us the sector and the recurring work.', text: 'We will say whether a pod fits, which tracks it needs and what the first month would cover.' },
};
