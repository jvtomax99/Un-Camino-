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
