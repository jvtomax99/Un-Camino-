# Architecture

Written 2026-11-27 when the site was built. Update it when the structure
changes.

A static website built by **Astro 7** into plain HTML in `dist/`, hosted
on GitHub Pages in the `/Un-Camino-/` subfolder (moved off Vercel
2026-11-27 to keep it separate from the Interpreter Hub). No database, no server code, no accounts. The text is Markdown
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
   its text as written, in full-width bands: the title and the paragraph
   under it on navy, then one band per `## ` heading. `src/lib/html.ts` marks `[PENDIENTE` paragraphs so
   they show as a dashed box.

## Folders and key files

- `content/`: all site text, Spanish, one Markdown file per page. Richard
  edits these (`docs/editar-contenido.md`).
  - `inicio.md`, `programa.md`, `recorrido.md` (the six `etapas`),
    `charlas.md` (overview), `charlas/charla-1.md` to `charla-5.md`,
    `sesiones.md` (the `sesiones` list), `materiales.md` (the
    `materiales` list), `equipos-medicos.md` (`video_youtube_id`),
    `contacto.md`, `sobre-richard.md`, `limites.md`.
  - `img/`: the ten watercolors (WebP originals), plus `video-richard.webp`
    (cover of the home video, a frame from it).
- `public/videos/richard.mp4` and `richard.vtt`: Richard's 62-second video
  and its Spanish subtitles, played on the home page (`src/pages/index.astro`)
  with `preload="none"`; the "Ver el video" button on the home painting
  scrolls to it and starts it (a plain `#` link without JavaScript). The one file allowed over 300 KB (site check). Content files name them
    as `/img/name.webp`; `src/lib/imagenes.ts` finds them here.
- `src/config.ts`: the one config file: site name, menu, footer links,
  `SIGUIENTE` (which page each page's "Siguiente paso" link leads to;
  `Base.astro` shows it),
  fixed texts (draft banner, clinical note), and the contact details read
  from the repo's Actions variables (passed in by `pages.yml`).
- `src/lib/rutas.ts`: `ruta()` turns `/charlas` into `/Un-Camino-/charlas/`
  (every link to the site's own pages goes through it); `esActual()`
  marks the current menu item.
- `src/layouts/Base.astro`: the shared page frame (above).
- `src/pages/`: one file per address. `index.astro` (Inicio, its own hero
  layout), `programa`, `recorrido`, `sesiones`, `materiales`,
  `equipos-medicos`, `contacto`, `sobre-richard`, `limites`, `preguntas-frecuentes` (the `faq` list, each question a
  `<details>`), `glosario` (the `glosario` list: the National Cancer
  Institute's definitions word for word, each a `<details>` with its
  source link; see `CREDITS.md`), `preguntas` (questions for the SOLCA team by
  stage, from the `preguntas` list in `preguntas.md`; prints with room to
  write), `imprimir` (posters with a QR code for the site and each talk,
  made at build time with the `qrcode` package; one sheet each on paper),
  `revision` (the review packet for SOLCA: every content page's text in
  one printable document with a sign-off strip per page; its own styles
  inside; linked from `equipos-medicos` only),
  `calendario/[sesion].ics.ts` (one calendar file per session), `404` (no
  canonical link: Pages shows it at any missing address), `sitemap.xml.ts`;
  `charlas/index.astro` (cards) and `charlas/[numero].astro` (one page per
  talk, with the stages of `recorrido.md` that name it and the questions
  of `preguntas.md` for those stages, matched by the stage's name; `/charlas/1` to `/charlas/5`, with previous and next).
- `src/components/`:
  - `Borrador.astro`, `NotaClinica.astro`: the draft banner and clinical
    note.
  - `CompartirWhatsApp.astro`: a plain `wa.me` link with the page's title
    and address.
  - `Ilustracion.astro`: one picture at 480, 800 and full width, so a
    phone downloads only what it needs.
  - `PaginaContenido.astro`: every page except the home page, in
    full-width bands (Jose, 2026-12-06). It cuts the page's HTML at each
    `<h2>`: the title, the paragraph under it and the illustration go in a
    navy band, each `## ` part in its own band (cream, sand, cream...), and
    the slot for extras in one more. `bandasPropias` lets a page draw its
    own bands in the slot (the talk pages do). The band classes (`.banda`,
    `.banda-dentro`, `.b-crema`, `.b-arena`, `.b-blanca`, `.b-azul`) are in
    `global.css`.
  - `Recorrido.astro`: the six-stage timeline, each stage with its
    painting (`imagen` per stage in `recorrido.md`; its own styles inside).
    Each stage has its own address (`#etapa-1` to `#etapa-6`) and an
    "Estamos aquí" WhatsApp link naming it; arriving on one opens the page at that stage.
  - `Sesiones.astro`: "next session" for one talk, or the full list. Its
    small script re-checks the dates in the visitor's browser (Guayaquil
    time) and hides past ones.
  - `AccionesSesion.astro`: under a session date, "Agregar al calendario"
    (the session's `.ics` file) and "Avisar por WhatsApp" (date, time and
    place prefilled). Plain links.
  - `BotonImprimir.astro`: a print button (hidden without JavaScript; the
    browser's own Print gives the same pages). Inside a `.hoja` it prints
    only that sheet.
  - `IconoWhatsApp.astro`: the WhatsApp mark.
  - `InicioSecciones.astro`: the home page below the welcome (Jose,
    2026-12-06, layout "B" from the mocks): "¿En qué momento está su
    familia?" with the five talks as cards (picture, number, name, line,
    all from `content/charlas/`), the next session, and "También le puede
    servir", a link to each other page (`OTRAS` at the top of the file).
    Richard's video band follows it in `index.astro`.
  - `Introduccion.astro`: the home page's intro (the full-screen
    `<dialog>`, its styles and script). No button opens it (2026-12-03):
    it opens only by itself, when the visitor arrives from outside the
    site (`document.referrer` not under the site's path; not on a reload,
    Back, a `#` link or Android data saver), nothing stored. From inside
    the site nothing of it loads; when it opens: the six pictures are in `data-chica`
    (800 px, phones) and `data-grande` (1280 px), the four clips in
    `data-clip` (downloaded whole with `fetch`, one at a time, then put
    in their `<video>` as an in-memory file; used only if there when their
    picture starts; the paintings always load ahead as stand-ins; not with
    reduced motion or Android data saver), the music in `data-musica`.
    Stages, as classes on the dialog: `en-titulo` (the title screen, while
    the start downloads), `en-cine` (the film), `sin-barras` (the dawn),
    `posando` (the last painting glides into `.portada img`). Each
    picture is a `.intro-plano` (painting plus clip; `con-clip` when the
    clip plays). `armar()` builds every movement as a Web Animation on
    one 0 to `FIN` timeline (keyframes at second marks), all started on
    the same frame; `vigilar()` runs ten times a second for what the
    browser can't do (clip or painting, loading ahead, music sync, the
    letterbox, the landing, the end). The pictures lead and the music
    follows. `window.__introT` (only set by `tools/intro-video.cjs`)
    steps the clock by hand.
    `escenasIntro()` in `src/lib/contenido.ts` picks the pictures and
    lines from the content files. Saves nothing on the phone.
  - `VideoYoutube.astro` (shown only once `video_youtube_id` is a real
    ID): poster plus play button; the YouTube player
    (youtube-nocookie) loads only on tap; without JavaScript it's a link.
