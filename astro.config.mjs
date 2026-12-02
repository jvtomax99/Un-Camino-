// Astro settings. The site is published by GitHub Pages at
// https://jvtomax99.github.io/Un-Camino-/ (a subfolder, so BASE_PATH is
// "/Un-Camino-/"). With a custom domain later: SITE_URL=https://the-domain
// and BASE_PATH=/ in the Pages workflow, nothing else changes.
import { defineConfig } from 'astro/config';

const conHttps = (u) => (/^https?:\/\//.test(u) ? u : `https://${u}`).replace(/\/+$/, '');
const elegida = process.env.SITE_URL?.trim() || 'https://jvtomax99.github.io';
const base = process.env.BASE_PATH?.trim() || '/Un-Camino-/';

export default defineConfig({
  site: conHttps(elegida),
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
