# DESIGN.md: Un Camino de Esperanza

The look, taken from Richard's slide deck (palette and fonts in
`BUILD_GUIDE.md`, section 3) and the ten watercolor illustrations that came
with it. That deck is the base `docs/design-rules.md` asks for; no template
was bought. Every value lives once as a CSS variable at the top of
`src/styles/global.css`: take values from there or from here, and change
both in the same commit.

## The idea

Warm, calm and local: cream paper, deep navy, a gold sunrise. The
watercolors carry the feeling; the layout stays quiet around them. One idea
per screen, big readable text, nothing that looks like a hospital form.
The illustrations are painted on white and shown with `mix-blend-mode:
multiply`, so the cream page shows through their edges.

## Colors

| Name | Value | Used for |
|---|---|---|
| `--navy` | `#12324A` | text, header, footer, main buttons, focus ring on light backgrounds |
| `--cream` | `#FBF7EF` | page background, text on navy |
| `--sand` | `#F3EADB` | quiet boxes (next session, clinical note) |
| `--gold` | `#E8A33D` | draft banner background, focus ring on navy (header, footer), current menu item on navy, the sun |
| `--teal` | `#2E7D8C` | list bullets, talk 1 (decoration only) |
| `--coral` | `#D9644A` | the `[PENDIENTE]` box border, talk 4 (decoration only) |
| `--purple` | `#7A5BA6` | talk 2 (decoration only) |
| `--white` | `#FFFFFF` | cards |
| `--teal-text` | `#23626E` | links (the deck's teal is too light for text) |
| `--ink-soft` | `#4A5A66` | small labels |
| `--whatsapp` | `#1F7A4D` | WhatsApp buttons (WhatsApp's own green fails contrast with white) |
| `--line` | `#E4D8C4` | hairlines, the dashed path in the timeline |

### Contrast pairs allowed for text

Measured 2026-11-27 (WCAG ratio; 4.5 is the minimum for body text).

| Text on background | Ratio |
|---|---|
| navy on cream | 12.4 |
| navy on sand | 11.1 |
| navy on white | 13.3 |
| navy on gold (draft banner) | 6.2 |
| cream on navy | 12.4 |
| gold on navy (current menu item) | 6.2 |
| teal-text on cream (links) | 6.5 |
| teal-text on white | 6.9 |
| ink-soft on cream / white | 6.7 / 7.1 |
| white on whatsapp green | 5.3 |
| white on teal, white on purple (timeline numbers) | 4.7, 5.4 (large bold text) |

Never text: gold, coral or teal on cream or white (2.0, 3.4, 4.4).

### The home page

Not a long scroll (Jose, 2026-12-06). After the welcome, one sand band
(`InicioSecciones.astro`) asks "¿En qué momento está su familia?" and
shows the five talks as white cards: the talk's painting, "Charla N" in
ink-soft capitals, the name in Fraunces, the talk's line in ink-soft, and
the talk's color as a 6 px edge (left on a phone, where the picture sits
beside the text; top on a computer, five across with the picture above).
Then the next session with its button, and white pill links (navy border)
to the other pages. Then Richard's video on navy. Big colored tiles and a
plain list were tried and turned down.

Every other page is in bands too (`PaginaContenido.astro`, Jose,
2026-12-06): the title, its first paragraph and the illustration on navy
(the picture in a white frame), then one band per heading, cream and sand
in turn. Boxes on a sand band (a session date, an empty notice) are white.

### A talk's own page, and the paintings inside (Jose, 2026-12-09)

Each talk's page wears its color: the title band is the talk's color mixed
into cream (`--charla-N-suave`: `#bed2d1`, `#d4c8d9`, `#f4d7ab`, `#f1cbbd`,
`#ccd0ce`) with an 8 px edge in the full color below it, and the bars under
headings, the bullets and the top of the "Anterior" and "Siguiente" cards
follow the talk colors. Navy is the only text on those soft bands (8.3 to
9.6); never links in teal or ink-soft labels there. Every other page keeps
its navy title band.

On El camino del paciente each stage's card opens with a painting (named
per stage in `content/recorrido.md`), so the six stages read as one family's
story. Contacto, Próximas sesiones, Preguntas para su equipo, Preguntas
frecuentes and Palabras que va a escuchar have a painting in their title
band; Sobre Richard has the still from his video. Lo que el programa no es
stays plain on purpose. On Preguntas para su equipo each stage's card takes
its talk's color (top edge and number), as on the journey page.

### One color per talk

Used for the stripe on each talk card, the bar beside "Próxima sesión"
and the timeline's numbered dots: talk 1 teal, talk 2 purple, talk 3 gold
(dark number on it), talk 4 coral, talk 5 navy.

