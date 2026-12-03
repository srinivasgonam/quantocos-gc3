/* Source: company.html, contact.html, talk-to-an-expert.html, terms.html, privacy.html, faq.html
   (CONTENT-INVENTORY §25–30). Trust and Security pages re-present published statements only. */

export const about = {
  meta: { title: 'About Quantocos — the company behind GC³ | Quantocos GC³', description: 'Quantocos Global Systems LLP, registered identifier ACY-3556, builds GC³: six capability tracks delivered by named specialists from India.' },
  eyebrow: 'Company',
  title: 'The company behind GC³.',
  intro: 'Quantocos Global Systems LLP is the parent entity of GC³ and is responsible for the services delivered through it. The group builds products and services; GC³ is the capability subscription that carries client work.',
  chips: ['Quantocos Global Systems LLP', 'ACY-3556', 'India-based specialists'],
  stats: [
    { value: 'ACY-3556', label: 'registered identifier' },
    { value: '6', label: 'capability tracks in GC³' },
    { value: '1', label: 'parent entity accountable for delivery' },
  ],
  where: {
    eyebrow: 'Where we work and who answers', title: 'The practical facts, stated without embellishment.',
    items: [
      { tag: 'Markets', title: 'Operating geography', text: 'The US, UK, EU, UAE and ANZ are the markets this site is written for.' },
      { tag: 'Team', title: 'Where specialists work', text: 'Named specialists work from India, overlapping your business day.' },
      { tag: 'Partners', title: 'Delivery partners', text: 'Some markets are served through independent delivery partners, for example Singapore.' },
      { tag: 'Direct', title: 'Contact', text: 'hello@quantocos.com reaches the team directly.' },
    ],
  },
  claims: { title: 'On certifications and claims.', text: 'We do not claim certifications, security accreditations or client results we cannot evidence. Ask for the evidence behind any claim on this site.' },
  explore: { eyebrow: 'More about the company', title: 'Structure, quality and commitments.' },
  faq: { title: 'Questions about the company.', intro: 'The structure is simple; the answer should be too.', items: [
    { q: 'Is Quantocos one company or a group?', a: 'Quantocos Global Systems LLP is the parent entity and is responsible for GC³ delivery. Independent delivery partners are not subsidiaries, offices or agents.' },
    { q: 'Can I visit the team?', a: 'Working sessions are remote by default. In-person sessions can be scoped separately, including travel.' },
    { q: 'How do I raise a concern?', a: 'Write to hello@quantocos.com with the engagement reference. Complaints are logged and answered in writing.' },
  ] },
  cta: { title: 'Talk to the team behind the model.', text: 'If your question is about fit or scope, start with a working session rather than a proposal.' },
};

export const structure = {
  meta: { title: 'Company structure and identity — Quantocos Global Systems LLP | Quantocos GC³', description: 'Legal name, registered identifier, products and marks, and how independent delivery partners relate to Quantocos Global Systems LLP.' },
  eyebrow: 'Structure and identity',
  title: 'One legal entity, one accountable model.',
  intro: 'Quantocos Global Systems LLP is the parent entity of GC³. Products and marks including GC³, Prism, Apara, April, Friday, CoBridge, Sigma, Qore, HPCF, ASTX, Caksh, QREK, QRT, D3 and the E2E framework belong to the LLP.',
  facts: [
    { label: 'Legal name', value: 'Quantocos Global Systems LLP' },
    { label: 'Registered identifier', value: 'ACY-3556' },
    { label: 'Email', value: 'hello@quantocos.com' },
    { label: 'Engagement', value: 'Services are provided under a written engagement letter, with the scope, gates and commercial terms recorded before work starts.' },
    { label: 'Working location', value: 'Named specialists work from India, overlapping your business day; some markets are served through independent delivery partners (for example Singapore).' },
  ],
  factsHead: { eyebrow: 'Entity details', title: 'The legal facts.', text: 'These are the details to use on a purchase order or supplier form.' },
  partners: {
    eyebrow: 'Delivery partners', title: 'Independent, not group offices.',
    text: 'In some markets, services are performed by independent contracted delivery partners: they are not group offices, subsidiaries or agents of Quantocos Global Systems LLP, and they do not speak for it.',
    more: 'Where an engagement names an independent delivery partner, the engagement letter identifies it and the data processing agreement records what it may process.',
  },
  marks: {
    eyebrow: 'Products and marks', title: 'Marks of Quantocos Global Systems LLP.',
    text: 'Marks including these belong to the LLP and may not be used without written permission.',
    status: 'Products described as in development are not generally available, and no roadmap date is a commitment.',
  },
  cta: { title: 'Need the details for procurement?', text: 'Write to hello@quantocos.com. Procurement documents, including the NDA, the security questionnaire and the AI assurance note, are available on request before a commercial conversation.' },
};

