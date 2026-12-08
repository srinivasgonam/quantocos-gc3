// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// Production origin. Matches the Sitemap line in the source robots.txt.
// Change here only; every canonical, hreflang and sitemap URL derives from it.
const SITE = process.env.QC_SITE_URL || 'https://quantocos.com';

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
