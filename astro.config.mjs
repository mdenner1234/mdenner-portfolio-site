import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { FontaineTransform } from 'fontaine';

// `site` is the canonical production domain. It drives canonical URLs,
// Open Graph URLs, and the generated sitemap. Change it if you deploy elsewhere.
export default defineConfig({
  site: 'https://www.morgandenner.com',
  integrations: [sitemap()],
  // Inline all CSS into the HTML so there are no render-blocking stylesheet
  // requests (the per-page CSS is small). This removes the CSS from the LCP
  // critical path.
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [
      // Generate a metric-matched fallback @font-face for each webfont (read
      // from the actual woff2 files) and insert it into the font stack. The
      // fallback occupies the same space as the real font, so when the webfont
      // swaps in nothing reflows -> no font-driven layout shift (CLS).
      FontaineTransform.vite({
        fallbacks: ['system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        resolvePath: (id) => new URL('./public' + id, import.meta.url),
      }),
    ],
  },
});
