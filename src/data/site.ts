/**
 * Company identity, contact routes and CTA destinations.
 * Every value is published on the source site (CONTENT-INVENTORY.md §0, §26–28).
 * Do not add phone numbers, addresses, offices or booking URLs that the source does not publish.
 */

export const COMPANY = {
  brand: 'Quantocos',
  product: 'GC³',
  productLong: 'Global Cloud Capability Center',
  legalName: 'Quantocos Global Systems LLP',
  registeredId: 'ACY-3556',
  email: 'hello@quantocos.com',
  operatingGeography: ['US', 'UK', 'EU', 'UAE', 'ANZ'],
  marks: ['GC³', 'Prism', 'Apara', 'April', 'Friday', 'CoBridge', 'Sigma', 'Qore', 'HPCF', 'ASTX', 'Caksh', 'QREK', 'QRT', 'D3', 'E2E framework'],
  copyrightYear: 2026,
} as const;

export const SOCIAL = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/quantocos' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/quantocos/' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/quantocos' },
  { id: 'x', label: 'X', href: 'https://x.com/QuantocosL' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@quantocos' },
] as const;

/**
 * CTA destinations reference page ids (resolved per locale by the router),
 * never hard-coded paths. See src/data/pages.ts.
 */
export const CTA = {
  book: { page: 'book', key: 'cta.book' },
  pilot: { page: 'pilot', key: 'cta.pilot' },
  pricing: { page: 'pricing', key: 'cta.pricing' },
  capabilities: { page: 'capabilities', key: 'cta.capabilities' },
  calculator: { page: 'calculator', key: 'cta.calculator' },
  contact: { page: 'contact', key: 'cta.contact' },
  customPod: { page: 'custom-pod', key: 'cta.customPod' },
} as const;

/**
 * Form delivery. The source has NO server endpoint (CONTENT-ISSUES #5).
 * With endpoint = null, forms validate and then prepare an email to COMPANY.email.
 * To connect a CRM/form service, set endpoint to its URL. Contract:
 *   POST application/json  { form, page, submittedAt, ...fields }
 *   2xx = accepted; anything else (or a network error) = shown as an error.
 */
export const FORMS = {
  endpoint: null as string | null,
  mailto: COMPANY.email,
};
