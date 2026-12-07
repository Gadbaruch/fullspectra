// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://fullspectra.org',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // Renamed listings keep their old address working.
  redirects: {
    '/tools/audio-modeling-camelot-pro': '/tools/audio-modeling-camelot',
  },
});
