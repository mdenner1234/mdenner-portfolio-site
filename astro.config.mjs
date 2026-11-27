import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` is the canonical production domain. It drives canonical URLs,
// Open Graph URLs, and the generated sitemap. Change it if you deploy elsewhere.
export default defineConfig({
  site: 'https://morgandenner.com',
  integrations: [sitemap()],
  // Inline all CSS into the HTML so there are no render-blocking stylesheet
  // requests (the per-page CSS is small). This removes the CSS from the LCP
  // critical path.
  build: { inlineStylesheets: 'always' },
});
