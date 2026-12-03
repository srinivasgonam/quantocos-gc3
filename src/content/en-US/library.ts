/* Source: resources.html, insights.html, faq.html (CONTENT-INVENTORY §23–25). */

export const resources = {
  meta: { title: 'Resources — checklists, glossary and tools | Quantocos GC³', description: 'Briefing checklists, a glossary of GC³ terms, templates and the credit calculator that make a first brief easier to write.' },
  eyebrow: 'Resources',
  title: 'Everything you need before the first brief.',
  intro: 'Most first briefs fail on missing context, not missing ambition. These are the checklists, definitions and tools we use to close that gap before a pod starts.',
  stats: [
    { value: '4', label: 'briefing checklists' },
    { value: '14', label: 'defined terms in the glossary' },
    { value: '1', label: 'calculator, at the published rate' },
  ],
  library: { eyebrow: 'The library', title: 'Four starting points.', text: 'Short, practical, and written for the person who has to brief the work.', items: [
    { title: 'Briefing checklists', text: 'The context a pod needs before it can scope anything.', tag: 'Four checklists', href: '#checklists', action: 'Jump to checklists' },
    { title: 'Glossary', text: 'The GC³ terms, in the sense this site uses them.', tag: '14 terms', href: '#glossary', action: 'Jump to the glossary' },
    { title: 'Credit calculator', text: 'See the monthly value of a credit pool at $25 per credit.', tag: 'Pricing tool', page: 'calculator', action: 'Open the calculator' },
    { title: 'Questions and answers', text: 'The full FAQ, grouped by topic.', tag: 'Reference', page: 'faq', action: 'Read the FAQ' },
  ] },
  checklists: { eyebrow: 'Briefing checklists', title: 'Four lists that prevent most first-month rework.', items: [
    { title: 'Brand checklist', text: 'Marks, type, colour, tone and the examples of work you consider right.' },
    { title: 'Audience checklist', text: 'Who the work is for, what they already believe and what would change their mind.' },
    { title: 'Asset checklist', text: 'What exists, who owns it, what may be reused and where the files live.' },
    { title: 'Approval checklist', text: 'Who signs at G2 and G4, how fast, and what happens when they are away.' },
  ] },
  glossary: { eyebrow: 'Glossary', title: 'The words this site uses, defined.', text: 'Shared definitions make a brief shorter. These are the terms that most often need one.', items: [
    { term: 'Pod', def: 'A named manager plus the specialists and agents assigned to your account. A pod is staffed against the brief, not against a job title.' },
    { term: 'Credit', def: 'The unit every deliverable is priced in. One credit is $25 on every published pod, so a 120-credit pool is $3,000.' },
    { term: 'Gate', def: 'A decision point with a named approver. There are five, from G1 brief approval to G5 go-live.' },
    { term: 'Stage', def: 'A phase of work inside the month. Stages run the work; gates approve each deliverable.' },
    { term: 'Brief', def: 'The written scope agreed at G1. It records the outcome, audience, deliverables, deadline and credit estimate.' },
    { term: 'Scope', def: 'What the pod will and will not produce in a given month. Changes to scope are approved before work starts.' },
    { term: 'Rebalance', def: 'The adjustment of tracks and credits at a billing boundary. It keeps the pod aligned to the current brief.' },
    { term: 'Statement', def: 'The monthly record of what was delivered, what was drawn and what remains. It is not an invoice.' },
    { term: 'Published pod', def: 'A pod with a fixed monthly price and credit pool. Creative, Digital and Strategy are published.' },
    { term: 'Scoped pod', def: 'A pod quoted per client. Interactive, Automation and REMAU are scoped because the build varies.' },
    { term: 'Pilot Sprint', def: 'A 14-day engagement of 60 credits for $1,500. It ends on its own, with no lock-in.' },
    { term: 'Internal QA', def: 'Gate G3, where the pod checks its own work before the client sees it. It is not the client review.' },
    { term: 'Review window', def: 'The time reserved for your G4 review. It is your window, not our delivery promise.' },
    { term: 'IP assignment', def: 'The transfer of delivered work to you under the engagement letter. Source files are handed over at G5.' },
  ] },
  note: { title: 'A note on what is not published here.', text: 'We do not publish sample client results, named case studies or benchmarks we cannot verify. If a claim is not in a written brief, treat it as unproven.' },
  faq: { title: 'Using the library.', intro: 'If a resource is missing, tell us and it may be added.', items: [
    { q: 'Can I use these checklists without becoming a client?', a: 'Yes. They are written to be useful before any engagement. No email gate, no download form.' },
    { q: 'Do you have templates for a first brief?', a: 'The checklists double as a brief structure. A one-page brief built from all four is usually enough to scope a pilot.' },
  ] },
  cta: { title: 'Turn the checklist into a brief.', text: 'Send the four sections filled in as far as you can. We will show you what is still missing before quoting.' },
};