export const trust = {
  meta: { title: 'Trust and quality — how quality is held inside a GC³ pod | Quantocos GC³', description: 'Four quality checks owned inside the pod, five approval gates, and the claims Quantocos deliberately does not make.' },
  eyebrow: 'Trust and quality',
  title: 'Quality is a process here, not a claim in a deck.',
  intro: 'The record exists so a failure can be traced. Every deliverable passes the same checks and the same five gates, and the claims on this site are limited to what can be evidenced.',
  checks: { eyebrow: 'How quality is held', title: 'Four checks, owned inside the pod.', items: [
    { title: 'Brief standard', text: 'Every brief is written to the same structure before it is approved at G1.' },
    { title: 'Specialist review', text: 'Work is checked by a second specialist in the track, not only the maker.' },
    { title: 'Internal QA', text: "Gate G3 is the pod's own quality check, before the client is asked to look." },
    { title: 'Record', text: 'The QA outcome and the review comments are recorded with the deliverable.' },
  ] },
  gatesHead: { eyebrow: 'Five gates on every job', title: 'A gate is a decision, not a status update.', text: 'Nothing ships without brief approval, direction selection, QA, your review and go-live.' },
  notPublished: {
    eyebrow: 'What we do not publish', title: 'Saying what is unproven is part of the model.',
    items: [
      { title: 'No invented results', text: 'We do not publish sample client results, named case studies or benchmarks we cannot verify. If a claim is not in a written brief, treat it as unproven.' },
      { title: 'No unheld certifications', text: 'We do not claim certifications we do not hold. If a security questionnaire requires one, tell us early and we will answer it honestly.' },
      { title: 'No case-study percentages', text: 'Without the brief, the baseline and the attribution rules, a percentage is a decoration rather than evidence.' },
      { title: 'Client work only with permission', text: 'Client work is published only with written permission, and only with the measure and the context attached.' },
    ],
  },
  limits: { eyebrow: 'Honest limits', title: 'What the pod deliberately leaves to others.', list: [
    'Media buying stays with you or your agency.',
    'Legal, medical, financial and tax advice requires licensed professionals; the pod produces communication, not regulated counsel.',
    'Ranking and performance outcomes are not promised.',
    'Delivery timing is agreed in the brief; there is no fixed turnaround promise.',
    'Continuous physical, on-site presence is outside scope.',
  ] },
  concerns: { title: 'Raising a concern', text: 'Write to hello@quantocos.com with the engagement reference. Complaints are logged and answered in writing.' },
  cta: { title: 'Ask for the evidence behind any claim.', text: 'Bring one real brief to a discovery call and we will show you exactly how it would move through the checks and gates.' },
};

export const security = {
  meta: { title: 'Security and commitments — IP, data, AI use and contract pack | Quantocos GC³', description: 'Published commitments: IP assignment, mutual NDA, data processing agreement, AI assurance note, scoped and logged access, and no certifications claimed that are not held.' },
  eyebrow: 'Security and commitments',
  title: 'Written commitments, available before you sign.',
  intro: 'Confidentiality runs both ways. A mutual NDA is available before the first call, and a data processing agreement is signed before any client data is shared.',
  commitments: { eyebrow: 'The contract pack', title: 'What is committed in writing.', items: [
    { tag: 'Ownership', title: 'IP assignment', text: 'On full payment, copyright and intellectual property in the delivered work assign to the client, and source files are handed over at G5.' },
    { tag: 'Confidentiality', title: 'Mutual NDA', text: 'A mutual NDA is available before the first call. Send the NDA with the first message and it will be reviewed before any detail is shared.' },
    { tag: 'Data', title: 'Data processing agreement', text: 'A data processing agreement is signed before any client data is shared. Client data handling is governed by the processing agreement, not by the website policy.' },
    { tag: 'AI', title: 'AI assurance note', text: 'Client material is not used to train a public model. The AI assurance note in the contract pack records the tools in scope and the review points for an engagement.' },
    { tag: 'Procurement', title: 'Security questionnaire', text: 'Procurement documents, including the NDA, the security questionnaire and the AI assurance note, are available on request before a commercial conversation.' },
    { tag: 'Governance', title: 'Engagement letter prevails', text: 'Client work is governed by an engagement letter and a master services agreement, and the engagement letter prevails where the two differ.' },
  ] },
  ai: { eyebrow: 'AI use', title: 'AI agents carry repeatable steps. People approve.', list: [
    'AI agents may carry repeatable steps inside a documented workflow, with human review at the gates.',
    'They do not approve work, sign deliverables or replace the named pod manager.',
    'Sensitive steps keep a human approval point.',
  ] },
  access: { eyebrow: 'Access and data', title: 'Scoped, logged and reviewed.', list: [
    'Access to client material is scoped to the people working on the engagement.',
    'Access is scoped to the workflow, logged, and reviewed at each release.',
    'The data processing agreement records the security expectations on both sides.',
    'If a breach affecting your data occurs, you will be told without undue delay and the notification duties in the agreement will be followed.',
  ] },
  honesty: { title: 'No system is perfectly secure.', text: 'We do not claim certifications we do not hold. If a security questionnaire requires one, tell us early and we will answer it honestly.' },
  cta: { title: 'Request the contract pack.', text: 'Write to hello@quantocos.com. Legal and procurement questions are answered in writing, not by phone.' },
};

