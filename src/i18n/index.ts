import en, { type UIKey, type UIStrings } from './ui/en-US';
import enGB from './ui/en-GB';
import enAE from './ui/en-AE';
import enAU from './ui/en-AU';
import frFR from './ui/fr-FR';
import deDE from './ui/de-DE';
import arAE from './ui/ar-AE';
import { getLocale } from './locales';

const DICTS: Record<string, Partial<UIStrings>> = {
  'en-US': en, 'en-GB': enGB, 'en-AE': enAE, 'en-AU': enAU, 'fr-FR': frFR, 'de-DE': deDE, 'ar-AE': arAE,
};

export type { UIKey };

/** Translator bound to a locale. Falls back to en-US for missing keys. */
export function useT(locale: string) {
  const dict = DICTS[locale] ?? {};
  return (key: UIKey, vars?: Record<string, string | number>) => {
    let s = dict[key] ?? en[key] ?? key;
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
    return s;
  };
}

/** Coverage report used by scripts/i18n-report.mjs and the docs. */
export function coverage() {
  const keys = Object.keys(en) as UIKey[];
  return Object.entries(DICTS).map(([code, d]) => ({
    code,
    status: getLocale(code).status,
    translated: keys.filter((k) => d[k] !== undefined).length,
    total: keys.length,
  }));
}

/** Locale-aware number/currency/date formatting. Currency is always USD. */
export function formatUSD(amount: number, locale: string) {
  const cents = Math.round(amount * 100) % 100 !== 0;
  return new Intl.NumberFormat(locale, {
    style: 'currency', currency: getLocale(locale).currency,
    minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0,
  }).format(amount);
}

export function formatNumber(n: number, locale: string) {
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(n);
}

export function formatDate(iso: string, locale: string) {
  return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));
}