export const insights = {
  meta: { title: 'Insights — notes on how the work runs | Quantocos GC³', description: 'Four notes on the practical mechanics of capability subscriptions: cost, gates, pods and measurement. No client claims, no invented results.' },
  eyebrow: 'Insights',
  title: 'Notes on how the work actually runs.',
  intro: 'These are working notes, not thought-leadership. Each one explains a mechanic of the model in plain language, with the trade-off stated rather than hidden.',
  stats: [
    { value: '4', label: 'notes, each on one mechanic' },
    { value: '0', label: 'client claims or invented benchmarks' },
  ],
  notes: [
    { id: 'cost', tag: 'Cost', title: 'What work costs when it is priced in credits', paras: [
      'A credit price is only useful if it makes comparison easier. At $25 per credit, a pod with 120 credits costs $3,000 and a pod with 360 costs $9,000, with no setup fee in either case.',
      'The trade-off is that a credit is not a minute. Two deliverables that look similar can draw different amounts because the work behind them differs, and the estimate at G1 is what makes that visible before production.',
      'What credits do not solve is the value question. A pool can be priced clearly and still be the wrong purchase if the brief is vague, which is why G1 exists before any production starts.',
    ] },
    { id: 'gates', tag: 'Gates', title: 'Gates are slower than deadlines, on purpose', paras: [
      'A deadline creates pressure to skip the decision points that keep work aligned. The gates are deliberately fixed, because the cost of a rebuild is almost always higher than the cost of a review.',
      'G4 is often misunderstood. It is your review window, not a delivery promise: the pod commits to having work ready for review, and the review itself takes time that the calendar must hold.',
      'The exception is a genuine emergency, and the model handles it by re-scoping at the next gate rather than by removing the gate. That keeps the audit trail intact when the pressure eases.',
    ] },
    { id: 'pods', tag: 'Pods', title: 'Why a pod is not a small agency', paras: [
      'An agency usually sells you a team and then allocates it across clients. A pod is staffed against your brief for the subscription period, with one manager holding the context between deliverables.',
      'The trade-off is flexibility. A pod is less able to absorb a sudden tenfold increase in volume than an agency that can surge staff, which is why volume is agreed in the brief rather than assumed.',
      'What a pod does better is continuity. The same people see the last draft, the last review comment and the last decision, so the brief does not have to be rebuilt every month.',
    ] },
    { id: 'measure', tag: 'Measurement', title: 'Measuring creative work without inventing numbers', paras: [
      'Creative work can be measured, but only against a definition agreed before it starts. Impressions and clicks measure distribution; whether the work changed a belief needs a different instrument.',
      'The honest approach is to state the measure at G1 and report it as agreed. Anything observed outside that definition is an observation, not a result, and should be labelled that way.',
      'This is why the site does not publish case-study percentages. Without the brief, the baseline and the attribution rules, a percentage is a decoration rather than evidence.',
    ] },
  ],
  faq: { title: 'About these notes.', intro: 'They are reviewed when the model changes, not on a content calendar.', items: [
    { q: 'Will you publish client work here?', a: 'Only with written permission, and only with the measure and the context attached. Until then, the notes stay general.' },
    { q: 'Can I quote these notes?', a: 'Yes, with attribution to Quantocos Global Systems LLP and a link to this page.' },
  ] },
  cta: { title: 'Disagree with a note? Say so.', text: 'A good objection is more useful than a compliment. We will answer it in writing, and correct the note if it is wrong.' },
};

