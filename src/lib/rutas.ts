// Every link to the site's own pages goes through ruta(). The site lives in
// a subfolder on GitHub Pages (/Un-Camino-/), so "/charlas" must become
// "/Un-Camino-/charlas/". With a custom domain later, BASE_PATH="/" and the
// same links work at the root. Pages are folders, so page links end in "/"
// (no redirect on a slow phone); files (favicon.svg, a PDF) don't.
const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export function ruta(p: string): string {
  if (!p.startsWith('/') || p.startsWith('//')) return p;
  const [, camino = '', resto = ''] = p.match(/^([^?#]*)(.*)$/) ?? [];
  let limpio = camino.replace(/^\/+/, '');
  const esArchivo = /\.[a-z0-9]{2,5}$/i.test(limpio);
  if (limpio && !esArchivo && !limpio.endsWith('/')) limpio += '/';
  return BASE + limpio + resto;
}

/** Same page? Compares the visitor's address with a link from the menu. */
export function esActual(actual: string, destino: string): boolean {
  const a = actual.replace(/\/?$/, '/');
  const d = ruta(destino);
  return d === BASE ? a === BASE : a === d || a.startsWith(d);
}
