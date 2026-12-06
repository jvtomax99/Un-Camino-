// Session dates from content/sesiones.md. "Upcoming" is decided twice: once
// when the site is built, and again in the visitor's browser (a small script
// in Sesiones.astro), so a past date disappears even if nobody rebuilds.
import { SITIO } from '../config';

export type Sesion = { fecha: Date; hora: string; hora_fin?: string; charlas: number[]; lugar: string };

/** Today's date in Guayaquil as YYYY-MM-DD. */
export function hoyEnGuayaquil(ahora = new Date()): string {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: SITIO.zonaHoraria,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(ahora);
  const p = (t: string) => partes.find((x) => x.type === t)?.value ?? '';
  return `${p('year')}-${p('month')}-${p('day')}`;
}

/** "9:00" -> "09:00", so hours sort correctly. */
const horaOrden = (h: string) => h.trim().padStart(5, '0');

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
    .sort((a, b) => fechaISO(a.fecha).localeCompare(fechaISO(b.fecha)) || horaOrden(a.hora).localeCompare(horaOrden(b.hora)));
}

// ---------- Reminders: a calendar file per session ----------

/**
 * The session's file name: date, hour and talk numbers
 * ("2027-03-15-0900-c12"), so two sessions at the same hour in different
 * rooms each get their own file.
 */
export const claveSesion = (s: Sesion) => `${fechaISO(s.fecha)}-${horaOrden(s.hora).replace(':', '')}-c${s.charlas.join('')}`;

/** [1, 2, 3] -> "1, 2 y 3" */
export const enLista = (cosas: (string | number)[]) => new Intl.ListFormat('es', { style: 'long', type: 'conjunction' }).format(cosas.map(String));

/** The address of a session's calendar file (give it to ruta()). */
export const archivoCalendario = (s: Sesion) => `/calendario/sesion-${claveSesion(s)}.ics`;

// Ecuador is UTC-5 all year (no daylight saving), so Guayaquil time becomes
// universal time by adding five hours. Calendar apps then show it right on
// any phone, wherever its clock is set.
const DESFASE_HORAS = 5;
const enUTC = (fecha: Date, hora: string, masMinutos = 0) => {
  const [h, m] = hora.split(':').map(Number);
  const d = new Date(fecha.getTime() + ((h + DESFASE_HORAS) * 60 + m + masMinutos) * 60000);
  return d.toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
};
// Calendar files: commas, semicolons and line breaks in a text need a backslash.
const texto = (s: string) => s.replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\r?\n/g, '\\n');
// ...and no line longer than 75 bytes: longer ones continue on the next line after a space.
const doblar = (linea: string) => {
  const partes: string[] = [];
  let actual = '';
  for (const ch of linea) {
    if (new TextEncoder().encode(actual + ch).length > (partes.length ? 73 : 74)) { partes.push(actual); actual = ''; }
    actual += ch;
  }
  partes.push(actual);
  return partes.join('\r\n ');
};

/** The calendar file (.ics) for one session. */
export function calendarioDe(s: Sesion, titulo: string, detalle: string, direccion: string, sitio: string): string {
  const inicio = enUTC(s.fecha, s.hora);
  const fin = s.hora_fin ? enUTC(s.fecha, s.hora_fin) : enUTC(s.fecha, s.hora, 60);
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Un Camino de Esperanza//Sesiones//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:sesion-${claveSesion(s)}@${sitio}`,
    `DTSTAMP:${inicio}`,
    `DTSTART:${inicio}`,
    `DTEND:${fin > inicio ? fin : enUTC(s.fecha, s.hora, 60)}`,
    `SUMMARY:${texto(titulo)}`,
    `LOCATION:${texto(s.lugar)}`,
    `DESCRIPTION:${texto(detalle)}`,
    `URL:${direccion}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].map(doblar).join('\r\n') + '\r\n';
}
