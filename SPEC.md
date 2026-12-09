# SPEC: Un Camino de Esperanza

What the site does, who it's for, and in what order it gets built. Written
2026-11-27 from Richard's kit (`BUILD_GUIDE.md`, which holds the original
plan and the comparison with NMDP, Mayo Clinic Connect and BMT InfoNet).
Gaps marked TO FILL wait for Jose or Richard.

## What it is

A Spanish, mobile-first website for families of bone marrow and stem cell
transplant patients at SOLCA Guayaquil. It explains the transplant journey
in six stages, gives each of the five talks its own page, lists upcoming
session dates, offers the printed handouts as downloads once approved, and
has one page for SOLCA and other medical teams that explains the program
with the narrated video. It supports the in-person talks; it doesn't
replace them or the SOLCA team.

## Who it's for

1. **Families and caregivers** of SOLCA transplant patients, mostly on a
   phone, often on mobile data, many arriving from a WhatsApp link.
2. **SOLCA staff** and other medical teams deciding whether to work with
   Richard.
3. **Richard Caicedo**, the founder, who updates dates and text without
   calling Jose (`docs/editar-contenido.md`).

Jose builds and runs it. Hosting: GitHub Pages,
https://jvtomax99.github.io/Un-Camino-/ (moved off Vercel 2026-11-27 so it
shares nothing with the Interpreter Hub). Who signs off: Jose for the build and pushes;
Richard for words that speak for him and the program; SOLCA for every
clinical page (the `revisado_por_solca` line).

## Features

### Pages from the content files
Every page is built from one Markdown file in `content/`, so Richard edits
text without touching code: Inicio, El programa, El camino del paciente,
Las cinco charlas plus one page per talk, Sesiones, Materiales, Para
equipos médicos, Contacto, Sobre Richard, Lo que el programa no es.
- Done when: every file in `content/` has its page, each with its
  illustration where the file names one, and a broken or missing field
  stops the build with a message. ✅ 2026-11-27

### Draft until SOLCA approves
`revisado_por_solca: false` shows the draft banner and adds `noindex`;
`true` removes both. `clinico: true` pages show the clinical note.
`[PENDIENTE: ...]` lines show as a dashed box.
- Done when: the site check passes, and flipping one page to `true`
  removes its banner and `noindex` and nothing else. ✅ 2026-11-27
  (site check, plus `programa.md` flipped to `true` and back in the
  session, not committed)

### The journey timeline
The six stages from `content/recorrido.md`, vertical on phones and
horizontal on desktop, each linking to the talk that covers it.
- Done when: it reads top to bottom at 380 px and left to right at
  1440 px, and every stage's link opens its talk. ✅ 2026-11-27

### Session dates
Dates live in `content/sesiones.md`. The Sesiones page lists every
upcoming one; each talk page and card shows the next one for that talk,
or "Próximamente". A past date disappears in the visitor's browser even if
nobody rebuilds the site (without JavaScript it shows the dates as of the
last build; the site rebuilds once a day, 2026-11-27).
- Done when: adding a date in `sesiones.md` shows it on Sesiones and on
  the right talks, and a past date doesn't show. ✅ 2026-11-27 (tested with
  made-up dates, then put back to empty)

### Sharing and contact
Every page has a "Compartir por WhatsApp" button and preview tags (title,
description, an 800 by 420 JPEG of its illustration). Contacto has only a
WhatsApp button and an email link, from the repo's Actions variables.
- Done when: a page link pasted into WhatsApp shows its title, description
  and picture. Not verified yet: needs the live address (phase 7).

### Medical teams page and video
`content/equipos-medicos.md` plus the unlisted YouTube video, which loads
only when someone taps play. Without an ID the video section (heading
included) is not shown at all (Jose, 2026-12-02: an empty video box read as
broken to the medical teams).
- Done when: with the real ID, tapping play starts the video and nothing
  loads from YouTube before that. Not verified yet: the ID is TO FILL.

