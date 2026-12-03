import { PAGE_BY_ID, PAGES } from '../data/pages';
import { BUILT_LOCALES, DEFAULT_LOCALE, PUBLISHED_LOCALES, getLocale, type LocaleDef } from './locales';

/** Path segment for a page in a locale (no slashes). */
function pagePath(pageId: string, locale: string) {
  const page = PAGE_BY_ID[pageId];
  if (!page) throw new Error(`Unknown page id: ${pageId}`);
  return page.slugs?.[locale] ?? page.path;
}

/** Site-relative URL with trailing slash, e.g. /en-gb/pricing/ */
export function href(pageId: string, locale: string = DEFAULT_LOCALE, hash?: string) {
  const l = getLocale(locale);
  const parts = [l.prefix, pagePath(pageId, l.code)].filter(Boolean);
  const url = parts.length ? `/${parts.join('/')}/` : '/';
  return hash ? `${url}#${hash}` : url;
}

export function absolute(path: string, site: URL | string) {
  return new URL(path, site).toString();
}

/** Static paths for the catch-all router. */
export function staticPaths() {
  const out: { params: { slug: string | undefined }; props: { pageId: string; locale: string } }[] = [];
  for (const l of BUILT_LOCALES) {
    for (const p of PAGES) {
      const parts = [l.prefix, pagePath(p.id, l.code)].filter(Boolean);
      out.push({ params: { slug: parts.length ? parts.join('/') : undefined }, props: { pageId: p.id, locale: l.code } });
    }
  }
  return out;
}

/** hreflang alternates: published locales only, plus x-default → default locale. */
export function alternates(pageId: string, site: URL | string) {
  const list = PUBLISHED_LOCALES.map((l: LocaleDef) => ({ hreflang: l.code, href: absolute(href(pageId, l.code), site) }));
  list.push({ hreflang: 'x-default', href: absolute(href(pageId, DEFAULT_LOCALE), site) });
  return list;
}

/** Equivalent page in every built locale (for the language selector). */
export function equivalents(pageId: string) {
  return BUILT_LOCALES.map((l) => ({ locale: l, href: href(pageId, l.code) }));
}

/** Breadcrumb trail of page ids from home to the page. */
export function trail(pageId: string): string[] {
  const ids: string[] = [];
  let cur: string | undefined = pageId;
  while (cur) {
    ids.unshift(cur);
    cur = PAGE_BY_ID[cur]?.parent;
  }
  return ids;
}
