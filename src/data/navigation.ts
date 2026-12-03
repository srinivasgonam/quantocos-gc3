import type { UIKey } from '../i18n';
import type { TrackId } from './commercial';

/**
 * Navigation is defined once and rendered by Header (desktop mega menu),
 * MobileNav (drawer) and Footer. Labels are UI keys; links are page ids.
 */

export interface NavLink { page: string; label?: UIKey; hash?: string; track?: TrackId; note?: UIKey }
export interface NavGroup { heading: UIKey; links: NavLink[] }
export interface NavItem {
  id: string;
  label: UIKey;
  page: string; // overview page
  blurb: UIKey;
  art: 'capabilities' | 'solutions' | 'industries' | 'model' | 'pricing' | 'resources' | 'company';
  groups: NavGroup[];
  featured?: { page: string; label: UIKey; hash?: string };
}

export const MAIN_NAV: NavItem[] = [
  {
    id: 'capabilities', label: 'nav.capabilities', page: 'capabilities', blurb: 'mega.capabilities.blurb', art: 'capabilities',
    groups: [
      { heading: 'mega.capabilities.published', links: [
        { page: 'cap-creative', track: 'creative' }, { page: 'cap-digital', track: 'digital' }, { page: 'cap-strategy', track: 'strategy' },
      ] },
      { heading: 'mega.capabilities.scoped', links: [
        { page: 'cap-interactive', track: 'interactive' }, { page: 'cap-automation', track: 'automation' }, { page: 'cap-remau', track: 'remau' },
      ] },
    ],
    featured: { page: 'capabilities', label: 'page.capabilities' },
  },
  {
    id: 'solutions', label: 'nav.solutions', page: 'solutions', blurb: 'mega.solutions.blurb', art: 'solutions',
    groups: [
      { heading: 'mega.solutions.byOutcome', links: [
        { page: 'sol-internal' }, { page: 'sol-external' }, { page: 'sol-growth' }, { page: 'sol-operations' },
      ] },
    ],
    featured: { page: 'custom-pod', label: 'page.custom-pod' },
  },
  {
    id: 'industries', label: 'nav.industries', page: 'industries', blurb: 'mega.industries.blurb', art: 'industries',
    groups: [
      { heading: 'mega.industries.bySector', links: [
        { page: 'ind-real-estate' }, { page: 'ind-professional' }, { page: 'ind-retail' }, { page: 'ind-technology' },
      ] },
    ],
    featured: { page: 'industries', label: 'page.industries' },
  },
  {
    id: 'model', label: 'nav.model', page: 'gc3', blurb: 'mega.model.blurb', art: 'model',
    groups: [
      { heading: 'mega.model.theModel', links: [{ page: 'gc3' }, { page: 'how' }, { page: 'capabilities', label: 'page.capabilities' }] },
      { heading: 'mega.model.compare', links: [{ page: 'why' }, { page: 'trust' }] },
    ],
    featured: { page: 'how', label: 'page.how' },
  },
  {
    id: 'pricing', label: 'nav.pricing', page: 'pricing', blurb: 'mega.pricing.blurb', art: 'pricing',
    groups: [
      { heading: 'mega.pricing.plans', links: [{ page: 'pricing' }, { page: 'pilot' }, { page: 'calculator' }, { page: 'custom-pod' }] },
    ],
    featured: { page: 'pilot', label: 'page.pilot' },
  },
  {
    id: 'resources', label: 'nav.resources', page: 'resources', blurb: 'mega.resources.blurb', art: 'resources',
    groups: [
      { heading: 'mega.resources.read', links: [{ page: 'resources' }, { page: 'insights' }, { page: 'faq' }, { page: 'calculator' }] },
    ],
    featured: { page: 'faq', label: 'page.faq' },
  },
  {
    id: 'company', label: 'nav.company', page: 'about', blurb: 'mega.company.blurb', art: 'company',
    groups: [
      { heading: 'mega.company.about', links: [{ page: 'about' }, { page: 'structure' }, { page: 'contact' }] },
      { heading: 'mega.company.trust', links: [{ page: 'trust' }, { page: 'security' }] },
    ],
    featured: { page: 'contact', label: 'page.contact' },
  },
];

export const FOOTER_NAV: { heading: UIKey; links: NavLink[] }[] = [
  { heading: 'footer.capabilities', links: [
    { page: 'cap-creative' }, { page: 'cap-digital' }, { page: 'cap-strategy' }, { page: 'cap-interactive' }, { page: 'cap-automation' }, { page: 'cap-remau' },
  ] },
  { heading: 'footer.solutions', links: [
    { page: 'sol-internal' }, { page: 'sol-external' }, { page: 'sol-growth' }, { page: 'sol-operations' }, { page: 'industries' },
  ] },
  { heading: 'footer.start', links: [
    { page: 'pricing' }, { page: 'pilot' }, { page: 'calculator' }, { page: 'how' }, { page: 'gc3' }, { page: 'faq' },
  ] },
  { heading: 'footer.company', links: [
    { page: 'about' }, { page: 'structure' }, { page: 'trust' }, { page: 'security' }, { page: 'why' }, { page: 'resources' }, { page: 'insights' }, { page: 'contact' },
  ] },
];

export const LEGAL_NAV: NavLink[] = [
  { page: 'terms' },
  { page: 'privacy' },
  { page: 'privacy', hash: 'cookies', label: 'footer.cookies' },
  { page: 'privacy', hash: 'accessibility', label: 'footer.accessibility' },
  { page: 'privacy', hash: 'modern-slavery', label: 'footer.slavery' },
];
