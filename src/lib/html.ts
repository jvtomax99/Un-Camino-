// The Markdown text as HTML, with "[PENDIENTE: ...]" paragraphs marked so
// they show as a visible placeholder box, never as finished text.
// Links in the content files are written from the root ("/programa"); they
// go through ruta() so they work in the GitHub Pages subfolder too.
import { ruta } from './rutas';

export function htmlDe(entrada: { rendered?: { html: string } }): string | null {
  const html = entrada.rendered?.html;
  if (html === undefined) return null;
  return html
    .replace(/<p>(\s*\[PENDIENTE)/g, '<p class="pendiente">$1')
    .replace(/href="(\/[^"]*)"/g, (_, enlace) => `href="${ruta(enlace)}"`);
}
