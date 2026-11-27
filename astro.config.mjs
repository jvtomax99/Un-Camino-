// Astro settings. The site's own address comes from Vercel at build time
// (VERCEL_PROJECT_PRODUCTION_URL, or the custom domain once there is one),
// so share links and WhatsApp previews point at the live site.
import { defineConfig } from 'astro/config';

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.PUBLIC_SITE_URL
  || (vercelUrl ? `https://${vercelUrl}` : 'http://localhost:4321');

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
