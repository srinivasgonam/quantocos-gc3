/**
 * Self-hosted Unsplash photography (Unsplash License — free for commercial use).
 * Files live in /public/images: `<file>.webp` (1920px heroes / 1200px blocks) and `<file>-768.webp`.
 * Records for every image: docs/image-credits.md.
 *
 * Rules: these are general scene photos. Never caption or label the people in them as
 * Quantocos staff, team, clients or testimonials, and never put names, quotes or titles next to a face.
 */

export interface Photo {
  slot: string;
  file: string;
  alt: string;
  /** Intrinsic size of the large file. */
  w: number;
  h: number;
  /** Unsplash photo id → https://unsplash.com/photos/<id> */
  id: string;
  /** object-position when the frame crops the photo. */
  pos?: string;
}

const p = (slot: string, file: string, id: string, w: number, h: number, alt: string, pos?: string): Photo => ({ slot, file, id, w, h, alt, pos });

export const PHOTOS = {
  // Homepage scenes (H0 hero uses the ring video; H3 has no usable photo)
  h1: p('H1', 'h1-vendors', 'l12wb6pAzuQ', 1200, 675, 'Person working alone under a desk lamp in a dark, empty office at night'),
  h2: p('H2', 'h2-connects', 'ob1oe1CGQ1s', 1200, 675, 'Four colleagues talking around a meeting table in a bright office'),
  h4: p('H4', 'h4-manager', 'GfelUIYT4uM', 1200, 675, 'Man in glasses standing with arms crossed while colleagues work at desks behind him in a colourful office', '50% 30%'),
  h5: p('H5', 'h5-gates', 'iPheGw7_UaI', 1200, 675, 'Three people at a table, one signing a document while the other two look on', '50% 30%'),
  h6: p('H6', 'h6-commercials', 'w4j16upQBqE', 1200, 952, 'People seated at desks listening to a presentation in a glass-walled meeting room'),
  h7: p('H7', 'h7-commitments', 'lZXX-QVdyXY', 1200, 675, 'Two men shaking hands across a café table with coffee and papers', '50% 35%'),
  h8: p('H8', 'h8-start', '6hb3u7YOFFk', 1200, 675, 'Two people talking in a bright office corridor while others walk past', '50% 55%'),

  // Page heroes
  capabilities: p('C0', 'c0-capabilities', '_BHlEskTT4c', 1920, 1080, 'Four people in discussion around a table with a laptop and notebooks', '62% 50%'),
  'cap-digital': p('C2', 'c2-digital', '7f0_sXc9lT8', 1920, 1080, 'Woman typing on a laptop at a desk, with sticky notes on the wall behind her'),
  'cap-automation': p('C5', 'c5-automation', 'fdGTi4IcaJc', 1920, 1659, 'Man working at a laptop in a dark room lit by several monitors', '68% 45%'),
  solutions: p('S0', 's0-solutions', 'z7EJoGtNHDg', 1920, 1789, 'Man in a dark suit looking out of a high-rise window at city towers'),
  'sol-growth': p('S3', 's3-growth', 'jPLvaZ06uy0', 1920, 1080, 'Colleagues cheering together around a laptop in an open-plan office', '40% 50%'),
  'sol-operations': p('S4', 's4-operations', '7tXA8xwe4W4', 1920, 1080, 'People pointing at a wall of sticky notes laid out as a workflow', '35% 50%'),
  industries: p('I0', 'i0-industries', '2lHi2tyOyEI', 1920, 1440, 'Rooftop terrace with people walking beneath a curved glass skyscraper'),
  'ind-real-estate': p('I1', 'i1-real-estate', '69K2AGQc_Yw', 1920, 1151, 'Handshake over a scale model of a house, with keys and a contract on the table'),
  'ind-professional': p('I2', 'i2-professional', 'RbYg6fKSfcY', 1920, 1080, 'Three people at a meeting table working through a printed chart together', '50% 40%'),
  'ind-retail': p('I3', 'i3-retail', 'lxSCLNX3rMo', 1920, 1080, 'Photographer shooting a model in a white studio, with the shot on a laptop', '60% 50%'),
  gc3: p('M1', 'm1-gc3', 'oWp_brmeBdQ', 1920, 1080, 'Four people in business clothes talking in a bright office lobby'),
  'cap-creative': p('C1', 'c1-creative', 'vuFwCFz1nj0', 1920, 1080, 'Two people sorting colour swatches and printed photographs across a studio table', '55% 45%'),
  'cap-strategy': p('C3', 'c3-strategy', 'wNxbeoNUg_4', 1920, 1080, 'Three people at a dark table pointing at a sheet of paper while they talk through a plan', '60% 50%'),
  'cap-interactive': p('C4', 'c4-interactive', 'Z6UFA9MxTl0', 1920, 1080, 'Man at a desk wearing a virtual reality headset and holding motion controllers', '35% 50%'),
  'cap-remau': p('C6', 'c6-remau', 'nVKHMvkFwF8', 1920, 1080, 'Man in a light suit on a high balcony overlooking towers and new buildings under construction', '60% 50%'),
  'sol-internal': p('S1', 's1-internal', 'ULh4MH-VxwI', 1920, 1080, 'Overhead view of four colleagues talking together in a bright office lobby', '45% 50%'),
  'sol-external': p('S2', 's2-external', 'NWT8Hya-_WQ', 1920, 1080, 'Smiling man on a phone call at his desk, taking notes beside a laptop', '65% 50%'),
  'ind-technology': p('I4', 'i4-technology', 'RdEFWm0N84o', 1070, 856, 'Three young colleagues working on laptops at a conference table in a high-rise office'),
  how: p('M3', 'm3-how', 'dCegmWZ1O_k', 1920, 1080, 'Man showing a colleague something on a tablet outside an office building', '65% 50%'),
  'custom-pod': p('M7', 'm7-custom-pod', '71tQekZUJvM', 1920, 1080, 'Three colleagues walking and talking together outside an office building'),
  pricing: p('M4', 'm4-pricing', 'heiYgqp0Tsk', 1920, 1080, 'Desk with printed charts, a notebook and a calculator beside a laptop', '50% 60%'),
  pilot: p('M5', 'm5-pilot', 'yQhNMgl5Lag', 1920, 1080, 'Three people meeting over coffee in a café lounge', '45% 50%'),
  calculator: p('M6', 'm6-calculator', 'KKJOQg5grhQ', 1920, 1080, 'Woman in a grey blazer taking notes at a desk with a laptop', '40% 50%'),
  why: p('M8', 'm8-why', '2S7YTrRngAU', 1920, 1618, 'People working on laptops along a long meeting table'),
  about: p('P1', 'p1-company', 'AgndPU_229s', 1920, 1080, 'People talking beside floor-to-ceiling windows overlooking a snowy city', '45% 50%'),
  structure: p('P2', 'p2-structure', 't7GbuC_TnZo', 1920, 1080, 'Overhead view of people meeting on and beside a glass staircase'),
  trust: p('P3', 'p3-trust', 'Vvn0OD0IxBM', 1920, 1080, 'Woman reviewing a printed chart at a desk with a laptop', '35% 50%'),
  security: p('P4', 'p4-security', '_XeQ8XEWb4Q', 1920, 1280, 'Close-up of a handshake across a desk with documents', '45% 50%'),
  resources: p('P5', 'p5-resources', 'RdmLSJR-tq8', 1920, 1080, 'Hand writing with a pencil in an open lined notebook', '40% 50%'),
  insights: p('P6', 'p6-insights', 'sXS3dXe_bRY', 1920, 1048, 'Woman reading from a tablet beside a large window overlooking a city', '65% 50%'),
  faq: p('P11', 'p11-faq', '4PU-OC8sW98', 1920, 1282, 'Two women talking with notebooks at a white table by a window'),
  contact: p('P12', 'p12-contact', '9yCYGgPe5Kg', 1920, 1536, 'Hands typing a message on a laptop at a white desk', '40% 60%'),
  book: p('P13', 'p13-book', 'L0rCfOSyUlQ', 1920, 1080, 'Man on a phone call at his desk, gesturing towards a laptop'),
  notFound: p('P14', 'p14-not-found', '3UuYfWzuLtY', 1920, 1013, 'Man in glasses reading a notebook at a desk with a lamp and a plant', '75% 50%'),

  // Blocks inside pages
  podStaffed: p('M2', 'm2-staffed', 'vRcI-tt7U7I', 1200, 675, 'Man at a laptop with a colleague standing beside him, reviewing papers'),
  rightBuy: p('M9', 'm9-right-buy', 'wR56AUlEsE4', 1200, 675, 'Four people leaning over a table, reviewing printed documents together', '45% 50%'),

  // Insight cards (3:2)
  'ins-cost': p('P7', 'p7-insight-credits', 'JhevWHCbVyw', 1200, 800, 'Hands working a calculator on a desk beside a keyboard'),
  'ins-gates': p('P8', 'p8-insight-gates', 'BJqzjxwQhK8', 1200, 800, 'People at a meeting table reviewing printed pages, one marking a page with a pen'),
  'ins-pods': p('P9', 'p9-insight-pods', '0xvyG-lW0oE', 1200, 800, 'Two colleagues working through something together on one laptop in an open office'),
  'ins-measure': p('P10', 'p10-insight-measurement', 'KNQUEQwTCY4', 1200, 800, 'Person typing on a laptop that shows charts and graphs'),

  // Pod ring cards (home scene 3), 4:5. Hands, tools and spaces only — no faces, so no card implies who is on a pod.
  'pod-creative': p('POD1', 'pod-creative', 'CGpifH3FjOA', 800, 1000, 'Hand drawing with a stylus on a graphics tablet, with sketches on paper beside it'),
  'pod-digital': p('POD2', 'pod-digital', '3DN7VYRgyNk', 540, 675, 'Hand holding a stylus while working on a laptop at a wooden desk'),
  'pod-strategy': p('POD3', 'pod-strategy', 'O2o1hzDA7iE', 640, 800, 'Hands holding a pen over documents and folders on a meeting table'),
  'pod-interactive': p('POD4', 'pod-interactive', 'pqzRfBhd9r0', 788, 985, 'Hands pointing at hand-drawn website wireframes on a table'),
  'pod-automation': p('POD5', 'pod-automation', 'qAjJk-un3BI', 800, 1000, 'Overhead view of a person at a desk using a backlit keyboard and a mouse'),
  'pod-remau': p('POD6', 'pod-remau', 'PhYq704ffdA', 1200, 1500, 'Glass office towers seen from street level against the sky'),
} satisfies Record<string, Photo>;

/** Hero photo by page id (PageHero uses it in place of the geometric art when present). */
export const HERO_PHOTOS: Record<string, Photo | undefined> = PHOTOS as Record<string, Photo>;

/** Capability track → pod ring card photo. */
export const podPhoto = (track: string): Photo | undefined => (PHOTOS as Record<string, Photo>)['pod-' + track];

/** Insight note id → card photo. */
export const insightPhoto = (noteId: string): Photo | undefined => (PHOTOS as Record<string, Photo>)['ins-' + noteId];
