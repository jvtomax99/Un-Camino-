// Astro settings. The site is published by GitHub Pages at
// https://jvtomax99.github.io/Un-Camino-/ (a subfolder, so BASE_PATH is
// "/Un-Camino-/"). With a custom domain later: SITE_URL=https://the-domain
// and BASE_PATH=/ in the Pages workflow, nothing else changes.
// On Vercel (kept working only while the site moves) it builds at the root.
import { defineConfig } from 'astro/config';

const conHttps = (u) => (/^https?:\/\//.test(u) ? u : `https://${u}`).replace(/\/+$/, '');
const enVercel = !!process.env.VERCEL;
const elegida = process.env.SITE_URL?.trim()
  || (enVercel ? process.env.VERCEL_PROJECT_PRODUCTION_URL : 'https://jvtomax99.github.io');
if (!elegida) {
  // Without it every share link and WhatsApp preview would point nowhere.
  throw new Error('Falta la dirección del sitio (SITE_URL).');
}
const base = process.env.BASE_PATH?.trim() || (enVercel ? '/' : '/Un-Camino-/');

export default defineConfig({
  site: conHttps(elegida),
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
