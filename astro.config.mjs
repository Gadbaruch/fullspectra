// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://fullspectra.pages.dev', // replace when the domain is bought
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
