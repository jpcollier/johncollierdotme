import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: 'https://johncollier.me',
  integrations: [mdx(), react()],
  // output: 'static' is the default — no adapter needed for Netlify static hosting
});