### "Estamos aquí" (2026-12-06)
Each stage on El camino del paciente has its own address and a WhatsApp
link whose message names the stage, so a caregiver can tell relatives
where they are. Nothing is remembered. The WhatsApp preview shows the
journey page's picture, not one per stage.
- Done when: tapping "Estamos aquí" on stage 3 opens WhatsApp with a
  message naming Trasplante, and its link opens the journey with that
  stage on screen (no outline: Jose, 2026-12-06). ✅ 2026-12-06 in the
  test browser; not yet on a phone.

### Session reminders (2026-12-06)
Every session date (Sesiones and the talk pages) has "Agregar al
calendario" (a calendar file made at build time, Guayaquil time, one hour
unless `hora_fin` says otherwise) and "Avisar por WhatsApp" (talks, date,
time, place and link prefilled). Nothing stored, works without JavaScript.
- Done when: a date in `sesiones.md` gets both links, and the calendar
  file opens in a phone's calendar at the right local time. ✅ 2026-12-06
  for the links and the file's contents (made-up dates, put back to
  empty); opening it on a real phone: not verified.

### Posters with QR codes (2026-12-06)
"Afiches para imprimir" (linked from Para equipos médicos): one poster
for the site and one per talk, each with its watercolor, title,
description and a QR code to its page. On paper each is one sheet. A
poster whose page is still a draft carries the draft line.
- Done when: the page prints six single sheets and each code opens its
  page. Six single sheets: ✅ 2026-12-06 (printed to PDF). The codes
  opening their pages: not verified (no code reader in the cloud
  session); Jose scans one with his phone.

### Questions for the team (2026-12-06)
"Preguntas para su equipo" (linked from El camino del paciente):
practical questions by stage to take to the appointment, from
`content/preguntas.md`; it prints with room to write. Only questions; no
answers, no box to type in, nothing saved. Medical questions wait for
SOLCA (`[PENDIENTE]` box).
- Done when: the page lists the questions by stage and prints cleanly.
  ✅ 2026-12-06

