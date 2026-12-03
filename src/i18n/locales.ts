/**
 * Locale configuration (BCP 47). Add a locale by appending an entry here,
 * adding a UI dictionary in ./ui/ and, when translated, a content pack in
 * src/content/<code>/. Nothing else needs to change.
 *
 * TRANSLATION STATUS
 *  - 'approved'      reviewed and signed off → built, indexed, in sitemap/hreflang, shown in selector
 *  - 'in-review'     content exists, awaiting sign-off → preview builds only (noindex)
 *  - 'in-translation'/'not-started' → preview builds only, falls back to en-US source with a banner
 *
 * Only 'approved' locales are published. Preview builds: QC_PREVIEW_LOCALES=1 npm run build
 */

export type LocaleStatus = 'approved' | 'in-review' | 'in-translation' | 'not-started';

export interface LocaleDef {
  code: string; // BCP 47
  prefix: string; // URL segment ('' = root)
  language: string; // endonym
  languageEn: string;
  region: string; // endonym
  regionEn: string;
  dir: 'ltr' | 'rtl';
  status: LocaleStatus;
  /** Locale whose approved content is used until this locale has its own pack. */
  contentSource: string;
  /** Published pricing currency. USD everywhere until regional pricing is approved. */
  currency: 'USD';
  /** Font stack key (see tokens.css [lang] rules). */
  script: 'latin' | 'arabic';
  reviewedBy?: string;
  reviewedAt?: string;
  notes?: string;
}

export const DEFAULT_LOCALE = 'en-US';

export const LOCALES: LocaleDef[] = [
  { code: 'en-US', prefix: '', language: 'English', languageEn: 'English', region: 'United States', regionEn: 'United States', dir: 'ltr', status: 'approved', contentSource: 'en-US', currency: 'USD', script: 'latin', notes: 'Source content from the existing website (fact-checked against CONTENT-INVENTORY.md).' },
  { code: 'en-GB', prefix: 'en-gb', language: 'English', languageEn: 'English', region: 'United Kingdom', regionEn: 'United Kingdom', dir: 'ltr', status: 'in-review', contentSource: 'en-US', currency: 'USD', script: 'latin', notes: 'Needs UK spelling/editorial review and legal sign-off on privacy wording.' },
  { code: 'en-AE', prefix: 'en-ae', language: 'English', languageEn: 'English', region: 'United Arab Emirates', regionEn: 'United Arab Emirates', dir: 'ltr', status: 'in-review', contentSource: 'en-US', currency: 'USD', script: 'latin', notes: 'Regional review pending. No local office or phone number may be added.' },
  { code: 'en-AU', prefix: 'en-au', language: 'English', languageEn: 'English', region: 'Australia', regionEn: 'Australia', dir: 'ltr', status: 'in-review', contentSource: 'en-US', currency: 'USD', script: 'latin', notes: 'ANZ editorial review pending.' },
  { code: 'fr-FR', prefix: 'fr-fr', language: 'Français', languageEn: 'French', region: 'France', regionEn: 'France', dir: 'ltr', status: 'in-translation', contentSource: 'en-US', currency: 'USD', script: 'latin', notes: 'Professional translation + legal review required. Do not machine-translate legal or pricing terms.' },
  { code: 'de-DE', prefix: 'de-de', language: 'Deutsch', languageEn: 'German', region: 'Deutschland', regionEn: 'Germany', dir: 'ltr', status: 'in-translation', contentSource: 'en-US', currency: 'USD', script: 'latin', notes: 'Professional translation + legal review required.' },
  { code: 'ar-AE', prefix: 'ar-ae', language: 'العربية', languageEn: 'Arabic', region: 'الإمارات العربية المتحدة', regionEn: 'United Arab Emirates', dir: 'rtl', status: 'in-translation', contentSource: 'en-US', currency: 'USD', script: 'arabic', notes: 'Professional translation + legal review required. RTL layout is implemented and testable in preview.' },
];

export const PREVIEW = ['1', 'true', 'yes'].includes(String(process.env.QC_PREVIEW_LOCALES ?? '').toLowerCase());

export const isPublished = (l: LocaleDef) => l.status === 'approved';

/** Locales that get pages in this build. */
export const BUILT_LOCALES = LOCALES.filter((l) => isPublished(l) || PREVIEW);
/** Locales that are indexable, listed in hreflang, sitemap and the selector. */
export const PUBLISHED_LOCALES = LOCALES.filter(isPublished);

export const LOCALE_BY_CODE = Object.fromEntries(LOCALES.map((l) => [l.code, l])) as Record<string, LocaleDef>;

export function getLocale(code: string): LocaleDef {
  return LOCALE_BY_CODE[code] ?? LOCALE_BY_CODE[DEFAULT_LOCALE];
}
