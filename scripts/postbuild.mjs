// Emits dist/_redirects (Netlify/Cloudflare format) from src/data/redirects.ts. Local only; nothing is deployed.
import { writeFileSync } from 'node:fs';
import { REDIRECTS } from '../src/data/redirects.ts';
writeFileSync(new URL('../dist/_redirects', import.meta.url), REDIRECTS.map(([a, b]) => `${a.padEnd(44)} ${b}  301`).join('\n') + '\n');
console.log(`postbuild: wrote dist/_redirects (${REDIRECTS.length} rules)`);
