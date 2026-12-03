/* Source: gc3.html, how-it-works.html, pricing.html, solutions.html#scoping, why-quantocos.html
   (CONTENT-INVENTORY §19–22). */

export const gc3 = {
  meta: { title: 'The GC³ model — one pod, one credit rate | Quantocos GC³', description: 'GC³: one pod, six capability tracks, a single $25 credit rate and five approval gates on a month-to-month subscription.' },
  eyebrow: 'The model',
  title: 'One subscription. One pod. One credit ledger.',
  intro: 'GC³ stands for Global Cloud Capability Center. It is the operating model behind every track: a named pod, a published credit rate and five gates that approve each deliverable.',
  chips: ['One pod', '$25 per credit', 'Five gates', 'Month to month'],
  stats: [
    { value: '6', label: 'capability tracks in one model' },
    { value: '5', label: 'approval gates on every deliverable' },
    { value: '$25', label: 'per credit, published and fixed' },
  ],
  pod: {
    eyebrow: 'How a pod is staffed', title: 'A named manager, specialists, and agents that carry the repeatable work.',
    text: 'A pod is assembled once against the brief and stays together while the engagement runs. The manager holds the context, the specialists produce, and AI agents handle the repeatable steps under review.',
    list: ['One manager accountable for the account', 'Specialists from the tracks you bought', 'AI agents inside a documented workflow', 'Internal QA before your review'],
  },
  tracksHead: { eyebrow: 'Six tracks', title: 'Buy the work, not the org chart.', text: 'Each track has its own catalog and its own specialists. A pod can combine them without changing the commercial model.' },
  ledger: {
    eyebrow: 'The credit ledger', title: 'One rate, one balance, visible every month.',
    text: 'Every deliverable is priced in credits at $25. The monthly statement shows what was drawn, what remains and what was rebalanced, so the commercial conversation is about the work rather than the invoice.',
    list: ['$25 per credit across every pod', 'Published pools of 120, 240 and 360 credits', 'Unused credits visible before the next cycle', 'No setup fee and no exit fee'],
  },
  gatesHead: { eyebrow: 'The five gates', title: 'Every deliverable passes the same five points.', text: 'A gate is a decision, not a status update. Nothing moves to the next stage without one.' },
  not: {
    eyebrow: 'What GC³ is not', title: 'The model is easier to trust when its edges are explicit.',
    items: [
      { tag: 'Commercials', title: 'Not an agency retainer', text: 'You buy a credit pool against a brief, not a block of unspecified hours.' },
      { tag: 'Staffing', title: 'Not a freelancer marketplace', text: 'Specialists are assembled into one pod with one manager, not matched per task.' },
      { tag: 'Output', title: 'Not a software licence', text: 'The work is produced for you and assigned to you; the platform is not the deliverable.' },
      { tag: 'Scope', title: 'Not an open-ended queue', text: 'Scope is written at Gate 1 and reported against each month.' },
      { tag: 'Timing', title: 'Not a fixed turnaround promise', text: 'Timing is agreed in the brief because access and formats vary.' },
      { tag: 'Limits', title: 'Not a substitute for licensed advice', text: 'Legal, tax and regulated counsel stay with qualified professionals.' },
    ],
  },
  faq: { title: 'Questions about the operating model.', intro: 'If something is not covered, ask before you commit.', items: [
    { q: 'Is there a minimum term?', a: 'No. The subscription is month to month, with written notice before the next billing date.' },
    { q: 'What happens to unused credits?', a: 'Unused credits are visible on the monthly statement. Rollover and refund treatment is set out in the engagement letter for your plan.' },
    { q: 'Can the pod change tracks mid-engagement?', a: 'Yes, at a billing boundary. The pod rebalances at the next cycle so scope and credits stay aligned.' },
  ] },
  cta: { title: 'See the model against a real brief.', text: 'Tell us the outcome and we will show you the pod, the tracks and the credit estimate in writing.' },
};

