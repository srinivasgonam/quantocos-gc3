import * as enUS from './en-US/index';
import * as frFR from './fr-FR/index';
import * as deDE from './de-DE/index';
import * as arAE from './ar-AE/index';
import { getLocale } from '../i18n/locales';

/**
 * Content packs by locale. A pack may be partial: each section a locale has not
 * translated yet falls back to its configured `contentSource` (en-US). That
 * fallback can only appear in preview builds, because unapproved locales are
 * never built for production.
 */
export type ContentPack = typeof enUS;

const PACKS: Record<string, Partial<ContentPack>> = {
  'en-US': enUS,
  // DRAFT translations (status 'in-translation'), awaiting professional review.
  'fr-FR': frFR,
  'de-DE': deDE,
  'ar-AE': arAE,
};

export function getContent(locale: string): { pack: ContentPack; isFallback: boolean } {
  const own = PACKS[locale];
  const src = (PACKS[getLocale(locale).contentSource] ?? enUS) as ContentPack;
  if (!own) return { pack: src, isFallback: true };
  const complete = Object.keys(src).every((k) => k in own);
  return { pack: { ...src, ...own } as ContentPack, isFallback: !complete };
}
