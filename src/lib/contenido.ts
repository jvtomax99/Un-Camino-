import { getCollection, getEntry } from 'astro:content';

export async function pagina(id: string) {
  const entrada = await getEntry('paginas', id);
  if (!entrada) throw new Error(`Falta content/${id}.md`);
  return entrada;
}

export async function charlasOrdenadas() {
  return (await getCollection('charlas')).sort((a, b) => a.data.numero - b.data.numero);
}

/** "Charla 1: Antes del trasplante" -> "Antes del trasplante" */
export const nombreCorto = (titulo: string) => titulo.replace(/^Charla\s+\d+\s*:\s*/i, '');

const ID_YOUTUBE = /^[A-Za-z0-9_-]{11}$/;
export const idYoutube = (v?: string) => (v && ID_YOUTUBE.test(v.trim()) ? v.trim() : null);

/**
 * The intro on the home page (src/components/Introduccion.astro): six
 * pictures, each with a line taken from the content files, so the intro is
 * always in Richard's words and follows his edits. Talk 4 (warning signs) is
 * left out on purpose: it is the wrong note for a welcome. The music
 * (tools/musica/compose.py) is written for exactly six pictures of 5 s each.
 */
export async function escenasIntro() {
  const inicio = await pagina('inicio');
  const programa = await pagina('programa');
  const charlas = await charlasOrdenadas();
  const charla = (n: number) => charlas.find((c) => c.data.numero === n);
  // The tagline: the first paragraph after the title in inicio.md.
  // Plain text only: bold, italics or a link in it would otherwise show their marks.
  const lema = ((inicio.body ?? '').split(/\n\s*\n/).map((s) => s.trim()).find((s) => s && !s.startsWith('#')) ?? '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]+/g, '')
    .replace(/\s+/g, ' ');
  const deCharla = (n: number) => {
    const c = charla(n);
    return { imagen: c?.data.imagen, alt: c?.data.imagen_alt, texto: c ? nombreCorto(c.data.titulo) : '', etiqueta: c ? `Charla ${c.data.numero}` : '' };
  };
  return [
    { imagen: '/img/guayaquil.webp', alt: programa.data.imagen === '/img/guayaquil.webp' ? programa.data.imagen_alt : undefined, texto: inicio.data.titulo, titulo: true },
    deCharla(1),
    deCharla(2),
    deCharla(3),
    deCharla(5),
    { imagen: inicio.data.imagen, alt: inicio.data.imagen_alt, texto: lema, lema: true },
  ];
}