- `src/lib/`: `contenido.ts` (find a page, the talks in order, the video
  ID check), `imagenes.ts`, `sesiones.ts` (today in Guayaquil, Spanish
  dates, upcoming sessions, the calendar file's text), `html.ts` (placeholders, and the subfolder
  added to the content files' links), `rutas.ts`.
- `src/styles/global.css`: every color, font and size as a variable
  (`DESIGN.md`), the shared styles, and the print styles (`@media print`:
  no menu, footer or buttons; `.solo-pantalla` never prints).
- `public/sonidos/introduccion-2.m4a`: the intro's music (ElevenLabs,
  trimmed and compressed with ffmpeg); `public/videos/intro-*.mp4`: its
  four clips (Runway, slowed to 6.2 s with generated in-between frames
  at 30 fps, H.264, under 300 KB each). A new
  take gets a new file name.
- `public/`: copied as is: `favicon.svg` and `favicon-32.png` (the browser
  tab: the plain mark), `apple-touch-icon.png`, `icono-192.png` and
  `icono-512.png` (the phone's home screen: the cover painting with the
  name), `manifest.json` (name and home-screen icons for Android; no
  offline worker), all drawn by `tools/icons.cjs` (iPhones ignore
  SVG icons). (No `robots.txt`: in a subfolder crawlers ignore it; the
  `noindex` tag does the work.)
- `src/pages/sitemap.xml.ts`: the sitemap, listing only pages with
  `revisado_por_solca: true` (empty while everything is a draft).
- `astro.config.mjs`: the site's address and subfolder
  (`https://jvtomax99.github.io` and `/Un-Camino-/`; `SITE_URL` and
  `BASE_PATH` override them for a custom domain), page addresses end
  in `/`.
- `.github/workflows/pages.yml`: on every push to `main` and once a day,
  build, site check, publish to Pages.
- `.github/site-check.cjs` and `.github/workflows/check.yml`: the site
  check, on every pull request (served from `/Un-Camino-/` like Pages).
- `tools/shots.cjs`: screenshots of every page at 380 px and 1440 px.
- `tools/intro-video.cjs`: a frame-perfect video of the intro with its
  music (every frame set and photographed, so it never stutters the way
  a live recording in a test browser does). Needs ffmpeg.
- `tools/icons.cjs`: redraws the tab and home-screen icons (needs `npm install` for the fonts, and Python with Pillow).
- `BUILD_GUIDE.md`: Richard's original plan, kept as written.

## Gotchas

- Links in the code go through `ruta()`; a bare `/charlas` breaks in the
  Pages subfolder. Content files keep root links (`/programa`) and
  `html.ts` fixes them.
- Astro 7 renders Markdown with its new processor; the old
  `rehypePlugins` setting needs an extra package, so placeholders are
  marked in `src/lib/html.ts` instead.
- "Upcoming" sessions are worked out at build time (and the site rebuilds
  once a day) and again in the browser.
- The intro's timing is tied to the music: six pictures of 4.5 s, the
  dawn from 27.2 s as the music opens up, the end at 31.8 s
  (`ESCENA`, `BRILLO`, `FIN` in `Introduccion.astro`). New music means
  checking those three numbers.
- Dates in `sesiones.md` are calendar days (`2027-03-15`); hours go in
  quotes (`"10:00"`).
