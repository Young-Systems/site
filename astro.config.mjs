import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import externalLinks from './src/plugins/external-links.mjs';

const isPreview = process.env.SITE_PREVIEW === 'true';
const site = process.env.SITE_URL || (isPreview ? 'https://test-website.cloud.young-systems.com' : 'https://young-systems.com');

export default defineConfig({
  site,
  markdown: { rehypePlugins: [[externalLinks, { origin: 'https://young-systems.com' }]] },
  integrations: isPreview ? [] : [sitemap({ filter: (page) => !new URL(page).pathname.startsWith('/employers/') })],
  output: 'static',
});
