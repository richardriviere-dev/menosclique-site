import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import trailingSlashLinks from './integrations/trailing-slash-links.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.menosclique.com.br',
  integrations: [sitemap(), trailingSlashLinks()],
  build: { inlineStylesheets: 'always' },
});