### A fuller home page and talk pages (2026-12-06)
Jose: "It feels barebone." Below the video the home page now tours the
site: the five talks, the six stages, how a session works with the next
date, the materials, three links for the family (FAQ, glossary, questions)
and Richard. Each talk page shows its stages on the journey and the
questions for those stages. Ten pages end with a "Siguiente paso" link to
the page that comes next. Everything is read from the content files; only
headings and link labels are new. Since Jose's "I want the website to have
multiple sectional part" (2026-12-06) each part of the home page is a
full-width band with its own background (navy, cream, sand, white), the
stages are cards (no strip), and Richard's band shows his picture (the
cover of his video). Since "Make the other pages sectional too" (Jose,
2026-12-06) every other page is in bands as well: the title on navy, then
one band per heading; no words changed. Since "The app is a long strip. I
don't want that" (Jose, 2026-12-06) the home page no longer tours the whole
site: after the welcome it shows the next session and a list of ten rows
("¿Qué quiere ver?"), one per page, each opening that page; then Richard's
video. (First built as big tiles; Jose, "I don't like the design", picked
calm list rows; then, from five mocks, layout "B": the home page asks
"¿En qué momento está su familia?" and shows the five talks as painted
cards (picture, "Charla N", name, the talk's own line), then the next
session with a button to Próximas sesiones, then "También le puede
servir" with a link to each other page. Since the talk lines come from
clinical talk pages, the home page carries the clinical note again.) The talks, stages, how a session works, materials and Richard each
live on their own page. Home went from 12.8 phone screens to 4.3 (with the
footer; with the rows, 4.3). The links at the end of `inicio.md` are hidden there, since the
tiles open the same pages. A page that shows text from a clinical
page (the stages, the questions) carries the clinical note too.
- Done when: the home page shows the five talk cards at 380 px (one
  column) and 1440 px (five across), every card and link opens its page, a
  talk page shows its stages and questions, and an edit in a content file
  shows up in them. ✅ 2026-12-06

### Preguntas frecuentes (2026-12-06)
Twelve questions about the program itself, each opening with a tap
(`content/preguntas-frecuentes.md`). Answers reuse Richard's existing
sentences; cost and sign-up are `[PENDIENTE]` until he answers.
- Done when: every question opens without JavaScript and the two
  unknowns show as placeholder boxes. ✅ 2026-12-06

### Palabras que va a escuchar (2026-12-06)
A glossary of 23 transplant words (`content/glosario.md`). The definitions
are the US National Cancer Institute's Spanish dictionary, word for word,
each linked to its source (reuse terms and credit in `CREDITS.md`). Nobody
on the project writes or rewords a definition; the page is `clinico: true`
and a draft until SOLCA reviews it (Jose's OK for this source, 2026-12-06).
- Done when: each word opens with a tap, shows NCI's text unchanged and
  links to it. ✅ 2026-12-06 (the 23 texts were written to the file by a
  script straight from NCI's dictionary service)

### The intro on the home page
Since 2026-12-03 (Jose: "I don't want the comenzar video button", "I
want the intro only when the app is opened") there is no button for the
intro: the button on the home painting is "Ver el video" and plays
Richard's video (below), and the intro opens only by itself, when someone
opens the site from outside. Before that, a "Comenzar" button on the home painting opened an intro of about 32
seconds: six of the watercolors with slow camera moves (four of them
gently animated: palms, water, steam, a hand being washed) and a soft
guitar and strings track, each with a line from the content files (the program's
name, the talk titles of talks 1, 2, 3 and 5, and the tagline). Jose,
2026-12-02: home page only, tap to start, the watercolors animated in the
page; later the same day: music made with ElevenLabs, four paintings
animated with Runway (on his existing credits). "Saltar" and the sound button are always on screen;
Esc and Back close it. Later that day, after Mochi's intro (Jose: "too
simple"): a title screen first (the mark draws itself, the name, a bar
that fills while the start downloads, then "Comenzar con música" or
"Comenzar sin sonido"), letterbox bars, sun shafts and dust, and an
ending where the last painting glides into the home page's own painting.
Then (2026-12-02, Jose bought Runway credits) the four talks' scenes
became one family, always seen from behind: leaving home, the hospital,
coming home, the parents resting (invented people, no faces, nothing
clinical). Nothing of it
downloads before the tap (after it, on a phone: about 830 KB of clips,
about 100 KB of pictures and 265 KB of music; Android phones in data-saver
mode and reduced motion get the still pictures only; iPhones don't report
Low Data Mode), nothing is saved on the phone, and without
JavaScript the button isn't shown. Since 2026-12-03 (Jose: "I want the
intro to always play") its title screen opens by itself for someone who
arrives on the home page from outside the site (a WhatsApp link, a
search, the address typed in); moving around inside the site, a reload,
Back, or an Android phone in data-saver mode never opens it. The sound
still waits for a tap (phones block it until then), and "Saltar" on the
title screen stops the downloads it had started.
- Done when: on a 380 px phone, opening the site from outside plays the intro with
  music, and still plays (silent) if the music is slow or never arrives; Saltar and the sound button work at any moment; it ends with
  its last painting settling into the home page's painting; a clip that is
  late or refused shows its painting, never an empty picture; with JavaScript off the home page is unchanged;
  nothing of the intro downloads when arriving from inside
  the site; arriving from outside, the title screen opens by itself; every published file is
  under 300 KB; the site check is green. ✅ 2026-12-02 (site check,
  Playwright at 380 px and 1440 px, 60 frames a second at 4x slower
  processor). Music not yet heard on a real phone: Jose and Richard.

### Richard's video on the home page
A 62-second Spanish video about Richard and the program (made 2026-12-02
with Runway and ElevenLabs from his photos; AI images and an AI narrator
voice, not his own). Served by the site itself since 2026-12-03 (Jose
chose this over YouTube): `public/videos/richard.mp4`, 720p, about 6 MB,
with Spanish subtitles, in a plain player that downloads nothing until
someone taps play.
- Done when: tapping play on the home page starts the video on Jose's
  phone, nothing of it downloads before the tap, and Richard has approved
  it (script and how he looks). Verified 2026-12-03 in Chromium at 380 px
  and desktop (plays, subtitles load, no request before the tap, site
  check green). Not verified yet: Jose's phone, and Richard's OK.

### Light and fast
- Done when: every published image is under 300 KB, every page works with
  JavaScript off, and the live link opens quickly on Jose's phone over
  mobile data. First two ✅ 2026-11-27 (site check); the last waits for the
  deploy.

## Not in v1

- Accounts, logins or sign-ups.
- Forms that collect anything about a patient's health. Contact is
  WhatsApp and email only.
- A chatbot, symptom checker or "ask a question" box. Clinical questions
  go to the SOLCA team.
- Clinical advice of Richard's own. Hygiene, diet and warning-sign content
  stays a draft until SOLCA reviews it.
- The Hackensack logo, or wording that suggests Hackensack backs the
  project.
- An English version.
- Payments or donations.
- Analytics or cookies.
- An intro that remembers who watched it, starts its sound without a
  tap, or stands in front of any page other than the home page.

## Later

- Alert card that works offline and can be saved to the phone's home
  screen.
- Downloadable, SOLCA-approved PDF handouts (the Materiales page already
  shows a download button when a file is named in `materiales.md`).
- Short videos per talk, same voice and illustrations.
- Peer connection between caregivers, modeled on BMT InfoNet's Caring
  Connections, once there are enough families.
- English version for donors and supporters.

## TO FILL (only Richard or SOLCA can give these)

- [ ] Richard's WhatsApp number and public email (into the repo's Actions
      variables, never the code)
- [ ] Two or three lines on what he does on the unit (`sobre-richard.md`
      has a `[PENDIENTE]` box)
- [ ] Whether the talks are free for families, and how a family signs up
      (two `[PENDIENTE]` answers in `preguntas-frecuentes.md`)
- [ ] Session dates, once SOLCA agrees
- [ ] SOLCA's approved clinical content, warning signs and the unit's
      phone number (charlas 2, 3, 4 have `[PENDIENTE]` boxes)
- [ ] An answer from HMH HR on outside projects and using the hospital's
      name
- [ ] The YouTube video ID (unlisted upload of the 90 MB video)
- [ ] Richard's OK on his home-page video (it is already live on the site)
- [ ] A domain name, if he wants one
- [ ] Where the watercolor illustrations came from and their license
      (`CREDITS.md`)
- [ ] Asset budget (`docs/assets.md`, section 1)

### Material para revisión (2026-12-09)
One page (`/revision/`, `content/revision.md`) that puts every content
page's text (what is in `content/`, not the buttons and labels in the
code) in a single printable document for SOLCA's transplant unit:
a cover with a summary table (page, clinical or not, how many things are
missing, state), then one section per page with its full text, each
`[PENDIENTE]` in a box with lines to answer on, and a sign-off strip for a
pen (Aprobado, Aprobado con cambios, No aprobado; Revisado por; Fecha;
Observaciones). Built from `content/`, so it is always the current text.
Linked from Para equipos médicos only. Nothing is filled in on screen,
nothing is collected, and it never changes `revisado_por_solca`: Jose or
Richard still does that by hand after SOLCA signs. Not in this version: a
scoring checklist, a PDF kept in the repo, a history of changes.
- Done when: the packet lists every content page once with its text; all
  `[PENDIENTE]` items appear and the counts match; it prints one section
  per sheet on A4 and Letter with JavaScript on and off; a page already
  approved shows "Ya aprobado" instead of the strip. ✅ 2026-12-09 (19
  sections, 7 pending items, 28 sheets on A4 and 30 on Letter; the
  approved state was tested locally and not kept; the site check counts
  the sections and pending items on every build)

## Text written in the build, for Richard to check

Not in the kit, written 2026-11-27 so every menu item has a page. All
non-clinical, all still `revisado_por_solca: false`:
- `content/charlas.md`: the Charlas overview's title and one line.
- `content/contacto.md`: two lines, including "Por favor, no envíe por
  aquí datos de salud del paciente."
- Labels in the code: "Próxima sesión", "Próximamente", "Disponible
  pronto", "Compartir por WhatsApp", "Escribir
  por WhatsApp", "Escribir un correo", "por confirmar", "Vea en qué momento
  del trasplante va cada charla", "Anterior", "Siguiente", "Página no
  encontrada", "La dirección no existe o cambió.", "Ir al inicio", "Volver",
  "Saltar al contenido", "Abrir el menú", "Ver el video: ...", "Descargar
  (PDF)", "WhatsApp: número por confirmar", "Correo: por confirmar".
- Speaks for the program: the heading "El programa en video" (Para
  equipos médicos and, with Richard's video, Inicio) and the WhatsApp message Contacto fills in, "Hola,
  quisiera información sobre Un Camino de Esperanza."
- Added 2026-12-09 (print buttons): "Preparando…" while the pictures
  load, and the message shown when a browser will not print: "Este
  navegador no abrió la impresión. Abra esta página en Chrome o Safari (en
  el menú, "Abrir en el navegador") y allí toque Imprimir."
- Added 2026-12-09 (review packet). `content/revision.md`: its title,
  description and two short paragraphs. Labels in `src/pages/revision.astro`:
  "Imprimir el documento", "Generado el ...", "páginas", "contenidos por
  completar", "Resumen", "Página", "Clínico", "Falta", "Estado", "Por
  revisar", "Ya aprobado", "Página del sitio N de N", "Descripción corta (en las
  tarjetas y en la vista previa de WhatsApp)", "Descripción de la
  imagen", "Imagen", "Enlace", "Falta este contenido",
  "Aprobado", "Aprobado con cambios", "No aprobado", "Revisado por",
  "Fecha", "Observaciones", "Ya aprobado por el equipo de SOLCA.", and the
  note on the glossary ("Las definiciones son del Diccionario de cáncer
  ... tache la palabra completa."). On Para equipos médicos: the button
  "Material para revisión".
- Added 2026-12-06 (fuller pages, FAQ, glossary). `content/preguntas-frecuentes.md`:
  the twelve questions and the page's two lines are new; the answers are
  stitched from Richard's own sentences (`inicio.md`, `programa.md`,
  `limites.md`, `sobre-richard.md`, `contacto.md`, `materiales.md`), except
  "Para la familia y los cuidadores del paciente, antes del trasplante,
  durante la estadía en el hospital y después de volver a casa.", "Son
  cinco charlas prácticas. Cada una acompaña un momento del camino.",
  "Unos 75 minutos, en grupos pequeños.", "Las fechas se anuncian en este
  sitio." (from `sesiones.md`), "Tres materiales impresos: un folleto para
  la familia, una lista para el alta y una tarjeta de alerta.", "Richard
  Caicedo, asistente médico certificado (CMA), con 22 años de experiencia
  en Estados Unidos. El título CMA no es un título de médico." and "Por
  WhatsApp o por correo. Por favor, no envíe por ahí datos de salud del
  paciente.", which are new wording of what those files say. `content/glosario.md`: its title, description and three
  lines (the definitions are NCI's). On the glossary: "Fuente: Diccionario
  de cáncer del NCI", "Definiciones tomadas, sin cambios, del «Diccionario
  de cáncer del NCI», publicación original del Instituto Nacional del
  Cáncer de Estados Unidos. El Instituto no participa en este programa ni
  lo respalda." Home page: "¿En qué momento está su familia?", "Toque el suyo para ver la
  charla de ese momento.", "También le puede servir" (the cards and links
  use the talks' and pages' own words). The earlier home headings and
  short lines ("¿Qué quiere ver?", "Qué es y para quién"...) are gone. The earlier home sections ("Más para la familia", "Ver los
  materiales", "Conozca a Richard", the description of Richard's picture)
  were removed with the tiles. Talk
  pages: "En el camino del paciente", "Preguntas para llevar a su equipo",
  "Ver todas las preguntas". Every page: "Siguiente paso".
- Added 2026-12-06 (four features). `content/preguntas.md`: all of it,
  the eighteen questions included (practical only: who to call, what to
  bring, visits). `content/imprimir.md`: all of it. Labels: "Estamos aquí:
  avisar a la familia", "Agregar al calendario", "Avisar por WhatsApp",
  "Preguntas para su equipo", "Imprimir las preguntas", "Ver las seis
  etapas del camino", "Afiches para imprimir", "Imprimir todas las hojas",
  "Imprimir esta hoja", "Abra la cámara de su teléfono y apunte a este
  código.", "Para imprimir, use la opción «Imprimir» de su navegador. Cada
  afiche sale en su propia hoja." Messages WhatsApp fills in, which the
  family sends as their own words: "Estamos en la etapa 3 de 6 del
  camino del trasplante: Trasplante." and "Un Camino de Esperanza. Charla 1: Antes
  del trasplante. Lunes, 15 de marzo de 2027, 10:00. SOLCA Guayaquil."
  (each followed by the link). The calendar reminder's title: "Un Camino
  de Esperanza: charla 1".
- Added 2026-12-03 (the home painting's button): "Ver el video", "El
  programa en un minuto". (The intro's "Comenzar" and "Introducción con
  música, 30 segundos" are gone.)
- Added 2026-12-02 (the intro): "Saltar", "Silenciar", "Activar sonido", "Charlas para familias de trasplante", "Preparando el
  camino", "Comenzar con música", "Comenzar sin sonido", "Sin música" (when the music
  can't load), "Guayaquil, Ecuador" (the footer's words, on the
  intro's last screen), and the intro's name
  for screen readers, "Introducción: Un Camino de Esperanza". The intro's
  lines themselves are Richard's (from the content files), but showing
  them this way speaks for the program: Richard should watch it before it
  goes live.
- Speaks for Richard: everything in his home-page video (2026-12-02). The
  narration, read by an AI narrator (not Richard): "Cuando alguien que usted
  ama necesita un trasplante de médula ósea, el camino puede sentirse
  largo... y desconocido. Richard Caicedo es asistente médico certificado.
  Tiene veintidós años de experiencia en Estados Unidos, y trabaja en una
  unidad de trasplante de médula ósea, junto a pacientes y sus familias.
  Guayaquil es su ciudad. Y hoy quiere que ninguna familia recorra este
  camino sin saber qué esperar. Así nace Un Camino de Esperanza: charlas
  sencillas para familias y cuidadores, que recorren, paso a paso, cada
  etapa del trasplante. Para que la familia llegue al trasplante sabiendo
  qué esperar... y vuelva a casa sabiendo cómo cuidar. En la página
  encontrará las etapas del camino, las fechas de las próximas charlas y lo
  que se verá en cada una. Usted no está solo. Caminemos juntos." On
  screen: "Richard Caicedo, CMA / Fundador de Un Camino de Esperanza", a
  chart with the six stage names from `recorrido.md`, and the end card
  line "Contenido educativo. Siga siempre las indicaciones de su equipo de
  trasplante."
- Added 2026-12-02 (polish pass): the home page's browser-tab title "Un
  Camino de Esperanza | Charlas para familias de trasplante en Guayaquil";
  the search and WhatsApp descriptions of `limites.md` ("Lo que el programa
  no hace. No es una consulta médica y no reemplaza al equipo de trasplante
  de SOLCA.") and `sobre-richard.md` ("Quién es Richard Caicedo, CMA, el
  asistente médico certificado que fundó Un Camino de Esperanza."), which
  replace the kit's "Límites claros del programa." and "Fundador de Un
  Camino de Esperanza."

## Phases

From `BUILD_GUIDE.md`, section 7.

1. [x] Set up the project (Astro, content, images). 2026-11-27
2. [x] Layout and look: header, menu, footer, draft banner, clinical note.
   2026-11-27
3. [x] Pages from the content files. 2026-11-27
4. [x] Journey diagram and sessions. 2026-11-27
5. [x] Sharing and contact (WhatsApp preview not verified until live).
   2026-11-27
6. [x] Medical teams page and video (waits for the video ID). 2026-11-27
7. [ ] Check and deploy. Checks done 2026-11-27 (380 px and desktop, Spanish
   alt text, contrast, noindex, JavaScript off). Was live on Vercel
   2026-11-27; live on GitHub Pages 2026-12-02 (publish, site check and
   deploy green). Left: the contact details in the Actions variables,
   Jose's test on his phone (WhatsApp preview, speed on mobile data),
   and Jose deleting the old Vercel project (OK'd 2026-12-02).
