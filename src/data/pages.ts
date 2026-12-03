/**
 * Page registry: every page id, its path (locale-independent), parent and template.
 * Paths are shared across locales; a locale adds only its prefix (/en-gb/, /ar-ae/ …).
 * Locale-specific slugs can be added later via `slugs` without changing callers.
 */

export type Template =
  | 'home' | 'hub' | 'landing' | 'gc3' | 'how' | 'pricing' | 'pilot' | 'calculator' | 'custom-pod'
  | 'why' | 'about' | 'structure' | 'trust' | 'security' | 'resources' | 'insights' | 'faq'
  | 'contact' | 'book' | 'legal';

export interface PageDef {
  id: string;
  path: string; // '' for home; no leading/trailing slash
  parent?: string;
  template: Template;
  /** Optional per-locale slug override, e.g. { 'fr-FR': 'tarifs' } (not used yet). */
  slugs?: Record<string, string>;
}

export const PAGES: PageDef[] = [
  { id: 'home', path: '', template: 'home' },

  { id: 'capabilities', path: 'capabilities', parent: 'home', template: 'hub' },
  { id: 'cap-creative', path: 'capabilities/creative', parent: 'capabilities', template: 'landing' },
  { id: 'cap-digital', path: 'capabilities/digital', parent: 'capabilities', template: 'landing' },
  { id: 'cap-strategy', path: 'capabilities/strategy', parent: 'capabilities', template: 'landing' },
  { id: 'cap-interactive', path: 'capabilities/interactive', parent: 'capabilities', template: 'landing' },
  { id: 'cap-automation', path: 'capabilities/automation', parent: 'capabilities', template: 'landing' },
  { id: 'cap-remau', path: 'capabilities/remau', parent: 'capabilities', template: 'landing' },

  { id: 'solutions', path: 'solutions', parent: 'home', template: 'hub' },
  { id: 'sol-internal', path: 'solutions/internal-communications', parent: 'solutions', template: 'landing' },
  { id: 'sol-external', path: 'solutions/external-communications', parent: 'solutions', template: 'landing' },
  { id: 'sol-growth', path: 'solutions/growth-and-marketing', parent: 'solutions', template: 'landing' },
  { id: 'sol-operations', path: 'solutions/business-operations', parent: 'solutions', template: 'landing' },

  { id: 'industries', path: 'industries', parent: 'home', template: 'hub' },
  { id: 'ind-real-estate', path: 'industries/real-estate', parent: 'industries', template: 'landing' },
  { id: 'ind-professional', path: 'industries/professional-services', parent: 'industries', template: 'landing' },
  { id: 'ind-retail', path: 'industries/retail-ecommerce', parent: 'industries', template: 'landing' },
  { id: 'ind-technology', path: 'industries/technology-startups', parent: 'industries', template: 'landing' },

  { id: 'gc3', path: 'gc3', parent: 'home', template: 'gc3' },
  { id: 'how', path: 'how-it-works', parent: 'home', template: 'how' },
  { id: 'pricing', path: 'pricing', parent: 'home', template: 'pricing' },
  { id: 'pilot', path: 'pricing/pilot-sprint', parent: 'pricing', template: 'pilot' },
  { id: 'calculator', path: 'pricing/credit-calculator', parent: 'pricing', template: 'calculator' },
  { id: 'custom-pod', path: 'pricing/custom-pod', parent: 'pricing', template: 'custom-pod' },
  { id: 'why', path: 'why-quantocos', parent: 'home', template: 'why' },

  { id: 'about', path: 'company', parent: 'home', template: 'about' },
  { id: 'structure', path: 'company/structure', parent: 'about', template: 'structure' },
  { id: 'trust', path: 'trust', parent: 'home', template: 'trust' },
  { id: 'security', path: 'trust/security', parent: 'trust', template: 'security' },

  { id: 'resources', path: 'resources', parent: 'home', template: 'resources' },
  { id: 'insights', path: 'insights', parent: 'home', template: 'insights' },
  { id: 'faq', path: 'faq', parent: 'home', template: 'faq' },

  { id: 'contact', path: 'contact', parent: 'home', template: 'contact' },
  { id: 'book', path: 'book-a-discovery-call', parent: 'home', template: 'book' },

  { id: 'privacy', path: 'legal/privacy', parent: 'home', template: 'legal' },
  { id: 'terms', path: 'legal/terms', parent: 'home', template: 'legal' },
];

export const PAGE_BY_ID = Object.fromEntries(PAGES.map((p) => [p.id, p])) as Record<string, PageDef>;
