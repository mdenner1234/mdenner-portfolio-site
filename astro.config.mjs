import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` is the canonical production domain. It drives canonical URLs,
// Open Graph URLs, and the generated sitemap. Change it if you deploy elsewhere.
export default defineConfig({
  site: 'https://morgandenner.com',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
