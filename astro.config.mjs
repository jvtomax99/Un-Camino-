// Astro settings. The site's own address comes from Vercel at build time
// (VERCEL_PROJECT_PRODUCTION_URL, or the custom domain once there is one),
// so share links and WhatsApp previews point at the live site.
import { defineConfig } from 'astro/config';

const conHttps = (u) => (/^https?:\/\//.test(u) ? u : `https://${u}`).replace(/\/+$/, '');
const elegida = process.env.PUBLIC_SITE_URL?.trim() || process.env.VERCEL_PROJECT_PRODUCTION_URL;
if (process.env.VERCEL && !elegida) {
  // Without it every share link and WhatsApp preview would point at localhost.
  throw new Error('Falta la dirección del sitio: active System Environment Variables en Vercel o defina PUBLIC_SITE_URL.');
}
const site = elegida ? conHttps(elegida) : 'http://localhost:4321';

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
