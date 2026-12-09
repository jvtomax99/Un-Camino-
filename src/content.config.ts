// The site's text lives in /content as Markdown, one file per page.
// These schemas check every file at build time: a missing or misspelled
// field stops the build with a message instead of publishing a broken page.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const base = {
  titulo: z.string(),
  descripcion: z.string(),
  imagen: z.string().optional(),
  imagen_alt: z.string().optional(),
  clinico: z.boolean(),
  // Required on purpose: a page without this line must not build.
  revisado_por_solca: z.boolean(),
};

const conAlt = (d: { imagen?: string; imagen_alt?: string }) => !d.imagen || !!d.imagen_alt?.trim();
const mensajeAlt = { message: 'Toda imagen necesita imagen_alt (descripción en español).' };

const paginas = defineCollection({
  loader: glob({ pattern: '*.md', base: './content' }),
  schema: z
    .object({
      ...base,
      video_youtube_id: z.string().optional(),
      materiales: z
        .array(
          z.object({
            nombre: z.string(),
            texto: z.string(),
            imagen: z.string(),
            imagen_alt: z.string().min(1),
            archivo: z.string().nullable(),
          }),
        )
        .optional(),
      etapas: z
        .array(
          z.object({
            nombre: z.string(),
            cuando: z.string(),
            texto: z.string(),
            charla: z.number().int().min(1).max(5),
            // Optional: the stage's painting on El camino del paciente.
            imagen: z.string().optional(),
            imagen_alt: z.string().optional(),
          }).refine(conAlt, mensajeAlt),
        )
        .optional(),
      sesiones: z
        .array(
          z.object({
            fecha: z.coerce.date(),
            hora: z
              .string({ message: 'La hora va entre comillas, por ejemplo "10:00".' })
              .regex(/^\d{1,2}:\d{2}$/, 'La hora se escribe así: "10:00" o "15:30".'),
            // Optional: when the session ends. Without it the calendar
            // reminder lasts one hour.
            hora_fin: z
              .string({ message: 'La hora va entre comillas, por ejemplo "11:30".' })
              .regex(/^\d{1,2}:\d{2}$/, 'La hora se escribe así: "11:30".')
              .optional(),
            charlas: z.array(z.number().int().min(1).max(5)).min(1),
            lugar: z.string(),
          })
          .refine((s) => !s.hora_fin || s.hora_fin.padStart(5, '0') > s.hora.padStart(5, '0'), {
            message: 'hora_fin debe ser más tarde que hora.',
          }),
        )
        .nullable()
        .optional(),
      // preguntas-frecuentes.md: questions and answers about the program.
      faq: z
        .array(z.object({ pregunta: z.string().min(1), respuesta: z.string().min(1), enlace: z.string().startsWith('/').optional(), enlace_texto: z.string().optional() }))
        .optional(),
      // glosario.md: words with the National Cancer Institute's definition,
      // word for word; "fuente" is the word's address in its dictionary.
      glosario: z
        .array(z.object({ termino: z.string().min(1), definicion: z.string().min(1), fuente: z.string().regex(/^[a-z0-9-]+$/) }))
        .optional(),
      // preguntas.md: questions for the family to take to the SOLCA team.
      preguntas: z
        .array(z.object({ etapa: z.string(), lista: z.array(z.string().min(1)).min(1) }))
        .optional(),
    })
    .refine(conAlt, mensajeAlt),
});

const charlas = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/charlas' }),
  schema: z
    .object({
      ...base,
      numero: z.number().int().min(1).max(5),
    })
    .refine(conAlt, mensajeAlt),
});

export const collections = { paginas, charlas };