export const how = {
  meta: { title: 'How GC³ works — stages, gates and onboarding | Quantocos GC³', description: 'How a GC³ month runs: five stages, five approval gates, a weekly review and a written monthly statement.' },
  eyebrow: 'How it works',
  title: 'Stages run the month. Gates approve each deliverable.',
  intro: 'Every engagement moves through the same five stages and the same five gates, whatever the track. The sequence is the product: it is how a distributed pod stays accountable to a client.',
  chips: ['Five stages', 'Five gates', 'Weekly review', 'Monthly statement'],
  stats: [
    { value: '5', label: 'stages from brief to release' },
    { value: '5', label: 'gates, in a fixed order' },
    { value: '1', label: 'written statement each month' },
  ],
  friction: { title: 'Why supplier work stalls at the handoff.', items: [
    { title: 'Work starts before scope is agreed', text: 'Without a written brief, the pod produces against an assumption and the estimate is meaningless.' },
    { title: 'Review happens after production', text: 'Feedback arrives when the work is built, so every comment becomes a rebuild.' },
    { title: 'Nobody can see the balance', text: 'Credits are spent without a running total, and the invoice is the first signal.' },
  ] },
  stages: { eyebrow: 'The five stages', title: 'From brief to release, in order.', text: 'The stages are fixed. What changes per track is the work inside them, not the sequence.', items: [
    { title: 'Discover', text: 'The outcome, audience, constraints and deadline are written into a brief.' },
    { title: 'Direction', text: 'The pod presents a route; you select one at G2.' },
    { title: 'Produce', text: 'Specialists build against the selected direction.' },
    { title: 'Review', text: 'Internal QA at G3, then your review at G4.' },
    { title: 'Release', text: 'G5 releases the files, sources and handover notes.' },
  ] },
  gatesHead: { eyebrow: 'The gates', title: 'Five decisions, each with a named approver.', text: 'Gates exist to stop silent drift. Each one has an owner, a record and a clear question, so work cannot move forward on an assumption.' },
  month: { eyebrow: 'What a month looks like', title: 'A steady rhythm, not a monthly scramble.', items: [
    { tag: 'Week 1', title: 'Monday brief', text: "The week's work is confirmed against the approved scope." },
    { tag: 'Weekly', title: 'Weekly review', text: 'A short working session on what moved and what is blocked.' },
    { tag: 'Ledger', title: 'Credit check', text: 'The running balance is shared before it becomes a problem.' },
    { tag: 'Monthly', title: 'Monthly statement', text: 'What was delivered, what was drawn and what remains.' },
    { tag: 'Boundary', title: 'Rebalance point', text: 'Scope and credits are adjusted at the billing boundary.' },
    { tag: 'Change', title: 'Written change', text: 'Any change to scope is priced and approved before work starts.' },
  ] },
  onboarding: { eyebrow: 'The first two weeks', title: 'Onboarding is inside the subscription, not an extra project.', text: 'Onboarding, brand ingestion, brief clarification and asset handover are not charged as extras.', items: [
    { title: 'Kickoff', text: 'A working session to confirm the outcome, approver and calendar.' },
    { title: 'Access and brand', text: 'Brand material, systems access and review paths are set up.' },
    { title: 'First brief', text: 'One real deliverable is scoped and approved at G1.' },
    { title: 'First gate', text: 'The first piece moves through G2 to G3 within the agreed window.' },
  ] },
  faq: { title: 'Questions about the process.', intro: 'The sequence is only useful if the rules around it are clear.', items: [
    { q: 'How long does onboarding take?', a: 'The first brief is usually ready in the first week, and the first deliverable moves through the gates in the second. Exact timing depends on access and approvals.' },
    { q: 'What is the G4 review window?', a: 'G4 is your review window, not our delivery promise. The window is agreed in the engagement letter and recorded at each deliverable.' },
    { q: 'What if we miss a gate?', a: 'The work waits. A missed gate does not silently consume credits; the pod re-plans at the next review.' },
  ] },
  cta: { title: 'Walk the process with a real brief.', text: 'We will run the first cycle with you and show where each gate sits before you commit to a month.' },
};

