/**
 * Local QA: crawls the built site in dist/ and checks the invariants the brief
 * requires. No network, no deployment. Exit code 1 on any hard failure.
 *
 *   - every internal href resolves to a built file (pretty URLs and assets)
 *   - same-page and cross-page #anchors resolve to an id in the target
 *   - each page has one h1, a title, a meta description, a canonical, lang, viewport
 *   - every <img> has a non-empty alt (no external images are used)
 *   - sitemap.xml and robots.txt exist and contain no localhost origins
 */
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const DIST = join(ROOT, 'dist');

if (!existsSync(DIST)) {
  console.error('qa: dist/ not found — run `npm run build` first.');
  process.exit(1);
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const s = statSync(p);
    if (s.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const files = walk(DIST);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const fileSet = new Set(files.map((f) => relative(DIST, f).replaceAll('\\', '/')));

const errors = [];
const warnings = [];
const pages = new Map(); // relPath -> { ids:Set, anchors:[] }

function rel(p) { return relative(DIST, p).replaceAll('\\', '/'); }
function stripComments(html) { return html.replace(/<!--[\s\S]*?-->/g, ''); }

for (const file of htmlFiles) {
  const relPath = rel(file);
  const html = stripComments(readFileSync(file, 'utf8'));
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  pages.set(relPath, { ids, html });

  if (!/<html[^>]*\slang="[^"]+"/i.test(html)) errors.push(`${relPath}: <html> missing lang`);
  if (!/<meta[^>]*name="viewport"[^>]*>/i.test(html)) errors.push(`${relPath}: missing viewport meta`);

  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim();
  if (!title) errors.push(`${relPath}: missing/empty <title>`);

  const desc = html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/i)?.[1]?.trim();
  if (!desc) errors.push(`${relPath}: missing meta description`);

  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/i)?.[1];
  if (!canonical) errors.push(`${relPath}: missing canonical`);

  const h1s = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1s !== 1) errors.push(`${relPath}: expected exactly one <h1>, found ${h1s}`);

  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = m[0];
    if (!/\salt="([^"]*)"/i.test(tag) || /\salt="\s*"/i.test(tag)) errors.push(`${relPath}: <img> without alt`);
    if (/\ssrc="https?:/i.test(tag)) warnings.push(`${relPath}: external image ${tag.slice(0, 80)}`);
  }

  if (/\bnoindex\b/.test(html) && !/\/legal\//.test(relPath)) {
    // noindex is expected only on 404 and preview-locale pages; flag otherwise.
    if (!relPath.startsWith('404') && !/\/(en-gb|en-ae|en-au|fr-fr|de-de|ar-ae)\//.test(relPath)) {
      warnings.push(`${relPath}: page is noindex`);
    }
  }
}

/** Resolve an internal URL path to a dist file, or null. */
function resolveTarget(pathname) {
  let p = pathname.replace(/^\//, '').replace(/\/+$/, '');
  const candidates = [];
  if (!p) candidates.push('index.html');
  else {
    candidates.push(`${p}/index.html`, p, `${p}.html`);
  }
  for (const c of candidates) if (fileSet.has(c)) return c;
  return null;
}

const externalSkips = /^(mailto:|tel:|https?:|\/\/|#|javascript:)/i;
const linkCount = { internal: 0, anchors: 0, external: 0 };

for (const [relPath, { ids }] of pages) {
  if (relPath.startsWith('404')) continue;
  const html = pages.get(relPath).html;
  for (const m of html.matchAll(/<a\b[^>]*\shref="([^"]*)"[^>]*>/gi)) {
    const raw = m[1].trim();
    if (!raw) { errors.push(`${relPath}: empty href`); continue; }
    if (/^https?:/i.test(raw)) { linkCount.external++; continue; }
    if (externalSkips.test(raw)) { if (raw.startsWith('#')) linkCount.anchors++; continue; }

    const [, pathPart, hash] = raw.match(/^([^#?]*)(?:#([^?]*))?/);
    if (hash) linkCount.anchors++;

    if (pathPart) {
      const target = resolveTarget(pathPart);
      if (!target) { errors.push(`${relPath}: broken link -> ${raw}`); continue; }
      linkCount.internal++;
      if (hash) {
        const page = pages.get(target);
        if (page && !page.ids.has(decodeURIComponent(hash))) errors.push(`${relPath}: missing anchor ${raw} (no #${hash} in ${target})`);
      }
    } else if (hash) {
      if (!ids.has(decodeURIComponent(hash))) errors.push(`${relPath}: missing in-page anchor #${hash}`);
    }
  }
}

// Sitemap & robots
const sitemap = join(DIST, 'sitemap.xml');
if (!existsSync(sitemap)) errors.push('sitemap.xml missing');
else {
  const sm = readFileSync(sitemap, 'utf8');
  if (!sm.includes('<urlset')) warnings.push('sitemap.xml has no <urlset>');
  if (/localhost|127\.0\.0\.1/.test(sm)) errors.push('sitemap.xml references localhost');
}
const robots = join(DIST, 'robots.txt');
if (!existsSync(robots)) errors.push('robots.txt missing');
else if (/localhost|127\.0\.0\.1/.test(readFileSync(robots, 'utf8'))) errors.push('robots.txt references localhost');

// Report
const uniq = (a) => [...new Set(a)];
const e = uniq(errors);
const w = uniq(warnings);
console.log(`qa: ${htmlFiles.length} pages · ${linkCount.internal} internal links · ${linkCount.anchors} anchored links · ${linkCount.external} external`);
if (w.length) { console.log(`\nWarnings (${w.length}):`); for (const x of w.slice(0, 40)) console.log('  · ' + x); }
if (e.length) { console.error(`\nErrors (${e.length}):`); for (const x of e) console.error('  ✗ ' + x); process.exit(1); }
console.log('\nqa: all checks passed.');
