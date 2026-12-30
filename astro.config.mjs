// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://fullspectra.org',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  redirects: {
    '/submit': '/suggest/', // people type it, looking for the suggest form
    // Renamed listings: keep old links working.
    '/tools/audio-modeling-camelot-pro': '/tools/audio-modeling-camelot/',
    '/tools/landr-mastering-plugin-pro': '/tools/landr-mastering-plugin/',
  },
});
