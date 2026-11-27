# Architecture

Written 2026-11-27 when the site was built. Update it when the structure
changes.

A static website built by **Astro 7** into plain HTML in `dist/`, hosted
on Vercel. No database, no server code, no accounts. The text is Markdown
in `content/`; the code in `src/` turns each file into a page.

## How a page gets made

1. `src/content.config.ts` reads `content/*.md` (collection `paginas`) and
   `content/charlas/*.md` (collection `charlas`) and checks every field
   (a missing `revisado_por_solca` or an image without `imagen_alt` stops
   the build).
2. A page in `src/pages/` asks for its file (`pagina('programa')` in
   `src/lib/contenido.ts`) and wraps it in `src/layouts/Base.astro`.
3. `Base.astro` adds the head tags (title, description, WhatsApp preview
   picture, `noindex` when `revisado_por_solca` is false), the header and
   menu, the draft banner, the share button, the clinical note when
   `clinico` is true, and the footer.
4. `src/components/PaginaContenido.astro` shows the file's illustration and
   its text as written. `src/lib/html.ts` marks `[PENDIENTE` paragraphs so
   they show as a dashed box.

## Folders and key files

- `content/`: all site text, Spanish, one Markdown file per page. Richard
  edits these (`docs/editar-contenido.md`).
  - `inicio.md`, `programa.md`, `recorrido.md` (the six `etapas`),
    `charlas.md` (overview), `charlas/charla-1.md` to `charla-5.md`,
    `sesiones.md` (the `sesiones` list), `materiales.md` (the
    `materiales` list), `equipos-medicos.md` (`video_youtube_id`),
    `contacto.md`, `sobre-richard.md`, `limites.md`.
  - `img/`: the ten watercolors (WebP originals). Content files name them
    as `/img/name.webp`; `src/lib/imagenes.ts` finds them here.
- `src/config.ts`: the one config file: site name, menu, footer links,
  fixed texts (draft banner, clinical note), and the contact details read
  from Vercel's environment variables.
- `src/layouts/Base.astro`: the shared page frame (above).
- `src/pages/`: one file per address. `index.astro` (Inicio, its own hero
  layout), `programa`, `recorrido`, `sesiones`, `materiales`,
  `equipos-medicos`, `contacto`, `sobre-richard`, `limites`, `404`;
  `charlas/index.astro` (cards) and `charlas/[numero].astro` (one page per
  talk, `/charlas/1` to `/charlas/5`, with previous and next).
- `src/components/`:
  - `Borrador.astro`, `NotaClinica.astro`: the draft banner and clinical
    note.
  - `CompartirWhatsApp.astro`: a plain `wa.me` link with the page's title
    and address.
  - `Ilustracion.astro`: one picture at 480, 800 and full width, so a
    phone downloads only what it needs.
  - `PaginaContenido.astro`: illustration plus the Markdown text, and a
    slot for extras.
  - `Recorrido.astro`: the six-stage timeline (its own styles inside).
  - `Sesiones.astro`: "next session" for one talk, or the full list. Its
    small script re-checks the dates in the visitor's browser (Guayaquil
    time) and hides past ones.
  - `VideoYoutube.astro`: poster plus play button; the YouTube player
    (youtube-nocookie) loads only on tap; without JavaScript it's a link.
- `src/lib/`: `contenido.ts` (find a page, the talks in order, the video
  ID check), `imagenes.ts`, `sesiones.ts` (today in Guayaquil, Spanish
  dates, upcoming sessions), `html.ts`.
- `src/styles/global.css`: every color, font and size as a variable
  (`DESIGN.md`), and the shared styles.
- `public/`: copied as is: `favicon.svg`, `robots.txt`.
- `astro.config.mjs`: the site's address (from Vercel at build time),
  addresses without a trailing slash.
- `vercel.json`: no trailing slash, safety headers, long caching for the
  built `_astro/` files.
- `.github/site-check.cjs` and `.github/workflows/check.yml`: the site
  check, on every pull request.
- `tools/shots.cjs`: screenshots of every page at 380 px and 1440 px.
- `BUILD_GUIDE.md`: Richard's original plan, kept as written.

## Gotchas

- Links start with `/` (the site is at the root of its address), the
  opposite of Jose's GitHub Pages projects.
- Astro 7 renders Markdown with its new processor; the old
  `rehypePlugins` setting needs an extra package, so placeholders are
  marked in `src/lib/html.ts` instead.
- "Upcoming" sessions are worked out at build time and again in the
  browser. Without JavaScript a visitor sees the list as of the last
  build.
- Dates in `sesiones.md` are calendar days (`2027-03-15`); hours go in
  quotes (`"10:00"`).
