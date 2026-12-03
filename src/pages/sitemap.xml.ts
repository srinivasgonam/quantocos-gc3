/** Localised sitemap: published locales only, each URL with xhtml:link alternates + x-default. */
import type { APIRoute } from 'astro';
import { PAGES } from '../data/pages';
import { PUBLISHED_LOCALES } from '../i18n/locales';
import { href, absolute, alternates } from '../i18n/routes';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://quantocos.com');
  const urls: string[] = [];
  for (const l of PUBLISHED_LOCALES) {
    for (const p of PAGES) {
      const loc = absolute(href(p.id, l.code), base);
      const alts = alternates(p.id, base).map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`).join('\n');
      urls.push(`  <url>\n    <loc>${loc}</loc>\n${alts}\n  </url>`);
    }
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
