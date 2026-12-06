// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://fullspectra.org',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
