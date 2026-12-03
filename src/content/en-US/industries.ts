import type { Landing } from '../types';

/* Source: industries/*.html (CONTENT-INVENTORY §15–18). */
const back = { label: 'All industries', page: 'industries' };

export const industries: Record<string, Landing> = {
  'ind-real-estate': {
    id: 'ind-real-estate', kind: 'industry', tracks: ['remau', 'creative', 'digital'],
    meta: { title: 'Real estate and property marketing — listing media on one pod | Quantocos GC³', description: 'Real estate and property: listing films, agent brand systems, portal cutdowns and launch kits from the REMAU track inside GC³.' },
    eyebrow: 'Industry · Real estate and property',
    title: 'Every listing launches on time, in one brand.',
    intro: 'Property marketing is a production calendar with hard dates. A new instruction arrives, the launch window is fixed, and every format has to exist before it opens. REMAU exists to run that calendar as a system rather than a series of favours.',
    friction: { title: 'Why property marketing loses the launch window.', items: [
      { title: 'Production is scheduled after the instruction', text: 'The listing waits for a photographer while the launch date moves closer.' },
      { title: 'Each agent assembles their own assets', text: 'The brand fragments across portals because nobody owns the template.' },
      { title: 'One shoot, many separate projects', text: 'The film, cutdowns, plan and social clips are briefed as four jobs.' },
    ] },
    deliverables: { title: 'The full launch kit, produced as one unit.', intro: 'REMAU scopes the work per instruction and per portfolio, because a single tower and a 40-listing agency are different production lines.', items: [
      { tag: 'Film', title: 'Listing films', text: 'The property film, cut for portal, web and social from one shoot.' },
      { tag: 'Plan', title: 'Floor-plan animation', text: 'Plans animated to show flow and scale before a viewing.' },
      { tag: 'Brand', title: 'Agent brand systems', text: 'Templates that keep every agent inside the same identity.' },
      { tag: 'Distribution', title: 'Portal cutdowns', text: 'Every format the portals accept, delivered together.' },
      { tag: 'Tour', title: '360 tours', text: 'Navigable tours with a consistent interface and captions.' },
      { tag: 'Launch', title: 'Launch kits', text: 'The complete asset set for a new instruction in one delivery.' },
    ] },
    process: { title: 'One instruction, one production line.', intro: 'The calendar is set at the start of the month and protected through it.', items: [
      { title: 'Instruction intake', text: 'Property, agent, channels and launch date are recorded once.' },
      { title: 'Treatment', text: 'Capture route, shot list and formats are agreed at Gate 2.' },
      { title: 'Production and QA', text: 'Film, plan and cutdowns are produced and checked together.' },
      { title: 'Launch release', text: 'The full kit is released at Gate 5, with sources handed over.' },
    ] },
    fit: { title: 'A developer, brokerage or agency with a steady flow of instructions.', text: 'REMAU fits when listings are lost to production delay or when agents produce assets independently. Capacity and turnaround are agreed per client in the brief.', list: ['A launch calendar with fixed dates', 'A multi-agent brand that must stay consistent', 'A portfolio with recurring media needs'] },
    faq: { title: 'Before you brief REMAU.', intro: 'On scope, timing and working with assets you already have.', items: [
      { q: 'Is REMAU only for developers?', a: 'No. It serves developers, brokerages and agencies, and the scope changes with the number of instructions and formats.' },
      { q: 'Can you work with existing photography?', a: 'Yes. Existing assets can be graded, cut and systemised, with new capture scoped where the library is thin.' },
      { q: 'How fast is a listing delivered?', a: 'Delivery timing is agreed in the brief for each instruction. We do not publish a fixed turnaround promise, because it depends on access and format.' },
    ] },
    back, next: { label: 'The REMAU track', page: 'cap-remau' },
    cta: { title: 'Bring one launch date and one property.', text: 'We will scope the kit, the formats and the production route, and tell you what the calendar allows.' },
  },

  'ind-professional': {
    id: 'ind-professional', kind: 'industry', tracks: ['strategy', 'creative', 'digital'],
    meta: { title: 'Professional services marketing — proposals, credentials, insight | Quantocos GC³', description: 'Professional services: proposal systems, credential decks, thought leadership and client onboarding from one GC³ pod.' },
    eyebrow: 'Industry · Professional services',
    title: 'Win the work with the same rigour you deliver it.',
    intro: "Firms that sell expertise often describe it worse than they practise it. Proposals are rebuilt from scratch, credentials live in partners' laptops and the website lags the firm's actual capability. A pod turns that material into a system.",
    friction: { title: 'Where expertise gets lost in the telling.', items: [
      { title: 'Every proposal restarts', text: 'Partners rebuild the same document because no reusable system exists.' },
      { title: 'Credentials are out of date', text: 'The website describes work the firm no longer does, in language it no longer uses.' },
      { title: 'Thought leadership has no cadence', text: 'Insights are published in bursts when someone has time, then stop.' },
    ] },
    deliverables: { title: 'A proposal system, a credential library and a publishing cadence.', intro: 'The pod builds the reusable core first, then helps the firm keep it current.', items: [
      { tag: 'Win', title: 'Proposal system', text: 'A modular document with approved language and evidence slots.' },
      { tag: 'Proof', title: 'Credential decks', text: 'Case material and team credentials in one maintained library.' },
      { tag: 'Content', title: 'Thought leadership', text: 'A publishing cadence with briefs, editing and design.' },
      { tag: 'Delivery', title: 'Client onboarding', text: 'The welcome pack, process guide and communication templates.' },
      { tag: 'Digital', title: 'Website', text: 'Service pages, team pages and insights built on one structure.' },
      { tag: 'Pitch', title: 'Pitch support', text: 'The presentation and one-pager for a specific opportunity.' },
    ] },
    process: { title: 'Build the core once, then keep it current.', intro: 'A proposal system only pays back if someone maintains it.', items: [
      { title: 'Audit', text: 'Existing proposals, credentials and pages are reviewed together.' },
      { title: 'System design', text: 'The reusable structure and language are agreed at Gate 2.' },
      { title: 'Build', text: 'Modules, decks and pages are produced and checked at Gate 3.' },
      { title: 'Maintain', text: 'The pod refreshes evidence and content on an agreed cadence.' },
    ] },
    fit: { title: 'A firm whose partners sell expertise faster than the marketing team can document it.', text: 'The pod fits when there is real client work to describe and a partner willing to approve the language. It does not replace business development or legal review.', list: ['A partner group willing to share case material', 'A named marketing or BD owner', 'A steady pipeline of proposals'] },
    faq: { title: 'Before you brief a professional services pod.', intro: 'On confidentiality, approval and what the pod will not claim.', items: [
      { q: 'How do you handle client confidentiality?', a: 'Case material is used only in the form you approve, with named clients removed where required. The evidence file records what may be said and where.' },
      { q: 'Can partners approve in review?', a: 'Yes. The approval path is agreed at Gate 1 and usually runs through one partner plus the marketing owner.' },
      { q: 'Do you write the thought leadership?', a: 'We can write, edit and design it. The subject expertise and the final approval stay with the firm.' },
    ] },
    back, next: { label: 'External communications', page: 'sol-external' },
    cta: { title: 'Send one proposal you are proud of and one you are not.', text: 'We will show you what can be systemised, what needs new evidence and what the first month would produce.' },
  },

  'ind-retail': {
    id: 'ind-retail', kind: 'industry', tracks: ['creative', 'digital', 'automation'],
    meta: { title: 'Retail and e-commerce marketing — seasonal systems on one pod | Quantocos GC³', description: 'Retail and e-commerce: product content, campaign calendars, lifecycle email and seasonal launch systems from one GC³ pod.' },
    eyebrow: 'Industry · Retail and e-commerce',
    title: 'Seasonal demand, without the seasonal scramble.',
    intro: 'Retail marketing runs on a calendar that cannot move. The range lands, the campaign opens and every product page, email and social asset has to be ready on the same day. A pod builds the system before the season, then runs it through the peak.',
    friction: { title: 'Why seasonal campaigns arrive half-finished.', items: [
      { title: 'The calendar is set before the assets exist', text: 'Dates are locked in the plan, then production starts late and the launch slips.' },
      { title: 'Product content is inconsistent', text: 'Each range is described and photographed to a different standard.' },
      { title: 'Email is written campaign by campaign', text: 'Lifecycle messages are rebuilt for every promotion instead of running as a system.' },
    ] },
    deliverables: { title: 'The season built as a system, then executed.', intro: 'The pod prepares the formats, templates and content rules before the calendar needs them.', items: [
      { tag: 'Plan', title: 'Campaign calendar', text: 'Every launch, asset and approval date in one plan.' },
      { tag: 'Catalog', title: 'Product content', text: 'Copy, image direction and page structure to one standard.' },
      { tag: 'Email', title: 'Lifecycle email', text: 'Sequences and templates that survive every promotion.' },
      { tag: 'Season', title: 'Seasonal launches', text: 'A repeatable kit for the peaks that happen every year.' },
      { tag: 'Channels', title: 'Social systems', text: 'Formats and crops that keep the feed consistent.' },
      { tag: 'Data', title: 'Reporting', text: 'One definition per metric, read on a fixed cadence.' },
    ] },
    process: { title: 'Prepare before the peak, run during it.', intro: 'The pod front-loads the system so the season itself is execution, not invention.', items: [
      { title: 'Calendar lock', text: 'Launch dates and approval windows are agreed for the season.' },
      { title: 'System build', text: 'Templates, rules and content structures are signed off at Gate 2.' },
      { title: 'Production waves', text: 'Assets are produced in waves and checked ahead of each date.' },
      { title: 'In-season support', text: 'The pod handles cutdowns and corrections during the peak.' },
    ] },
    fit: { title: 'A retail or e-commerce team with a fixed promotional calendar and recurring content demand.', text: 'The pod fits when the range and the dates are known far enough ahead to build a system. It is not a substitute for merchandising or media buying.', list: ['A locked seasonal calendar', 'Product data and imagery access', 'A marketing owner who can approve waves'] },
    faq: { title: 'Before you brief a retail pod.', intro: 'On calendars, volume and the honest limits of a monthly pod.', items: [
      { q: 'Can you handle peak volume?', a: 'Volume is agreed in the brief and measured in credits. If the peak needs more than the pod can absorb, we say so before the calendar is locked.' },
      { q: 'Do you produce product photography?', a: 'Image direction and asset production can be scoped. Physical shoots are quoted separately with crew and location.' },
      { q: 'Can you work with our e-commerce platform?', a: 'Yes, where the platform allows a clean template build. Access and handover are recorded at Gate 1.' },
    ] },
    back, next: { label: 'Growth and marketing', page: 'sol-growth' },
    cta: { title: 'Send the next seasonal calendar.', text: 'We will show you where the system needs to exist before the dates arrive.' },
  },

  'ind-technology': {
    id: 'ind-technology', kind: 'industry', tracks: ['strategy', 'interactive', 'digital'],
    meta: { title: 'Technology and startup marketing — product story, demos, launches | Quantocos GC³', description: 'Technology and startups: product marketing, demo builds, launch assets and investor materials from one GC³ pod.' },
    eyebrow: 'Industry · Technology and startups',
    title: 'Explain the product before the market asks twice.',
    intro: 'Technical teams ship faster than they can explain. The product changes, the site does not, and the demo is rebuilt for every sales call. A pod keeps the story, the site and the demo in step with the release.',
    friction: { title: 'Where a good product gets a bad explanation.', items: [
      { title: 'The site lags the release', text: 'Marketing pages describe a version of the product that shipped two quarters ago.' },
      { title: 'The demo is a sales artefact', text: 'Every call gets a bespoke walkthrough because there is no shared demo.' },
      { title: 'The story changes by audience', text: 'Investors, buyers and developers hear three different descriptions of the same product.' },
    ] },
    deliverables: { title: 'One product story, expressed for each audience.', intro: 'The pod keeps a single source of truth and builds the formats around it.', items: [
      { tag: 'Position', title: 'Product marketing', text: 'Positioning and message architecture tied to the roadmap.' },
      { tag: 'Interactive', title: 'Demo builds', text: 'A guided product demo that runs without a sales call.' },
      { tag: 'Launch', title: 'Launch assets', text: 'Release film, changelog and social kit from one direction.' },
      { tag: 'Digital', title: 'Website', text: 'Product, pricing and docs pages built as one system.' },
      { tag: 'Capital', title: 'Investor materials', text: 'Narrative and deck support for fundraising conversations.' },
      { tag: 'Docs', title: 'Developer content', text: 'Docs visuals, diagrams and tutorials that match the product.' },
    ] },
    process: { title: 'Ship the story with the release.', intro: 'The pod works to the release calendar, not to a separate marketing calendar.', items: [
      { title: 'Release review', text: 'What shipped, what changed and who needs to hear it are agreed.' },
      { title: 'Message update', text: 'Positioning and copy are revised where the release changes them.' },
      { title: 'Asset build', text: 'Pages, demo and launch assets are produced together.' },
      { title: 'Release', text: 'Everything goes live with the release at Gate 5.' },
    ] },
    fit: { title: 'A product team that ships regularly and has no owner for the explanation.', text: 'The pod fits when releases are planned enough to work against. It does not replace product management, engineering or investor relations.', list: ['A release calendar', 'Access to product and demo environments', 'A founder or product lead who can approve'] },
    faq: { title: 'Before you brief a technology pod.', intro: 'On releases, demos and the boundary with engineering.', items: [
      { q: 'Do you write technical documentation?', a: 'We produce documentation visuals, structure and editing. Deep reference documentation stays with engineering.' },
      { q: 'Can the demo use real product data?', a: 'Only with an approved environment and a data-handling note. Synthetic data is the default for public demos.' },
      { q: 'Can you support a fundraise?', a: 'We can build the narrative and the materials. We do not provide fundraising advice or introductions.' },
    ] },
    back, next: { label: 'The Interactive track', page: 'cap-interactive' },
    cta: { title: 'Bring the next release and the current site.', text: 'We will show you exactly where the story and the product have drifted apart.' },
  },
};
