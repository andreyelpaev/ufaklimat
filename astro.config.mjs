import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  output: 'static',
  site: 'https://ufaklimat.ru',
  integrations: [tailwind(), mdx()],
  redirects: {
    '/shtroblenie-i-obsluzhivanie': '/promyshlennye-sistemy',
    '/kupit-kondicioner': '/',
  },
});