export const faq = {
  meta: { title: 'Frequently asked questions | Quantocos GC³', description: 'Answers on pricing, credits, the five gates, onboarding, IP and the limits of the GC³ model, grouped so you can find the right section.' },
  eyebrow: 'Questions and answers',
  title: 'Questions, answered without the sales voice.',
  intro: 'Every answer here is checked against the published facts and the engagement terms. If something is not covered, ask directly and you will get a written answer.',
  groups: [
    { id: 'pricing', index: '01', label: 'Pricing', title: 'What it costs and how credits work.', items: [
      { q: 'What does a pod cost?', a: 'Creative is $3,000 a month for 120 credits, Digital is $6,000 for 240 and Strategy is $9,000 for 360. Interactive, Automation and REMAU are scoped per client.' },
      { q: 'What is a credit worth?', a: '$25. The rate is the same on every pod, so a 60-credit pilot is $1,500 and a 240-credit pod is $6,000.' },
      { q: 'Are there setup or exit fees?', a: 'No. There is no setup fee and no exit fee, and the subscription is month to month with written notice before the next billing date.' },
      { q: 'What is the Pilot Sprint?', a: 'It is 14 days with 60 credits for $1,500. If you subscribe within 14 days of the pilot ending, the $1,500 is credited against your first month, and unused pilot credits are refunded.' },
      { q: 'Do unused credits roll over?', a: 'Rollover treatment is stated in the engagement letter for your plan. The monthly statement always shows the balance.' },
    ] },
    { id: 'model', index: '02', label: 'The model', title: 'Pods, tracks, stages and gates.', items: [
      { q: 'What is GC³?', a: 'It is the Global Cloud Capability Center: one subscription model with six capability tracks, one credit rate and five approval gates.' },
      { q: 'Can I buy one track only?', a: 'Yes. Each track can run as a single-track pod, and the credit rate does not change.' },
      { q: 'What are the five gates?', a: 'G1 brief approval, G2 direction selection, G3 internal QA, G4 client review and G5 go-live. Every deliverable passes the same five.' },
      { q: 'Who works on my account?', a: 'A named manager and specialists from the tracks you bought. Named specialists work from India, overlapping your business day.' },
      { q: 'Do you use AI?', a: 'AI agents carry repeatable steps inside a documented workflow, with human review at the gates. They do not approve work or replace the named manager.' },
    ] },
    { id: 'working', index: '03', label: 'Working together', title: 'Onboarding, review, change and fit.', items: [
      { q: 'How does onboarding work?', a: 'A kickoff session sets the outcome, approver and calendar, then the first brief is scoped at G1. Onboarding, brand ingestion, brief clarification, asset handover and the monthly pod review are not charged as extras.' },
      { q: 'How long is the review window?', a: 'G4 is your review window, agreed in the engagement letter and recorded per deliverable. It is not a delivery promise.' },
      { q: 'What happens if scope changes?', a: 'The change is priced in credits and approved before work starts. Nothing is added to an invoice without written approval.' },
      { q: 'Where do you work?', a: 'The operating geography is the US, UK, EU, UAE and ANZ. Some markets are served through independent delivery partners, for example Singapore.' },
      { q: 'When is a pod a bad fit?', a: 'A one-off task, no named approver, or work that needs regulated professional advice. In those cases we will say so.' },
    ] },
    { id: 'legal', index: '04', label: 'Legal', title: 'IP, privacy and the engagement letter.', items: [
      { q: 'Who owns the work?', a: 'Delivered work assigns to you under the engagement letter, and source files are handed over at G5.' },
      { q: 'Do you have certifications?', a: 'We do not claim certifications we do not hold. If a security questionnaire requires one, tell us early and we will answer it honestly.' },
      { q: 'Where are the full terms?', a: 'In the engagement letter, with a summary on the pricing page. The privacy policy and terms of service are published on this site.' },
      { q: 'How is my data handled?', a: 'Access is scoped to the work and logged, and sensitive steps keep a human approval point. The privacy policy sets out the detail.' },
    ] },
  ],
  cta: { title: 'A question that is not here.', text: 'Send it directly. You will get a written answer, and if the answer is useful it will be added to this page.' },
};
