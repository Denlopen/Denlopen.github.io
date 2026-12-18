// @ts-check
import { defineConfig } from 'astro/config';

// Served from the root of https://danishfarhan.dev (GitHub Pages custom domain)
export default defineConfig({
  site: 'https://danishfarhan.dev',
  trailingSlash: 'ignore',
});
