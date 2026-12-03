/**
 * Commercial facts — the single source of truth for every price, credit value
 * and plan rule shown on the site. Values are copied from the source site's
 * HTML pages (home, pricing, terms, faq). See CONTENT-INVENTORY.md §1, §21.
 *
 * RULES
 *  - Currency is USD for every locale. Locale formatting changes display only.
 *  - Do not add regional prices here without written approval (CONTENT-ISSUES #20).
 *  - Do not add catalogue items that only appear in llms.txt (CONTENT-ISSUES #14, #15).
 */

export const CURRENCY = 'USD' as const;
export const CREDIT_RATE = 25;

export type TrackId = 'creative' | 'digital' | 'strategy' | 'interactive' | 'automation' | 'remau';

export interface Pod {
  track: TrackId;
  name: string;
  published: boolean;
  monthly?: number;
  credits?: number;
  summary: string;
}

export const PODS: Record<TrackId, Pod> = {
  creative: { track: 'creative', name: 'Creative Pod', published: true, monthly: 3000, credits: 120, summary: 'Brand, campaigns and everyday communications.' },
  digital: { track: 'digital', name: 'Digital Pod', published: true, monthly: 6000, credits: 240, summary: 'Search visibility, content and digital demand.' },
  strategy: { track: 'strategy', name: 'Strategy Pod', published: true, monthly: 9000, credits: 360, summary: 'Research, positioning and business decisions.' },
  interactive: { track: 'interactive', name: 'Interactive Pod', published: false, summary: '3D, augmented reality and immersive experiences.' },
  automation: { track: 'automation', name: 'Automation Pod', published: false, summary: 'Intelligent agents and connected workflows.' },
  remau: { track: 'remau', name: 'REMAU', published: false, summary: 'Marketing and business support built for real estate operations.' },
};

export const TRACK_ORDER: TrackId[] = ['creative', 'digital', 'strategy', 'interactive', 'automation', 'remau'];
export const PUBLISHED_TRACKS: TrackId[] = ['creative', 'digital', 'strategy'];

export const PILOT = {
  price: 1500,
  credits: 60,
  days: 14,
  creditBackWindowDays: 14,
} as const;

/** Range slider on the source pricing page: min 20, max 480, step 20, default 120. */
export const CALCULATOR = {
  min: 20,
  max: 480,
  step: 20,
  initial: 120,
  presets: [
    { label: 'Pilot', credits: 60 },
    { label: 'Creative', credits: 120 },
    { label: 'Digital', credits: 240 },
    { label: 'Strategy', credits: 360 },
  ],
} as const;

export interface CatalogueItem {
  id: string;
  name: string;
  credits: number;
  track: TrackId;
  /** Where the item is published on the source HTML. */
  source: 'home' | 'pricing' | 'home+pricing';
}

/**
 * Line items published with credit values on the source HTML pages only.
 * Home page: four items per pod (Creative, Digital, Strategy, Interactive, Automation).
 * Pricing page: five example items.
 */
export const CATALOGUE: CatalogueItem[] = [
  // Creative (home)
  { id: 'social-static-post', name: 'Social static post', credits: 1.5, track: 'creative', source: 'home+pricing' },
  { id: 'carousel', name: 'Carousel', credits: 3.5, track: 'creative', source: 'home' },
  { id: 'monthly-social-pack', name: 'Monthly social pack (12 posts)', credits: 17.25, track: 'creative', source: 'home+pricing' },
  { id: 'brand-guidelines', name: 'Brand guidelines', credits: 28.75, track: 'creative', source: 'home' },
  // Creative (pricing)
  { id: 'web-copy', name: 'Website or landing page copy', credits: 3.5, track: 'creative', source: 'pricing' },
  { id: 'explainer-video', name: 'Explainer video, 60 to 90 seconds', credits: 28.75, track: 'creative', source: 'pricing' },
  // Digital (home + pricing)
  { id: 'on-page-optimization', name: 'On-page optimization', credits: 2.25, track: 'digital', source: 'home' },
  { id: 'seo-article', name: 'SEO article', credits: 5.75, track: 'digital', source: 'home' },
  { id: 'keyword-research', name: 'Keyword research & cluster map', credits: 7.25, track: 'digital', source: 'home' },
  { id: 'technical-seo-audit', name: 'Technical SEO audit', credits: 11.5, track: 'digital', source: 'home' },
  { id: 'landing-page', name: 'Landing page design, copy and build', credits: 17.25, track: 'digital', source: 'pricing' },
  // Strategy (home)
  { id: 'messaging-framework', name: 'Messaging framework', credits: 11.5, track: 'strategy', source: 'home' },
  { id: 'competitive-landscape', name: 'Competitive landscape analysis', credits: 14.5, track: 'strategy', source: 'home' },
  { id: 'market-research', name: 'Market research report', credits: 23, track: 'strategy', source: 'home' },
  { id: 'brand-strategy', name: 'Brand strategy & positioning', credits: 28.75, track: 'strategy', source: 'home' },
  // Interactive (home) — pod is scoped per client
  { id: '3d-render-set', name: '3D product render set', credits: 8.75, track: 'interactive', source: 'home' },
  { id: '3d-model', name: '3D product model', credits: 17.25, track: 'interactive', source: 'home' },
  { id: 'social-ar-filter', name: 'Social AR filter', credits: 17.25, track: 'interactive', source: 'home' },
  { id: 'webar-experience', name: 'WebAR product experience', credits: 43.25, track: 'interactive', source: 'home' },
  // Automation (home) — pod is scoped per client
  { id: 'simple-workflow', name: 'Simple workflow', credits: 3, track: 'automation', source: 'home' },
  { id: 'standard-workflow', name: 'Standard workflow', credits: 8.75, track: 'automation', source: 'home' },
  { id: 'automation-discovery', name: 'Automation discovery & audit', credits: 8.75, track: 'automation', source: 'home' },
  { id: 'complex-workflow', name: 'Complex workflow', credits: 23, track: 'automation', source: 'home' },
];

/** The five home-page deliverables each pod shows (credits in brackets). */
export function catalogueFor(track: TrackId, source?: CatalogueItem['source']) {
  return CATALOGUE.filter((i) => i.track === track && (!source || i.source.includes(source)));
}

/** REMAU publishes deliverables without credit values. */
export const REMAU_DELIVERABLES = ['Listing films', 'Floor-plan animation', 'Portal cutdowns', 'Agent brand systems'];

export const NEVER_CHARGED = ['Onboarding', 'Brand ingestion', 'Brief clarification', 'Asset handover', 'Monthly pod review'];

export const GATES = [
  { n: 1, code: 'G1', name: 'Brief approval', text: 'Scope, deliverables and a credit estimate are agreed in writing.' },
  { n: 2, code: 'G2', name: 'Direction selection', text: 'You choose the route before production starts.' },
  { n: 3, code: 'G3', name: 'Internal QA', text: 'The pod checks the work before you are asked to review it.' },
  { n: 4, code: 'G4', name: 'Client review', text: 'Your review window; comments are logged and resolved.' },
  { n: 5, code: 'G5', name: 'Go-live', text: 'Files, sources and handover notes are released.' },
] as const;

export function creditsToUSD(credits: number) {
  return credits * CREDIT_RATE;
}
