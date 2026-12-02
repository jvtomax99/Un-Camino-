// The one config file. Contact details are NOT written here: they come from
// the repo's Actions variables (PUBLIC_WHATSAPP_NUMBER, PUBLIC_CONTACT_EMAIL),
// passed in by .github/workflows/pages.yml, so Richard's number never sits in
// the public repo. Until they are set, the
// Contacto page shows "por confirmar" instead of a broken button.

export const SITIO = {
  nombre: 'Un Camino de Esperanza',
  idioma: 'es',
  locale: 'es_EC',
  zonaHoraria: 'America/Guayaquil',
};

export const MENU = [
  { texto: 'Inicio', ruta: '/' },
  { texto: 'El programa', ruta: '/programa' },
  { texto: 'Charlas', ruta: '/charlas' },
  { texto: 'Sesiones', ruta: '/sesiones' },
  { texto: 'Materiales', ruta: '/materiales' },
  { texto: 'Para equipos médicos', ruta: '/equipos-medicos' },
  { texto: 'Contacto', ruta: '/contacto' },
];

export const PIE = [
  { texto: 'El camino del paciente', ruta: '/recorrido' },
  { texto: 'Sobre Richard', ruta: '/sobre-richard' },
  { texto: 'Lo que el programa no es', ruta: '/limites' },
  { texto: 'Contacto', ruta: '/contacto' },
];

const limpio = (v: string | undefined) => {
  const s = (v ?? '').trim();
  return !s || s === 'YOUR_VALUE_HERE' ? null : s;
};

// Ecuadorian numbers typed the local way (0991234567) get the country code 593.
const digitos = limpio(import.meta.env.PUBLIC_WHATSAPP_NUMBER)?.replace(/\D/g, '') || '';
const numero = digitos.startsWith('0') ? `593${digitos.slice(1)}` : digitos || null;
const email = limpio(import.meta.env.PUBLIC_CONTACT_EMAIL);

export const CONTACTO = {
  whatsapp: numero && numero.length >= 8 ? numero : null,
  email: email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null,
};

export const TEXTOS = {
  borrador: 'Borrador: este contenido aún no ha sido revisado por el equipo de SOLCA.',
  clinico: 'Contenido educativo. Siga siempre las indicaciones de su equipo de trasplante de SOLCA.',
  proximamente: 'Próximamente',
};