export const contact = {
  meta: { title: 'Contact Quantocos | Quantocos GC³', description: 'Contact Quantocos: email hello@quantocos.com or send a brief through the form. Quantocos Global Systems LLP, registered identifier ACY-3556.' },
  eyebrow: 'Contact',
  title: 'Talk to a person who can scope the work.',
  intro: 'A scoping conversation is a working session, not a pitch. Bring the outcome you are accountable for and the date it has to happen, and you will leave with a view of the tracks it needs.',
  routes: { eyebrow: 'Routes', title: 'Three ways in, one team.', text: 'Use whichever fits the stage you are at. All routes reach the same people.', items: [
    { id: 'email', title: 'Email', text: 'hello@quantocos.com reaches the team directly, with no ticket queue.', tag: 'Direct', action: 'Write to us' },
    { id: 'form', title: 'Send a brief', text: 'Use the form on this page to put the context in one place.', tag: 'Form', action: 'Go to the form' },
    { id: 'session', title: 'Working session', text: 'Book a scoped conversation about a live outcome.', tag: '30–45 minutes', action: 'Book a session' },
  ] },
  form: { eyebrow: 'Send a brief', title: 'The more context, the shorter the first call.', text: 'Tell us what the work has to achieve, who it is for and when it is needed.', note: 'Three fields. Everything else can follow in the reply.' },
  faq: { title: 'Practical questions.', intro: 'If a procurement step is missing, tell us early and it can run in parallel.', items: [
    { q: 'Do you have a phone number?', a: 'Email is the supported first contact so the brief and the reply stay in writing. A call is scheduled once the context is clear.' },
    { q: 'Can I request an NDA before briefing?', a: 'Yes. Send the NDA with the first message and it will be reviewed before any detail is shared.' },
  ] },
  cta: { title: 'Prefer to start with a working session?', text: 'Bring one real brief. The session is designed to leave you with a written view, whether or not you become a client.' },
};

export const book = {
  meta: { title: 'Book a Discovery Call — a 30–45 minute working session | Quantocos GC³', description: 'Book a working session: bring one outcome, one deadline and the constraints. We map the brief to tracks and return a written scope.' },
  eyebrow: 'Book a Discovery Call',
  title: 'Bring one real brief to the call.',
  intro: 'The session works when it is specific. One outcome, one deadline and the constraints you already know are enough to map the work to tracks and give you a credit estimate.',
  chips: ['30–45 minutes', 'Written follow-up', 'No obligation'],
  bring: { eyebrow: 'What to bring', title: 'Three things make the session useful.', text: 'You do not need a finished brief. You need enough context for the pod to tell the difference between a one-month job and a six-month programme.', list: [
    'The outcome you are accountable for', 'The date it has to be true, and why', 'The constraints: brand, systems, approvers, budget',
  ] },
  form: { eyebrow: 'Book the session', title: 'Tell us who you are and what the outcome is.', text: 'The form prepares an email with your details because no scheduling endpoint is connected yet. Send it from your own mail app and the team will reply with times.', note: 'All fields are required unless marked optional.' },
  next: { eyebrow: 'What happens next', title: 'Four steps, and the summary is yours either way.', text: 'There is no obligation to continue after the session.', items: [
    { title: 'Reply', text: 'The team replies with two or three session times and asks any missing questions.' },
    { title: 'Session', text: 'A 30–45 minute working session on the brief, with the tracks it needs.' },
    { title: 'Written view', text: 'You receive a short written summary with a suggested scope and credit estimate.' },
    { title: 'Your decision', text: 'If it fits, the pilot or subscription starts with Gate G1. If not, you keep the summary.' },
  ] },
  faq: { title: 'Before you book.', intro: 'The session is a working conversation, not a qualification call.', items: [
    { q: 'Who attends from your side?', a: 'The manager who would own the pod if it proceeds, plus a specialist from the lead track. You do not need to prepare a deck.' },
    { q: 'What if we are not ready to buy?', a: 'That is normal. The written view is still useful for an internal decision, and it is yours to keep.' },
    { q: 'Can the session be recorded?', a: 'Yes, with consent from everyone present. The recording is shared with you and not used in marketing without written permission.' },
  ] },
};