export const pricing = {
  meta: { title: 'Plans and pricing — from $3,000 a month | Quantocos', description: 'Three published plans from $3,000 a month: 120, 240 or 360 credits. Scoped pods are priced in writing, and the 14-day Pilot Sprint is $1,500.' },
  eyebrow: 'Plans and pricing',
  title: 'Three plans. Published prices.',
  intro: 'Each plan includes a monthly pool of credits: 120 for $3,000, 240 for $6,000 and 360 for $9,000. One credit is $25 of published catalog work, and Interactive, Automation and REMAU are scoped per client.',
  stats: [
    { value: '$25', label: 'per credit, the same in every pod' },
    { value: '$1,500', label: 'Pilot Sprint, 60 credits, 14 days' },
    { value: '0', label: 'setup fees and exit fees' },
  ],
  podsHead: { eyebrow: 'Published pods', title: 'Three prices, stated plainly.', text: 'Each pod includes a monthly credit pool, a named manager and the same five gates. The scoped tracks are quoted per client because the build differs.' },
  podText: {
    creative: 'Campaigns, brand systems, social kits and motion from a named creative team.',
    digital: 'Landing pages, lifecycle email, SEO content operations and measurement setup.',
    strategy: 'Positioning, message architecture, go-to-market planning and decision memos.',
  } as Record<string, string>,
  scopedNote: { title: 'Interactive, Automation and REMAU are scoped per client.', text: 'You receive a written scope and a monthly figure before work starts. The credit rate stays at $25.' },
  calcHead: { eyebrow: 'Credit calculator', title: 'What a credit pool costs.', text: 'Move the slider to see the monthly value at the published $25 rate. This is arithmetic, not a quote, and it does not include anything outside the published catalog.' },
  examples: {
    title: 'Published example line items',
    note: 'Each line item and unit price comes from the published service catalog. The pod manager estimates the month in credits before work starts.',
    ids: ['social-static-post', 'web-copy', 'landing-page', 'monthly-social-pack', 'explainer-video'],
  },
  pilotHead: { eyebrow: 'Before a subscription', title: 'The Pilot Sprint: $1,500, 60 credits, 14 days.', text: 'The pilot is a real engagement with a real brief, sized so both sides can judge the fit. It ends on its own, with no lock-in and no conversion obligation.' },
  pilotList: [
    'Subscribe to any pod within 14 days of the pilot ending and the $1,500 is credited against your first month.',
    'Unused pilot credits are refunded.',
    'The pilot ends on its own — no lock-in.',
    'Scope is agreed in writing before it starts.',
  ],
  terms: {
    eyebrow: 'Terms in summary', title: 'What the engagement letter says.',
    text: 'The full terms sit in the engagement letter. These are the commercial points a buyer usually checks first.',
    billing: { title: 'Billing', text: 'No setup fee. No exit fee. Month to month, with written notice before the next billing date.' },
    never: { title: 'Never charged as extras' },
    change: { title: 'Change requests', text: 'A change to scope is priced in credits and approved before work begins. Nothing is added silently to an invoice.' },
    excluded: { title: 'What is not included', text: 'Media spend, third-party licences and travel are billed at cost where the brief requires them, with your approval.' },
  },
  faq: { title: 'Questions about price.', intro: 'The commercial answers are short, and they are in writing.', items: [
    { q: 'Why are three pods priced and three scoped?', a: 'Creative, Digital and Strategy have repeatable monthly catalogs. Interactive, Automation and REMAU depend on systems, devices and production volume, so they are quoted per client.' },
    { q: 'Do unused credits roll over?', a: 'Rollover treatment is stated in the engagement letter for your plan. The monthly statement shows the balance either way.' },
    { q: 'Is the pilot price credited?', a: 'Yes. Subscribe within 14 days of the pilot ending and the $1,500 is credited against your first month. Unused pilot credits are refunded.' },
  ] },
  cta: { title: 'Start with the pilot or go straight to a pod.', text: 'Tell us the outcome and the deadline. We will recommend the smaller commitment that can still answer the question.' },
};

