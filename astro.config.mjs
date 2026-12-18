// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// Production origin. Matches the Sitemap line in the source robots.txt.
// Change here only; every canonical, hreflang and sitemap URL derives from it.
const SITE = process.env.QC_SITE_URL || 'https://quantocos.com';

/**
 * PageSpeed pass 2026-12-18 (revert: sh _backups/REVERT-PAGESPEED.sh).
 * The home globe needs three r0.143 (its shaders use r143 chunk names / WebGL1Renderer), installed
 * as the npm alias `three143`, while the rest of the site keeps three@0.187. three's example modules
 * import the bare id 'three'; when the importer lives inside three143, point that at three143 too.
 */
function three143() {
  return {
    name: 'qc-three143',
    enforce: /** @type {const} */ ('pre'),
    resolveId(source, importer) {
      if (source === 'three' && importer && /[\\/]node_modules[\\/]three143[\\/]/.test(importer)) {
        return this.resolve('three143', importer, { skipSelf: true });
      }
      return null;
    },
  };
}

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
  integrations: [react()],
  vite: {
    plugins: [tailwindcss(), three143()],
    // The globe renders in a module Web Worker (src/scripts/globe/worker.js); it needs the same resolver.
    worker: { format: 'es', plugins: () => [three143()] },
  },
});
