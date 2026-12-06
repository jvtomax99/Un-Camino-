// One calendar file per session in content/sesiones.md
// (/calendario/sesion-2027-03-15-1000-c12.ics), linked from "Agregar al
// calendario". Built with the site: nothing runs on a server and nothing
// about the visitor is stored.
import type { APIRoute } from 'astro';
import { pagina, charlasOrdenadas, nombreCorto } from '../../lib/contenido';
import { claveSesion, calendarioDe, enLista, type Sesion } from '../../lib/sesiones';
import { ruta } from '../../lib/rutas';
import { SITIO } from '../../config';

export async function getStaticPaths() {
  const sesiones: Sesion[] = (await pagina('sesiones')).data.sesiones ?? [];
  const vistas = new Set<string>();
  return sesiones
    .filter((s) => !vistas.has(claveSesion(s)) && vistas.add(claveSesion(s)))
    .map((s) => ({ params: { sesion: `sesion-${claveSesion(s)}` }, props: { s } }));
}

export const GET: APIRoute = async ({ props, site }) => {
  const s = props.s as Sesion;
  const charlas = await charlasOrdenadas();
  const titulo = (n: number) => charlas.find((c) => c.data.numero === n)?.data.titulo ?? `Charla ${n}`;
  const numeros = enLista(s.charlas);
  const direccion = new URL(ruta('/sesiones'), site).href;
  const cuerpo = calendarioDe(
    s,
    `${SITIO.nombre}: ${s.charlas.length > 1 ? 'charlas' : 'charla'} ${numeros}`,
    `${s.charlas.map((n) => (/^Charla/i.test(titulo(n)) ? titulo(n) : `Charla ${n}: ${nombreCorto(titulo(n))}`)).join('\n')}\n${direccion}`,
    direccion,
    new URL(direccion).hostname,
  );
  return new Response(cuerpo, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
