/**
 * Section system (gc3-section-system.html): copy that the existing pages did not have.
 * Every string here was added during the section-system rebuild and is listed for review.
 *  - take:  the one bold sentence that closes a section
 *  - foot:  the short section name in the footer strip ("GC³ · name")
 *  - head / label / title / lead: headings for blocks that had none of their own
 * Other locales fall back to these English strings (preview builds only).
 */
const FAQ_TAKE = 'If a question is missing, ask it directly and you will get a written answer.';
const CTA_TAKE = 'One discovery call is enough to scope your first pod.';
const PROOF_TAKE = 'Every commitment here is written into the published commercial terms.';

export const takeaways = {
  shared: { faq: FAQ_TAKE, cta: CTA_TAKE, proof: PROOF_TAKE },

  home: {
    hero: { take: 'One pod, one rate and five gates replace the vendors you coordinate today.', foot: 'Your communications team' },
    story: { take: 'The difference is not more people. It is one team, one standard and one point of accountability.', foot: 'The problem' },
    capabilities: { take: 'Pick a capability by what this quarter has to deliver, not by who is free.', foot: 'Capabilities' },
    model: { take: 'Agents prepare. People review. Nothing goes live without a human sign-off.', foot: 'Operating model' },
    gates: { take: 'A deliverable that skips a gate is not finished. That rule does not bend.', foot: 'Approval gates' },
    pricing: { foot: 'Pricing' },
    needs: {
      head: { eyebrow: 'Find your pod', title: 'Start from the need, not the org chart.', lead: 'Four common needs, each mapped to the pod that carries it.' },
      take: 'If a need spans two disciplines, combine pods on the same credit rate.',
      foot: 'Find your pod',
    },
    pods: { take: 'Scoped pods are quoted in writing before any work starts.', foot: 'Published pods' },
    explore: {
      lead: 'Three routes into GC³: by capability, by solution and by industry.',
      take: 'Each route ends at the same pod, the same rate and the same gates.',
      foot: 'Explore',
    },
    trust: { take: PROOF_TAKE, foot: 'Trust' },
    next: { take: CTA_TAKE, foot: 'Next step' },
  },

  /** Capability, solution and industry pages (one shared template). */
  landing: {
    hero: {
      capability: 'One track, one named pod, at the same $25 credit rate as every other track.',
      solution: 'Start from the outcome; the pod is assembled around it.',
      industry: 'The tracks stay the same; the examples and the approval rhythm follow your sector.',
    },
    problem: { take: 'These are the handoffs a single pod is built to remove.', foot: 'The problem' },
    value: { take: 'If most of this matches your month, a pod is the right shape for the work.', foot: 'Fit' },
    tracks: {
      title: 'The tracks that carry this work.',
      lead: 'Each one runs inside the same pod, at the same credit rate.',
      take: 'Every track listed here passes the same five gates.',
      foot: 'Tracks',
    },
    how: { take: 'The steps stay fixed; only the work inside them changes.', foot: 'How it works' },
    deliverables: { take: 'Every deliverable is priced in credits and approved before work begins.', foot: 'Deliverables' },
    catalogue: { take: 'Each line is priced at the published credit rate, so the estimate is simple arithmetic.', foot: 'Catalogue' },
    proof: { take: PROOF_TAKE, foot: 'Commitments' },
    engagement: { take: 'No setup fee, no exit fee, month to month.', foot: 'Pricing' },
  },

  hubs: {
    capabilities: {
      hero: 'Six tracks, one pod, one credit rate and the same five gates.',
      overview: { take: 'Choose the track by the work in front of you; combine tracks when the brief needs it.', foot: 'The six tracks' },
      model: { take: 'The same pod holds the context from one deliverable to the next.', foot: 'The model' },
      pods: { take: 'Scoped tracks are quoted in writing before any work starts.', foot: 'Published pods' },
      shared: { take: 'The rules are identical on every track, so pods can be combined.', foot: 'Shared rules' },
      month: { take: 'The sequence does not change when the work is urgent.', foot: 'How a month runs' },
    },
    solutions: {
      hero: 'Name the outcome first; the tracks follow from the brief.',
      overview: { take: 'The brief decides the track mix, not a fixed bundle.', foot: 'The four outcomes' },
      scoping: { take: 'A cross-track outcome still has one manager and one credit pool.', foot: 'Scoping' },
      credits: { take: 'The monthly figure is agreed in writing before the first deliverable.', foot: 'Credits' },
      shared: { take: 'The outcome changes; the gates, the rate and the manager do not.', foot: 'Shared model' },
    },
    industries: {
      hero: 'Same tracks, same gates; the examples and the approval rhythm follow the sector.',
      overview: { take: 'Start from the sector page closest to your recurring work.', foot: 'Sector pages' },
      who: { take: 'A pod suits recurring monthly work, not a single one-off project.', foot: 'Who it fits' },
      conditions: { take: 'If a condition is missing, the honest answer may be a smaller engagement.', foot: 'Where it fits' },
      outside: { take: 'Saying no early is cheaper for both sides than a poor fit.', foot: 'Where it does not fit' },
    },
  },

  gc3: {
    hero: 'A named pod, a published credit rate and five gates on every deliverable.',
    pod: { take: 'The manager holds the context; the specialists produce; agents carry repeatable steps under review.', foot: 'The pod' },
    tracks: { take: 'Buy the work you need; the pod is staffed from the tracks you choose.', foot: 'Six tracks' },
    ledger: { take: 'The monthly statement shows what was drawn and what remains.', foot: 'Credit ledger' },
    not: { take: 'Knowing the edges of the model makes the rest easier to trust.', foot: 'What it is not' },
    gates: { take: 'A gate is a decision with a named approver, not a status update.', foot: 'Five gates' },
  },
  how: {
    hero: 'The sequence is the product: the same stages and gates on every track.',
    friction: { take: 'Most delays start at a handoff, not in the work itself.', foot: 'The problem' },
    stages: { take: 'The stages are fixed; only the work inside them changes per track.', foot: 'Five stages' },
    month: { take: 'A steady weekly rhythm replaces the end-of-month scramble.', foot: 'A month' },
    onboarding: { take: 'Onboarding runs inside the subscription, not as a separate project.', foot: 'Onboarding' },
    gates: { take: 'Each gate has a named approver, so drift is caught early.', foot: 'The gates' },
  },
  why: {
    hero: 'The handoffs between suppliers cost more than most teams measure.',
    compare: { take: 'Fit depends on the brief; the table shows where each model is strongest.', foot: 'Comparison' },
    economics: { take: 'A published rate and a written brief make the cost legible before any call.', foot: 'Economics' },
    conditions: { take: 'A pod is the right buy when the work recurs and one team can own it.', foot: 'Conditions' },
  },

  pricing: {
    hero: 'Three published plans at one rate: $25 a credit.',
    calculator: { take: 'The calculator uses the same published rate as every invoice.', foot: 'Calculator' },
    examples: {
      label: 'Example line items',
      lead: 'Published catalogue prices, so you can check the arithmetic yourself.',
      take: 'Every line item is priced in credits before work begins.',
      foot: 'Examples',
    },
    plans: { take: 'Interactive, Automation and REMAU are scoped in writing before any work starts.', foot: 'Plans' },
    pilot: { take: 'The pilot fee comes off your first month if you subscribe within 14 days.', foot: 'Pilot Sprint' },
    terms: { take: 'No setup fee, no exit fee, month to month.', foot: 'Terms' },
  },
  pilot: {
    hero: 'Fourteen days of real work, with no lock-in at the end.',
    terms: { take: 'Unused pilot credits are refunded.', foot: 'Terms' },
    why: { take: 'Start small when one real brief can answer the question.', foot: 'When to pilot' },
    flow: { take: 'The pilot runs through the same five gates as a full subscription.', foot: 'How it runs' },
    examples: { take: 'The examples are illustrative arithmetic at published prices.', foot: 'What 60 credits covers' },
  },
  calculator: {
    hero: 'See the arithmetic before you talk to anyone.',
    tool: {
      label: 'Credit calculator',
      title: 'Build an estimate from the published catalogue.',
      lead: 'Pick the work, set the quantities and the pool updates at $25 per credit.',
      take: 'The estimate becomes a written scope on the discovery call.',
      foot: 'Calculator',
    },
    notes: {
      label: 'How to read the estimate',
      title: 'What the number does and does not include.',
      take: 'The pod manager checks every estimate against the brief before anything is agreed.',
      foot: 'Notes',
    },
  },
  customPod: {
    hero: 'One brief, one manager and one credit pool across the tracks you need.',
    rules: { take: 'Tracks are selected against the brief, not sold as bundles.', foot: 'How it is scoped' },
    form: { take: 'You receive a written scope and a monthly figure before any work starts.', foot: 'Enquiry' },
  },

  about: {
    hero: 'One parent entity, responsible for every service delivered through GC³.',
    where: { take: 'Every fact here can be checked before you sign.', foot: 'Where we work' },
    proof: { take: PROOF_TAKE, foot: 'Commitments' },
    claims: { label: 'Claims policy', take: 'If a claim cannot be evidenced, it is not on this site.', foot: 'Claims' },
    explore: { take: 'Structure, quality and security are each documented on their own page.', foot: 'More' },
  },
  structure: {
    hero: 'One legal entity stands behind the model and its marks.',
    facts: { take: 'Use these details as written on purchase orders and supplier forms.', foot: 'Entity details' },
    partners: { take: 'Delivery partners are independent; the LLP stays accountable for the service.', foot: 'Delivery partners' },
    marks: { take: 'The marks may not be used without written permission.', foot: 'Marks' },
  },
  trust: {
    hero: 'Quality is a recorded process, so any failure can be traced.',
    proof: { take: PROOF_TAKE, foot: 'Commitments' },
    checks: { take: 'Each check has an owner inside the pod.', foot: 'Quality checks' },
    gates: { take: 'Nothing ships without passing all five gates.', foot: 'Five gates' },
    notPublished: { take: 'Saying what is unproven is part of the model.', foot: 'Not published' },
    limits: { take: 'Concerns are logged and answered in writing.', foot: 'Honest limits' },
  },
  security: {
    hero: 'Confidentiality runs both ways, and it is in writing before you sign.',
    commitments: { take: 'Every item in the contract pack is available in writing before you sign.', foot: 'Contract pack' },
    ai: { take: 'Agents carry repeatable steps; people approve every deliverable.', foot: 'AI use' },
    access: { take: 'Access is scoped to the engagement and reviewed.', foot: 'Access and data' },
    honesty: { label: 'Honesty', take: 'Ask for the evidence behind any security answer.', foot: 'Honesty' },
  },

  resources: {
    hero: 'Most first briefs fail on missing context, not missing ambition.',
    library: { take: 'Start with the checklist that matches the work you are about to brief.', foot: 'Library' },
    checklists: { take: 'Four filled-in lists remove most first-month rework.', foot: 'Checklists' },
    glossary: { take: 'Shared definitions make every brief shorter.', foot: 'Glossary' },
    note: { label: 'What is not published', take: 'Everything that is published here can be checked.', foot: 'Note' },
  },
  insights: {
    hero: 'Working notes on the mechanics of the model, with the trade-offs stated.',
    contents: {
      label: 'The notes',
      title: 'Four notes, one mechanic each.',
      lead: 'Each note explains one part of the model in plain language.',
      take: 'Read the note that matches the question you are weighing.',
      foot: 'Contents',
    },
    notes: {
      cost: 'Credits make the cost of work visible before it is produced.',
      gates: 'A gate adds a decision, and the decision is what prevents rework.',
      pods: 'A pod is staffed against your brief and stays with it.',
      measure: 'Measure what the work changed, and say plainly what cannot be measured.',
    } as Record<string, string>,
  },
  faqPage: {
    hero: 'Every answer is checked against the published facts and the engagement terms.',
    groups: {
      pricing: 'Every price here is published, at one rate of $25 a credit.',
      model: 'Pods, stages and gates work the same way on every track.',
      working: 'Onboarding, review and change all follow written rules.',
      legal: 'IP, privacy and the engagement letter are settled in writing before work starts.',
    } as Record<string, string>,
  },

  contact: {
    hero: 'A scoping conversation is a working session, not a pitch.',
    routes: { take: 'Every route reaches the same people.', foot: 'Routes' },
    form: { take: 'The more context you send, the shorter the first call.', foot: 'Send a brief' },
  },
  book: {
    hero: 'One outcome, one deadline and your known constraints are enough.',
    bring: { take: 'You do not need a finished brief to book.', foot: 'What to bring' },
    form: { take: 'The form prepares an email; nothing is sent until you send it.', foot: 'Book the session' },
    next: { take: 'The written summary is yours whether or not you continue.', foot: 'What happens next' },
  },
  legal: {
    hero: 'The full text, as it applies to every engagement.',
    doc: { label: 'The document', take: 'If anything here is unclear, ask and you will get a written answer.', foot: 'Document' },
  },
};
