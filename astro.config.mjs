import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://hcnets.github.io',
  base: '/oneprofile',
  integrations: [tailwind()],
});