## Fonts

Jose picked these on 2026-12-02 from three mockups (Fraunces with
Atkinson, Cormorant with Nunito, Lora with Source Sans); before that the
site used EB Garamond and Nunito Sans.

- Headings: **Fraunces**, its "soft" cut (variable weight and softness),
  from npm (`@fontsource-variable/fraunces`, `soft.css`), Open Font
  License. Weight `--fw-heading` (560), softness at its maximum
  (`font-variation-settings: 'SOFT' 100` on `body`; the body font has no
  such axis, so only Fraunces changes). Warm, rounded letters that sit
  with the watercolors. Its real italic (`soft-italic.css`, weight 380) is
  for the tagline only (on the home page and in the intro); never let the
  browser fake a slant.
- Body: **Atkinson Hyperlegible Next** (variable weight, with its real
  italic), from npm (`@fontsource-variable/atkinson-hyperlegible-next`),
  Open Font License. Drawn by the Braille Institute for readers with low
  vision: letters that are hard to confuse (its zero has a slash, so it
  never reads as an O).
- Bundled with the site, so nothing loads from Google's servers.

## Sizes and spacing

- Body 18 px (never smaller for reading text), labels and footer 16 px,
  lead paragraph 21 px.
- Headings: h1 36 px on phones, 48 px from 768 px; h2 26 / 32 px; h3 21 px.
- Spacing scale `--sp-1` to `--sp-8`: 4, 8, 12, 16, 24, 32, 48, 72 px.
- Side gutter 16 px on phones, 32 px from 768 px; content up to 68 rem
  wide, reading text up to 40 rem.
- Corners: 14 px cards and images, 8 px small boxes, round pills for
  buttons. One soft shadow (`--shadow`) for cards.
- Tap targets at least 44 px; buttons 48 px tall.

## Page parts

- **Header**: navy, the sun-and-path mark and the name in Fraunces. On
  phones a "Menú" pill opens the list (a plain `<details>`, works without
  JavaScript); from 1024 px the menu sits in the header.
- **Draft banner**: gold strip under the header with a warning triangle.
- **Inicio**: on phones the painting fills the width and the title sits at
  its bottom over a navy fade (picture and title share one grid cell, so
  enlarged text grows the picture instead of spilling onto the cream); on desktop text left, painting right.
  The three links become pill buttons, the first filled.
- **Content pages with an illustration**: picture on top on phones; on
  desktop text left, picture right and sticky.
- **Cards**: white, rounded, shadow, a 6 px stripe in the talk's color;
  the whole card is the link.
- **Next session**: sand box with the talk's color as a left bar.
- **Timeline**: numbered dots joined by a dashed path; white stage cards
  with a top border in the talk's color. Vertical on phones; from 1024 px
  left to right in two rows of three (six in a row was too cramped).
- **Clinical note**: sand strip above the footer, bold 16 px.
- **Footer**: navy, the name (Fraunces, like the header), four links,
  "Guayaquil, Ecuador". It sits at the bottom of the screen even on short
  pages.
- **404**: the title, "Ir al inicio", and the main pages as a list.

## The intro (home page)

Only by itself, for someone opening the home page from outside the site
(never inside it, on a reload or Back; no button opens it since
2026-12-03), in two parts like Mochi's intro: a title screen, then about
32 s of film.

The home painting's button, "Ver el video": a cream pill with a navy play
circle (a slow gold heartbeat around it) and "El programa en un minuto" in
`--ink-soft`. On phones it sits under the title on the painting's navy
fade; on desktop it floats on the painting's lower edge. A tap brings
Richard's video into view and starts it; without JavaScript it is a link
that jumps to the video.

- **Pictures**: six full-screen scenes. Guayaquil (the site's
  watercolor, gently animated), then four scenes that follow one invented
  family, always seen from behind (Jose, 2026-12-02): leaving home at
  dawn with a small suitcase, holding hands down a hospital corridor,
  stepping into their warm home, the parents resting at sunset. Each is a
  painting in the site's watercolor style plus its 5 s clip, slowed to
  6.2 s at 30 fps. On a tall screen (narrower than 4:5) these four show
  as a wide band (58% of the height, centred at 40%, soft top and bottom
  edges) over a blurred copy of the same painting, so all three people fit.
  The last scene is the home painting, the path to the sun. Camera moves
  are gentle (scale 1.02 to 1.08); the last, tall one is fitted across on
  wide screens and climbs from the steps to the sun. A clip is used only
  if it is ready when its picture starts, never switched in mid-picture.
  4.5 s per picture.
- **Change of picture**: a 1.6 s crossfade with a cream wash of light
  opening from the middle, like water spreading on paper.
