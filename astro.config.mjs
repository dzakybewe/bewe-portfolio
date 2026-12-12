// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  redirects: {
    '/writing': '/',
    '/writing/boring-technology': '/',
    '/writing/multi-tenant': '/',
    '/writing/shipping-solo': '/',
  },
  vite: {
    plugins: [tailwindcss()],
  },
  // TODO: Add your site URL here once your domain is set up
  // site: 'https://yourdomain.com',
});
