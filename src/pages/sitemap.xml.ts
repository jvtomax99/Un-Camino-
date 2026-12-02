// The sitemap for search engines. It lists only pages SOLCA has approved
// (revisado_por_solca: true); drafts carry noindex, so they stay out. While
// every page is a draft it is empty on purpose, and fills itself as pages
// are approved.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { ruta } from '../lib/rutas';

export const GET: APIRoute = async ({ site }) => {
  const paginas = (await getCollection('paginas'))
    .filter((p) => p.data.revisado_por_solca)
    .map((p) => (p.id === 'inicio' ? '/' : `/${p.id}`));
  const charlas = (await getCollection('charlas'))
    .filter((c) => c.data.revisado_por_solca)
    .map((c) => `/charlas/${c.data.numero}`);
  const urls = [...paginas, ...charlas].map((r) => `  <url><loc>${new URL(ruta(r), site).href}</loc></url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