- **Light**: a gold glow (`--gold` at 32%) drifts across the whole intro;
  a fixed paper grain at 12%.
- **The ending (dawn)**: the painting stays. Warm light and slow turning
  rays grow from the painted sun itself (found on screen each frame); the
  bottom deepens to navy; the site's mark draws itself (the two paths
  meet, then the gold sun rises over them); the name (the lockup below);
  "GUAYAQUIL, ECUADOR" in gold, 16 px, spaced capitals (gold on navy,
  6.2). The name uses the title screen's lockup (spaced capitals over the
  gold handwritten "Esperanza"), so the start and the end match. Then the
  ending fades, the page goes back to its top behind the
  intro, and the last painting glides (0.8 s) into the home painting's
  exact place, crop and corners while everything else fades: the film
  becomes the page. (Jose,
  2026-12-02: the first ending, a plain cream-to-gold screen with the
  name in navy, was "bland".)
- **Lines**: Fraunces (560), cream on a navy fade at the bottom. Talk
  titles 32 px on phones, 44 px from 896 px; the program's name about
  42 px (11vw at most) and 56 px; the tagline, in the real italic, 24 px
  and 32 px.
- **Controls**: "Silenciar" ("Sin música" and dimmed if the music can't
  load) and "Saltar" pills, navy at 82% with a cream
  border, 48 px tall, always on screen; a 3 px gold progress line at the
  bottom.
- **Reduced motion**: no camera moves, light drift or wash growth; the
  crossfades, lines and music stay.
- **Title screen**: the home painting full screen, drifting under a navy
  dusk. The emblem: the mark (112 px, 140 px on desktop) in a sun halo
  (warm glow that breathes, cream rays turning once every 90 s) that
  opens as the mark draws itself (paths meet, the sun rises). The name as
  a lockup (Jose, 2026-12-02, after mockups: a gold seal ring, branches
  and a watercolor bloom were turned down): "UN CAMINO DE" in Fraunces
  600, spaced capitals (0.42em), cream; "Esperanza" in **Great Vibes**
  (npm `@fontsource/great-vibes`, Latin only, fetched only when the intro
  shows it), up to 80 px (104 px on desktop), in a slow-moving gold
  shimmer, written in by a small ball of light (2.1 to 3.7 s). Then
  "Charlas para familias de trasplante" in gold 16 px; a gold bar that
  fills while the music and first clips download ("Preparando el
  camino"), then two buttons (after at least 3.8 s, at most 5 s): "Comenzar con música" (cream-to-sand
  pill) and "Comenzar sin sonido" (outline). Saltar is there; the sound
  button isn't. Going in: a warm flash, then the film.
- **Alive** (Jose, 2026-12-02: "needs something to make it feel alive"):
  a guiding light (the title screen's pen: an 18 px glowing ball with a
  220 px comet tail) writes "Esperanza" in the first caption, streaks
  across the screen at every change of picture (alternating sides, an arc
  through the middle where the wash blooms; a warm light sweep follows
  it), and at the dawn flies into the painted sun. Captions: a gold label
  in spaced capitals ("CHARLA 1", from the talk's number) with a gold line
  drawing out under it, then the title rising word by word (Fraunces,
  34 px, 46 px on desktop); the first caption is the name's lockup; in the
  tagline each "sabiendo ..." up to the comma or full stop is in light
  gold. Progress is a path of six stones in the lower bar, each lighting
  gold as its picture arrives.
- **Film framing**: letterbox bars (`#08141f`, 7vh) that open at the dawn;
  sun shafts (diagonal cream bands, upper left, 13%, drifting); 18 dust
  specks, each a tiny element drifting up and swaying. No shafts' drift or
  dust with reduced motion.
- **Fluid by construction** (Jose, 2026-12-02: "glitchy, I want fluid
  animations"): every movement (camera, fades, words, wash, light, dawn,
  bars, progress) is a browser animation on one shared timeline, so the
  phone's graphics chip runs it even while a clip or picture is loading;
  the script only checks in ten times a second (clips, music sync, the
  landing). Only transform and opacity move, except the mark's two short
  strokes. Layers kept small: the dawn glow is drawn at 64vmax and scaled
  up. The last picture's camera and the glow are rebuilt if that painting
  arrives late or the screen turns mid-film. The rays turn once every two
  minutes.
- **Music**: made with ElevenLabs Music (instrumental, asked for a slow
  3/4 nylon guitar in the spirit of a pasillo, cello, violin and piano,
  rising to a hopeful close in D major). Its fullest part is about 23 to
  27 s and it fades out by 31 s, so the dawn starts at 27.2 s and the
  intro ends at 31.8 s. Trimmed to 32.6 s, about -18 LUFS, AAC 64 kbps,
  about 265 KB.
