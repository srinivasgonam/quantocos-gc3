import type { Landing } from '../types';

/* Source: solutions/*.html (CONTENT-INVENTORY §10–13). */
const back = { label: 'All solutions', page: 'solutions' };
const next = { label: 'Plans and pricing', page: 'pricing' };

export const solutions: Record<string, Landing> = {
  'sol-internal': {
    id: 'sol-internal', kind: 'solution', tracks: ['creative', 'strategy', 'digital'],
    meta: { title: 'Internal communications team on one subscription | Quantocos GC³', description: 'Internal communications: message architecture, leadership video, town-hall visuals and manager toolkits from one GC³ pod.' },
    eyebrow: 'Solution · Internal communications',
    title: 'Get the whole team telling the same story.',
    intro: 'Internal communication fails quietly: the strategy is announced, then each function rewrites it for its own audience. A pod holds the message architecture and produces the assets that carry it, from leadership film to the manager pack.',
    friction: { title: 'Why internal communication stops landing.', items: [
      { title: 'Every function rewrites the message', text: 'The strategy is interpreted in each department until the versions no longer agree.' },
      { title: 'Leadership film is a one-off', text: 'A single video is produced for the town hall, then the next announcement starts from zero.' },
      { title: 'Managers get a slide, not a script', text: 'Front-line managers are asked to carry the message without the assets or the language to do it.' },
    ] },
    deliverables: { title: 'A message system your managers can actually use.', intro: 'The pod builds the narrative once, then produces the formats each audience needs.', items: [
      { tag: 'Foundation', title: 'Message architecture', text: 'One page the whole company can repeat without drifting.' },
      { tag: 'Film', title: 'Leadership video', text: 'A repeatable interview and edit format, not a one-off production.' },
      { tag: 'Events', title: 'Town-hall visuals', text: 'Slides, stage graphics and short films built from the same system.' },
      { tag: 'Enablement', title: 'Manager toolkits', text: 'Scripts, FAQs and one-page guides for the people carrying the message.' },
      { tag: 'Onboarding', title: 'Onboarding library', text: 'The story a new joiner meets in week one.' },
      { tag: 'Change', title: 'Change communications', text: 'Templates for the announcements that arrive under pressure.' },
    ] },
    process: { title: 'A quarterly narrative, produced monthly.', intro: 'The rhythm matters more than any single asset. This is how the pod keeps it.', items: [
      { title: 'Narrative review', text: "The quarter's story is agreed with the people who own the change." },
      { title: 'Production set', text: 'Film, slides and manager assets are produced as one batch.' },
      { title: 'Internal QA', text: 'Consistency and accessibility are checked before release.' },
      { title: 'Rollout support', text: 'The pod supplies cutdowns and answers for the rollout week.' },
    ] },
    fit: { title: 'A company whose strategy is clearer in the boardroom than in the break room.', text: 'The pod fits when there is a real change to communicate and someone accountable for it. It is less useful when the message itself has not been decided.', list: ['A change programme with a date', 'A leadership team willing to be filmed', 'An internal owner who can approve'] },
    faq: { title: 'Before you brief internal communications.', intro: 'The practical questions, answered without jargon.', items: [
      { q: 'Do you need access to our intranet?', a: 'Usually not. We produce the assets and the copy; publishing stays with your internal team unless the brief includes platform work.' },
      { q: 'Can leaders be filmed remotely?', a: 'Yes. Remote capture is the default; in-person production is scoped separately with travel and crew.' },
      { q: 'How do you handle sensitive announcements?', a: 'Access is limited to the named pod and approver, and drafts stay inside the agreed review path. We do not publish anything externally.' },
    ] },
    back, next,
    cta: { title: 'Give the next announcement a system behind it.', text: 'Bring the change, the audience and the date. We will scope the narrative, the assets and the rollout support.' },
  },

  'sol-external': {
    id: 'sol-external', kind: 'solution', tracks: ['strategy', 'creative', 'digital'],
    meta: { title: 'External communications — one story everywhere | Quantocos GC³', description: 'External communications: narrative, launch sequencing, campaign assets and spokesperson materials from one GC³ pod.' },
    eyebrow: 'Solution · External communications',
    title: 'One story, told the same way everywhere.',
    intro: "A market hears a company through many mouths: the site, the launch film, the founder's post, the sales deck. When each one is produced separately, the story drifts. A pod keeps the narrative fixed and varies only the format.",
    friction: { title: 'Where external messaging comes apart.', items: [
      { title: 'The announcement is written by committee', text: 'Every stakeholder adds a qualifier until the claim says nothing.' },
      { title: 'The story changes by channel', text: 'The site, the film and the pitch each describe a slightly different company.' },
      { title: 'The launch ends at launch', text: 'There is no plan for the six weeks after the announcement, when the story must keep working.' },
    ] },
    deliverables: { title: 'A narrative, a launch sequence and the assets to fill it.', intro: 'The work is built around a single written position, then extended into every channel the launch needs.', items: [
      { tag: 'Position', title: 'Narrative and proof', text: 'A written position with the evidence that supports each claim.' },
      { tag: 'Sequence', title: 'Launch sequencing', text: 'What goes out, in what order, and who owns each moment.' },
      { tag: 'Creative', title: 'Campaign assets', text: 'Film, static, social and sales material from one direction.' },
      { tag: 'Media', title: 'Spokesperson materials', text: 'Briefing notes, Q&A and holding lines for the people speaking.' },
      { tag: 'Digital', title: 'Announcement pages', text: 'A page built to carry the story and the proof together.' },
      { tag: 'Preparedness', title: 'Issues templates', text: 'Pre-agreed structure for the moments nobody schedules.' },
    ] },
    process: { title: 'The sequence is the deliverable.', intro: 'A launch is a set of dates with owners, not a folder of files.', items: [
      { title: 'Position and proof', text: 'The claim and its evidence are agreed before any asset is made.' },
      { title: 'Sequence', text: 'Dates, channels, spokespeople and approvals are mapped at Gate 2.' },
      { title: 'Production', text: 'Assets are built in the order the sequence needs them.' },
      { title: 'After-launch', text: 'The pod continues with the cutdowns and follow-up content the story needs.' },
    ] },
    fit: { title: 'A company with something to announce and more than one channel to say it on.', text: 'The pod fits when the claim can be supported with evidence and a named spokesperson is available. It does not replace media relations or legal review.', list: ['A launch, funding event or market entry', 'A founder willing to be the voice', 'An approver inside the company'] },
    faq: { title: 'Before you brief external communications.', intro: 'What the pod does, and what it deliberately leaves to others.', items: [
      { q: 'Do you do media relations?', a: 'No. We prepare the narrative, the materials and the sequence; outreach stays with your PR team or a specialist agency.' },
      { q: 'Can you write the announcement?', a: 'Yes. Copy is part of the production, and it is checked against the approved position and the evidence file.' },
      { q: 'How do you handle legal review?', a: 'Legal review is a required gate in the sequence. We build the time for it rather than working around it.' },
    ] },
    back, next,
    cta: { title: 'Fix the story before you fix the launch date.', text: 'Send the claim you want to make and the evidence behind it. We will tell you what holds and what needs work.' },
  },

  'sol-growth': {
    id: 'sol-growth', kind: 'solution', tracks: ['creative', 'digital', 'strategy'],
    meta: { title: 'Growth and marketing — campaigns that keep producing | Quantocos GC³', description: 'Growth and marketing: performance creative, landing pages, lifecycle email and a measurement plan from one GC³ pod.' },
    eyebrow: 'Solution · Growth and marketing',
    title: 'A campaign that keeps producing after launch.',
    intro: 'Most campaign spend ends when the launch ends, because the assets were built for one moment. A pod builds the system behind the campaign: the formats, pages, lifecycle messages and measurement that let it keep running.',
    friction: { title: 'Why campaigns stop working once the launch is over.', items: [
      { title: 'Assets are built for one placement', text: 'A hero film is delivered, then every channel needs a version nobody planned for.' },
      { title: 'The page and the ad disagree', text: 'Traffic lands on a page that was built before the campaign existed.' },
      { title: 'Nobody owns the test queue', text: 'Ideas are discussed but not prioritised, so the same experiment is argued twice.' },
    ] },
    deliverables: { title: 'The campaign, the page and the readout as one unit.', intro: 'Growth work only compounds when creative, web and measurement share a brief.', items: [
      { tag: 'Creative', title: 'Performance creative', text: 'A format system with enough variants to learn from.' },
      { tag: 'Web', title: 'Landing pages', text: 'Designed and built to match the promise in the ad.' },
      { tag: 'Email', title: 'Lifecycle email', text: 'Sequences for the people who arrive before they are ready.' },
      { tag: 'Data', title: 'Measurement plan', text: 'Events and definitions agreed before spend starts.' },
      { tag: 'Experiments', title: 'Test queue', text: 'A prioritised list with one written readout per result.' },
      { tag: 'Operations', title: 'Content operations', text: 'A cadence that survives a change of staff.' },
    ] },
    process: { title: 'A monthly loop, not a one-off launch.', intro: 'Each month adds to the system rather than rebuilding it.', items: [
      { title: 'Brief and baseline', text: 'The outcome, audience and current measurement are written down.' },
      { title: 'Build the set', text: 'Creative, pages and lifecycle are produced against one direction.' },
      { title: 'Run and read', text: 'The test queue runs and each result gets a written readout.' },
      { title: 'Rebalance', text: "The next month's scope is set from what the readout showed." },
    ] },
    fit: { title: 'A marketing team with spend running and no single owner of the whole path.', text: 'The pod fits when there is enough activity to learn from month to month. It is not a substitute for a media buying team.', list: ['A campaign with more than one channel', 'Analytics access and a named owner', 'A monthly decision rhythm'] },
    faq: { title: 'Before you brief growth work.', intro: 'On results, measurement and the honest limits of a creative pod.', items: [
      { q: 'Can you promise performance?', a: 'No. We build the system, run the tests and report what happened. Results depend on the offer, the market and the spend.' },
      { q: 'Do you buy media?', a: 'No. Media buying stays with you or your agency; the pod supplies the creative, the pages and the measurement.' },
      { q: 'What counts as a result?', a: 'The outcome and its measure are agreed at Gate 1. Anything not in that definition is reported as an observation, not a result.' },
    ] },
    back, next,
    cta: { title: 'Bring the campaign you are about to run.', text: 'We will show you where the assets, the page and the measurement need to line up before spend starts.' },
  },

  'sol-operations': {
    id: 'sol-operations', kind: 'solution', tracks: ['automation', 'digital', 'strategy'],
    meta: { title: 'Business operations — workflow automation and internal tools | Quantocos GC³', description: 'Business operations: workflow mapping, internal tools, automation and reporting built by one GC³ pod on one credit pool.' },
    eyebrow: 'Solution · Business operations',
    title: 'Remove the step, then prove the time came back.',
    intro: 'Operational drag rarely comes from one broken process; it comes from the handoffs between five working ones. A pod maps the flow, automates the repeatable parts and builds the small tools a person still needs to own.',
    friction: { title: 'Where operational time quietly disappears.', items: [
      { title: 'The handoff has no owner', text: 'Each team completes its step, and the work waits in the gap between them.' },
      { title: 'The report is rebuilt monthly', text: 'Someone assembles the same numbers by hand because no one owns the definition.' },
      { title: 'A new tool adds a new queue', text: 'Automation saves one step and creates a review queue nobody staffed.' },
    ] },
    deliverables: { title: 'Mapped, automated and documented in that order.', intro: 'The map comes first; nothing is automated until the current process is written down.', items: [
      { tag: 'Map', title: 'Workflow map', text: 'The current process, its exceptions and its owners on one page.' },
      { tag: 'Agents', title: 'AI agents', text: 'Task agents with defined tools, limits and escalation paths.' },
      { tag: 'Tools', title: 'Internal tools', text: 'Small interfaces for the steps a person must still approve.' },
      { tag: 'Data', title: 'Reporting', text: 'One definition per metric, assembled automatically.' },
      { tag: 'Documentation', title: 'SOP library', text: 'The written procedure that outlives the person who knew it.' },
      { tag: 'Quality', title: 'Evaluation records', text: 'The test set and the results for every release.' },
    ] },
    process: { title: 'Automation is released against a test set.', intro: 'A build is not finished when it runs; it is finished when the result is documented.', items: [
      { title: 'Map', text: 'The workflow is observed and written down, including exceptions.' },
      { title: 'Design', text: 'Automation points and human approval points are agreed at Gate 2.' },
      { title: 'Build and test', text: 'The build is checked against a defined test set at Gate 3.' },
      { title: 'Release and record', text: 'The release ships with its evaluation record and SOP.' },
    ] },
    fit: { title: 'An operations lead who can name the process that consumes the most attention.', text: 'The pod fits when the workflow is stable enough to describe and a person can own the approval point. It is not a licence to automate a process nobody understands.', list: ['A repeatable process with clear exceptions', 'Access to the systems involved', 'A named human owner for approvals'] },
    faq: { title: 'Before you brief an operations build.', intro: 'On scope, risk and what happens when the automation is wrong.', items: [
      { q: 'Does the automation always work?', a: 'No. We test against an agreed set and publish the results. The evaluation record shows what passed and what did not.' },
      { q: 'Who owns the agents?', a: 'You do, under the IP assignment in the engagement letter. The pod documents how each one is built and operated.' },
      { q: 'How is this priced?', a: 'Automation is scoped per client because the build depends on your systems. You get a written scope and monthly figure first.' },
    ] },
    back, next,
    cta: { title: 'Name one process that eats a day a week.', text: 'We will map it, show where the handoffs cost time and quote the build before anything starts.' },
  },
};
