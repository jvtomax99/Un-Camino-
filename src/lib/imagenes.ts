// Content files name images as "/img/portada.webp". The files live in
// content/img/ so Astro can make phone-sized copies of them at build time.
import type { ImageMetadata } from 'astro';

const archivos = import.meta.glob<{ default: ImageMetadata }>('/content/img/*.{webp,jpg,jpeg,png}', {
  eager: true,
});

export function imagen(ruta?: string | null): ImageMetadata | undefined {
  if (!ruta) return undefined;
  const nombre = ruta.split('/').pop();
  const encontrada = archivos[`/content/img/${nombre}`];
  if (!encontrada) {
    throw new Error(`Imagen no encontrada: "${ruta}". Debe estar en content/img/${nombre}`);
  }
  return encontrada.default;
}

export const imagenPorDefecto = () => imagen('/img/guayaquil.webp')!;
// Same words as programa.md, which shows this picture.
export const IMAGEN_POR_DEFECTO_ALT = 'Acuarela del cerro Santa Ana con su faro, casas de colores y el río Guayas.';
