// The Markdown text as HTML, with "[PENDIENTE: ...]" paragraphs marked so
// they show as a visible placeholder box, never as finished text.
export function htmlDe(entrada: { rendered?: { html: string } }): string | null {
  const html = entrada.rendered?.html;
  if (html === undefined) return null;
  return html.replace(/<p>(\s*\[PENDIENTE)/g, '<p class="pendiente">$1');
}
