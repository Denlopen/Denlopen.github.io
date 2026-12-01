// @ts-check
import { defineConfig } from 'astro/config';

// User site served from the root of https://denlopen.github.io
export default defineConfig({
  site: 'https://denlopen.github.io',
  trailingSlash: 'ignore',
});
