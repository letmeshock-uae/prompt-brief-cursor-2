// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://fl-bureau.vercel.app',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [react(), sitemap()],
  adapter: vercel({ webAnalytics: { enabled: false } }),
});