export const pilot = {
  meta: { title: 'Pilot Sprint — 14 days, 60 credits, $1,500 | Quantocos GC³', description: 'The GC³ Pilot Sprint: a real 14-day engagement with 60 credits for $1,500, credited against your first month if you subscribe within 14 days. Unused pilot credits are refunded.' },
  eyebrow: 'Pilot Sprint',
  title: 'Judge the fit on real work, in 14 days.',
  intro: 'The pilot is a real engagement with a real brief, sized so both sides can judge the fit. It ends on its own, with no lock-in and no conversion obligation.',
  facts: [
    { value: '$1,500', label: 'one fixed price' },
    { value: '60', label: 'credits at the published $25 rate' },
    { value: '14', label: 'days, then it ends on its own' },
  ],
  terms: { eyebrow: 'The terms', title: 'Four commitments, published.', list: [
    'Subscribe to any pod within 14 days of the pilot ending and the $1,500 is credited against your first month.',
    'Unused pilot credits are refunded.',
    'The pilot ends on its own — no lock-in.',
    'Scope is agreed in writing before it starts.',
  ] },
  whyHead: { eyebrow: 'When the pilot is the right start', title: 'The smaller commitment that can still answer the question.' },
  why: [
    { title: 'A single campaign', text: 'If you only need one campaign, the Creative track recommends starting with the Pilot Sprint.' },
    { title: 'A single small task', text: 'One asset or one page does not need a monthly pod; the Pilot Sprint is the better entry point.' },
    { title: 'Any sector', text: 'The Pilot Sprint is available across sectors and gives 60 credits over 14 days for $1,500.' },
  ],
  flowHead: { eyebrow: 'How the 14 days run', title: 'The same gates as a full subscription.', text: 'A pilot is not a trial version of the model. The brief is approved at G1 and the work moves through the same five gates.' },
  examplesHead: { eyebrow: 'What 60 credits covers', title: 'Sized against the published catalogue.', text: 'Illustrative arithmetic only, using published catalogue values. The real pilot is scoped in writing at G1.' },
  exampleSets: [
    { title: 'A social month', items: [{ id: 'monthly-social-pack', qty: 1 }, { id: 'carousel', qty: 4 }, { id: 'social-static-post', qty: 6 }] },
    { title: 'A landing page launch', items: [{ id: 'landing-page', qty: 1 }, { id: 'web-copy', qty: 2 }, { id: 'social-static-post', qty: 6 }, { id: 'seo-article', qty: 2 }] },
    { title: 'A positioning start', items: [{ id: 'messaging-framework', qty: 1 }, { id: 'competitive-landscape', qty: 1 }, { id: 'brand-guidelines', qty: 1 }] },
  ],
  faq: { title: 'Questions about the pilot.', intro: 'Short answers, from the published terms.', items: [
    { q: 'Is the pilot price credited?', a: 'Yes. Subscribe within 14 days of the pilot ending and the $1,500 is credited against your first month. Unused pilot credits are refunded.' },
    { q: 'What happens when the 14 days end?', a: 'The pilot ends at the end of its 14 days unless a pod is purchased. There is no lock-in and no conversion obligation.' },
    { q: 'Is the pilot available in my sector?', a: 'Yes. The Pilot Sprint is available across sectors and gives 60 credits over 14 days for $1,500.' },
  ] },
  cta: { title: 'Start with one real brief.', text: 'Tell us the outcome and the deadline. The pilot scope is written down and approved at G1 before any credit is drawn.' },
};

export const calculator = {
  meta: { title: 'Credit calculator — what a GC³ credit pool costs | Quantocos', description: 'Interactive GC³ credit calculator: see the monthly value of a credit pool at the published $25 rate and estimate a month from published catalogue items.' },
  eyebrow: 'Credit calculator',
  title: 'See the arithmetic before you talk to anyone.',
  intro: 'A published credit rate makes the cost of a pool legible, and a written brief makes the amount of work legible. Use the slider for pool value, or add published deliverables to estimate a month.',
  notes: [
    { title: 'Arithmetic, not a quote', text: 'This is arithmetic, not a quote, and it does not include anything outside the published catalog.' },
    { title: 'Estimated at Gate 1', text: 'Credits are estimated in writing at Gate 1, before production.' },
    { title: 'A credit is not a minute', text: 'Two deliverables that look similar can draw different amounts because the work behind them differs, and the estimate at G1 is what makes that visible before production.' },
  ],
  cta: { title: 'Turn the estimate into a written scope.', text: 'Bring the list to a discovery call. The pod manager will check it against the brief and put the credit estimate in writing.' },
};

export const customPod = {
  meta: { title: 'Custom pod enquiry — a blend of tracks with one manager | Quantocos GC³', description: 'Scope a custom GC³ pod: tracks selected against your brief, one manager, one credit pool at $25 per credit, monthly figure agreed in writing first.' },
  eyebrow: 'Custom pod',
  title: 'A custom pod is a blend of tracks with one manager.',
  intro: 'When the outcome crosses tracks, the pod is scoped as one brief with one manager and one credit pool. The monthly figure is agreed in writing before the first deliverable.',
  rules: { eyebrow: 'How a custom pod is scoped', title: 'Selected against the brief, not sold as bundles.', list: [
    'Tracks are selected against the brief, not sold as bundles',
    'Credits are drawn at the published $25 rate',
    'Scope changes are approved before work starts',
    'The pod can be rebalanced at the next billing date',
  ] },
  scoped: { title: 'Scoped tracks', text: 'Interactive, Automation and REMAU are scoped per client. You get a written scope and a monthly figure before anything starts.' },
  formHead: { eyebrow: 'Custom pod enquiry', title: 'Tell us the outcome and the tracks you expect.', text: 'Choose the tracks you think the work needs; the pod manager will confirm the mix against the brief.' },
  cta: { title: 'Prefer to talk it through?', text: 'Bring one real brief to a discovery call. The session is designed to leave you with a written view, whether or not you become a client.' },
};

