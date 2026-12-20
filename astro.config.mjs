// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync } from 'node:fs';

// Halaman /blog/ baru masuk sitemap setelah ada artikel.
const hasPosts = readdirSync('./src/content/blog').some((f) => f.endsWith('.md'));

export default defineConfig({
  site: 'https://webbisnismu.id',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  prefetch: false,
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && (hasPosts || !page.endsWith('/blog/')),
    }),
  ],
});
