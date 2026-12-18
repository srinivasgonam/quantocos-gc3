// Optional sub-path hosting (e.g. a GitHub Pages project site at /<repo>/).
// Every URL in the source is root-relative ("/images/…", "/capabilities/…"), so when
// QC_BASE is set this rewrites the built files in dist/ to live under that base.
// QC_BASE unset → nothing changes (the default build is untouched).
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = (process.env.QC_BASE || '').replace(/\/+$/, '');
if (!BASE) process.exit(0);
if (!/^\/[A-Za-z0-9._-]+(\/[A-Za-z0-9._-]+)*$/.test(BASE)) throw new Error(`QC_BASE must look like /name, got "${BASE}"`);
const ORIGIN = (process.env.QC_SITE_URL || '').replace(/\/+$/, '');
const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const EXT = new Set(['.html', '.css', '.js', '.xml', '.txt', '.webmanifest', '.json']);

const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : EXT.has(extname(p)) && files.push(p); } })(DIST);

// A root path ("/x") that is not protocol-relative and not already under the base,
// so running any rule twice never prefixes twice.
const ROOT = String.raw`\/(?!\/|` + BASE.slice(1).replace(/[.]/g, '\.') + String.raw`\/)`;
const re = (src) => new RegExp(src.replace(/ROOT/g, ROOT), 'g');
const add = (_, a) => a + BASE + '/';
const fixList = (v) => v.replace(re(String.raw`(^|,\s*)ROOT`), add);

let changed = 0;
for (const f of files) {
  const before = readFileSync(f, 'utf8');
  let s = before;
  // srcset lists (attribute and JSON) first, then single values.
  s = s.replace(/(\ssrcset=")([^"]*)"/g, (_, a, v) => `${a}${fixList(v)}"`);
  s = s.replace(/("srcset":\s*")([^"]*)"/g, (_, a, v) => `${a}${fixList(v)}"`);
  // HTML attributes: href/src/action/poster and data-* holding a root path.
  s = s.replace(re(String.raw`(\s(?:href|src|action|poster|data-[\w-]+)=")ROOT`), add);
  // JSON values that are root paths ("href":"/x", "src":"/x", "start_url":"/").
  s = s.replace(re(String.raw`(":\s*")ROOT`), add);
  // CSS url(/…).
  s = s.replace(re(String.raw`(url\(['"]?)ROOT`), add);
  // Bundled JS asset URLs, e.g. the globe worker: new URL(`/_astro/worker-….js`, import.meta.url) (2026-12-18).
  if (f.endsWith('.js')) s = s.replace(re(String.raw`(new URL\([\x60'"])ROOT`), add);
  // Absolute URLs on this origin (canonicals, hreflang, sitemap, robots, og).
  if (ORIGIN) s = s.split(ORIGIN + '/').join(ORIGIN + BASE + '/').split(ORIGIN + BASE + BASE + '/').join(ORIGIN + BASE + '/');
  if (s !== before) { writeFileSync(f, s); changed++; }
}
console.log(`base-path: rewrote ${changed} files under ${BASE}`);
