import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Organization-level GitHub Pages site: served from the root, so no `base` is needed.
// For a custom domain, change `site` and add public/CNAME (see README).
export default defineConfig({
  site: 'https://ntu-aicore-symposium.github.io',
  trailingSlash: 'always',
  integrations: [
    sitemap({ i18n: { defaultLocale: 'zh', locales: { zh: 'zh-TW', en: 'en' } } }),
  ],
  vite: { plugins: [tailwindcss()] },
});