export const why = {
  meta: { title: 'Why Quantocos — pod vs agency vs freelancer | Quantocos GC³', description: 'A factual comparison of a GC³ pod against an agency retainer, a freelancer and an in-house hire, with the trade-offs stated on both sides.' },
  eyebrow: 'Why Quantocos',
  title: 'One accountable team beats four suppliers.',
  intro: 'The argument for GC³ is not that agencies or freelancers are bad. It is that the handoffs between them cost more than most teams measure, and a single pod removes some of those handoffs.',
  stats: [
    { value: '1', label: 'manager accountable across tracks' },
    { value: '$25', label: 'published credit rate' },
    { value: '0', label: 'setup and exit fees' },
  ],
  compare: {
    eyebrow: 'The comparison', title: 'Four ways to buy the same work.',
    text: 'The table describes operating models in general terms. Every supplier is different, and the honest answer is that fit depends on the brief.',
    caption: 'Comparison of a freelancer, an agency retainer, an in-house hire and a Quantocos GC³ pod',
    columns: ['Freelancer', 'Agency retainer', 'In-house hire', 'GC³ pod'],
    rows: [
      ['Who you brief', 'One person', 'An account team', 'A colleague', 'One named manager'],
      ['How scope is set', 'Per project, often informally', 'Statement of work', 'Job description and priorities', 'Written brief at G1'],
      ['How price works', 'Day or project rate', 'Retainer plus extras', 'Salary plus overhead', 'Credits at $25, published pods'],
      ['When work stalls', 'Capacity is one person deep', 'Depends on account priority', 'Depends on internal load', 'Escalates to the pod manager'],
      ['Where quality is checked', 'Usually by the client', 'Agency review, then client', 'Internal peer review', 'G3 internal QA, then your G4'],
      ['Who owns the output', 'Varies by contract', 'Varies by contract', 'Employer', 'You, under the engagement letter'],
      ['Speed to start', 'Fast for one skill', 'Weeks to onboard', 'Hiring cycle', 'First brief in week one'],
      ['Best when', 'The need is narrow and short', 'The account is large enough to command priority', 'The capability is core and permanent', 'The demand is recurring across tracks'],
    ],
    focusLabel: 'Compare GC³ with',
  },
  economics: {
    eyebrow: 'The economics', title: 'You can compare the arithmetic before you talk to anyone.',
    text: 'A published credit rate makes the cost of a pool legible, and a written brief makes the amount of work legible. Together they remove the two numbers that usually stay hidden until the invoice.',
    list: ['$3,000 for 120 credits, $6,000 for 240, $9,000 for 360', 'One rate of $25 per credit on every pod', 'No setup fee and no exit fee', 'Scoped tracks quoted in writing before work starts'],
  },
  conditions: {
    eyebrow: 'When a pod is the right buy', title: 'Six conditions, and the limits that come with them.',
    items: [
      { tag: 'Structure', title: 'Fewer handoffs', text: 'Creative, web and measurement sit in the same brief.' },
      { tag: 'Account', title: 'A named manager', text: 'One person holds the context between deliverables.' },
      { tag: 'Commercials', title: 'Visible credits', text: 'The balance is on the statement, not discovered at invoice.' },
      { tag: 'Process', title: 'Fixed gates', text: 'Quality and approval do not depend on who is available.' },
      { tag: 'Scope', title: 'Honest limits', text: 'Media buying, regulated advice and permanent on-site work stay outside the model.' },
      { tag: 'Terms', title: 'Written exit', text: 'Month to month, with written notice before the next billing date.' },
    ],
  },
  faq: { title: 'Questions about the comparison.', intro: 'The trade-offs are real in both directions, and they are worth naming.', items: [
    { q: 'Is a pod cheaper than an agency?', a: 'Not necessarily. The claim is transparency and fewer handoffs, not a lower price. A small one-off project is usually cheaper elsewhere.' },
    { q: 'Can a pod replace an in-house team?', a: 'No. It adds capacity and a system; the brand owner and the strategic owner stay inside your company.' },
    { q: 'What if we already have an agency?', a: 'A pod can run alongside an agency, usually on the tracks the agency does not cover. The brief records the boundary so work is not duplicated.' },
  ] },
  cta: { title: 'Compare the model against your current setup.', text: 'Bring one month of work and its cost. We will map it to credits and show you where the handoffs sit.' },
};
