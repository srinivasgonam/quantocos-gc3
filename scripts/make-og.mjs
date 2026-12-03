// Generates public/og/quantocos-og.png (1200×630) from inline SVG geometry. Run: node scripts/make-og.mjs
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
const W = 1200, H = 630, cx = 990, cy = 315;
const ring = (r, o) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#f3efe6" stroke-opacity="${o}"/>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<defs><linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".2" stop-color="#ffb86b"/><stop offset=".38" stop-color="#f2e06d"/><stop offset=".55" stop-color="#6fe3a0"/><stop offset=".7" stop-color="#66d4f5"/><stop offset=".85" stop-color="#7d8bff"/><stop offset="1" stop-color="#c27dff"/></linearGradient>
<radialGradient id="g"><stop offset="0" stop-color="#c9a35b" stop-opacity=".45"/><stop offset="1" stop-color="#c9a35b" stop-opacity="0"/></radialGradient></defs>
<rect width="100%" height="100%" fill="#05060a"/>
${ring(288, 0.08)}${ring(178, 0.1)}${ring(110, 0.1)}
<circle cx="${cx}" cy="${cy}" r="178" fill="none" stroke="url(#s)" stroke-width="2"/>
<circle cx="${cx}" cy="${cy}" r="120" fill="url(#g)"/><circle cx="${cx}" cy="${cy}" r="12" fill="#c9a35b"/>
${[0, 60, 120, 180, 240, 300].map((d) => { const a = (d - 90) * Math.PI / 180; return `<circle cx="${cx + 178 * Math.cos(a)}" cy="${cy + 178 * Math.sin(a)}" r="6" fill="#f3efe6"/>`; }).join('')}
<text x="80" y="200" font-family="Segoe UI, Arial, sans-serif" font-size="28" letter-spacing="6" fill="#c9a35b">QUANTOCOS · GC³</text>
<text x="80" y="290" font-family="Segoe UI, Arial, sans-serif" font-size="62" font-weight="600" fill="#f3efe6">One pod. One credit rate.</text>
<text x="80" y="365" font-family="Segoe UI, Arial, sans-serif" font-size="62" font-weight="600" fill="#e4c788">Five approval gates.</text>
<text x="80" y="450" font-family="Segoe UI, Arial, sans-serif" font-size="26" fill="#f3efe6" fill-opacity=".7">Six capability tracks · from $3,000 a month · $25 per credit</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile(fileURLToPath(new URL('../public/og/quantocos-og.png', import.meta.url)));
console.log('wrote public/og/quantocos-og.png');
