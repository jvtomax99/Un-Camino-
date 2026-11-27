// Session dates from content/sesiones.md. "Upcoming" is decided twice: once
// when the site is built, and again in the visitor's browser (a small script
// in ListaSesiones.astro), so a past date disappears even if nobody rebuilds.
import { SITIO } from '../config';

export type Sesion = { fecha: Date; hora: string; charlas: number[]; lugar: string };

/** Today's date in Guayaquil as YYYY-MM-DD. */
export function hoyEnGuayaquil(ahora = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: SITIO.zonaHoraria,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(ahora);
}

/** The calendar date written in the file (YAML dates are UTC midnight). */
export const fechaISO = (d: Date) => d.toISOString().slice(0, 10);

export function fechaLarga(d: Date): string {
  const s = new Intl.DateTimeFormat('es-EC', {
    timeZone: 'UTC',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d);
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function proximas(sesiones: Sesion[] | null | undefined, charla?: number): Sesion[] {
  const hoy = hoyEnGuayaquil();
  return (sesiones ?? [])
    .filter((s) => fechaISO(s.fecha) >= hoy)
    .filter((s) => charla === undefined || s.charlas.includes(charla))
    .sort((a, b) => fechaISO(a.fecha).localeCompare(fechaISO(b.fecha)) || a.hora.localeCompare(b.hora));
}
