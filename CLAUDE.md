# CLAUDE.md: Un Camino de Esperanza

**Un Camino de Esperanza**, "Que la familia llegue al trasplante sabiendo
qué esperar, y vuelva a casa sabiendo cómo cuidar." A Spanish, phone-first
website for the families of bone marrow and stem cell transplant patients
at SOLCA Guayaquil, Ecuador: the six-stage journey, one page per talk, the
next session dates, the take-home materials, and a page for medical teams
with the narrated video. Founder: Richard Caicedo, CMA (Certified Medical
Assistant, not a physician). Jose builds it; he is not a developer.

Real users: families and caregivers, mostly on a cheap phone on mobile
data, often arriving from a WhatsApp link; SOLCA staff deciding whether to
work with Richard; and Richard, who edits dates and text himself. Not Jose.

Read first: `HANDOFF.md` if there is one, `SPEC.md` (what, who, "Done
when", phases; TO FILL lines wait for Jose or Richard),
`docs/ARCHITECTURE.md` (map of files), `DESIGN.md` (look).
`BUILD_GUIDE.md` is Richard's original plan from the kit, kept as written:
where it and this file differ (it assumed Windows and a local folder),
this file wins. The rules shared by all of Jose's projects are in
`.claude/rules/general.md`; where this file differs, this file wins.

## Status (2026-11-27)

Built from Richard's kit in one cloud session and live since 2026-11-27
at https://un-camino-de-esperanza.vercel.app (Vercel project
`un-camino-de-esperanza`, team `language-services`). Every page is still
`revisado_por_solca: false`, so every page shows the draft banner and is
noindex. Share the link only with Richard until HMH HR answers. Next: the
contact details in Vercel, then the TO FILL list in `SPEC.md`.

## Rules for this repo

- **Draft until SOLCA approves.** Every file in `content/` has
  `revisado_por_solca`. While it is `false` the page shows the draft banner
  ("Borrador: este contenido aún no ha sido revisado por el equipo de
  SOLCA.") and carries `noindex`. Only Jose or Richard changes it to
  `true`, and only after SOLCA approved that page; never flip it yourself.
  Pages with `clinico: true` always show the clinical note ("Contenido
  educativo. Siga siempre las indicaciones de su equipo de trasplante de
  SOLCA."). The site check enforces both.
- **Never write medical or clinical guidance.** Hygiene, diet, warning
  signs, symptoms, phone numbers of the unit: all come from SOLCA. Use the
  Spanish text in `content/` as written; don't rewrite clinical sentences.
  If a page needs clinical text that isn't there, leave a line starting
  `[PENDIENTE: ...]` (it shows as a dashed box) and tell Jose.
- **Spanish for Ecuadorian families**, "usted", plain words, one idea per
  screen. No English pages in v1. No em dashes, no ampersands.
- **Words that speak for Richard** (Sobre Richard, the program's
  description, anything signed as the program) go to Jose to check with
  Richard before they go live. Text Claude wrote is listed in `SPEC.md`
  ("Text written in the build, for Richard to check").
- **Hackensack.** No Hackensack logo or wording that suggests Hackensack
  backs the project. It is named only to describe Richard's experience, as
  `content/sobre-richard.md` already says. HMH HR's answer on outside
  projects is still pending (`SPEC.md`): don't add any new mention.
- **Nothing collects health information.** No forms, no accounts, no
  chatbot or "ask a question" box, no analytics that track people, no
  cookies. Contact is a WhatsApp button and an email link only.
- **Contact details never go in the repo.** Richard's WhatsApp number and
  email come from Vercel's Environment Variables `PUBLIC_WHATSAPP_NUMBER`
  and `PUBLIC_CONTACT_EMAIL`, read in `src/config.ts` (the one config
  file). Until they're set, Contacto shows "por confirmar".
- **Links start with "/" here.** Unlike Jose's GitHub Pages projects, this
  site is served from the root of its own address on Vercel, so `/charlas`
  is right and the content files' links depend on it. The site check
  fails on relative links.
- **Images**: originals in `content/img/` (WebP, named in the content
  files as `/img/name.webp`, each with Spanish `imagen_alt`). The build
  makes phone-sized copies and a small JPEG for WhatsApp previews; every
  file it publishes must stay under 300 KB (the site check measures it).
- **Mobile first.** Design for a 380 px phone, then desktop. Body text at
  least 18 px, tap targets at least 44 px, text only in the contrast pairs
  `DESIGN.md` marks "text". Every page works with JavaScript off (the menu
  is a plain `<details>`; scripts only add the session-date re-check and
  the video player).
- **Packages**: Astro and the two font packages only
  (`@fontsource-variable/eb-garamond`, `@fontsource-variable/nunito-sans`).
  Anything else: ask Jose first and say why. Playwright is used by the
  checks only and is not in `package.json` (installed in the cloud and in
  CI).
- **Public repo.** No patient information, no SOLCA internal documents
  before they're approved for families, no personal phone numbers. Paid
  raw files (fonts, art) can't be committed (`docs/assets.md`, section 9).
  The watercolors came with Richard's kit; their source is TO FILL in
  `CREDITS.md`.
- **The video** (90 MB) never goes in the repo: it's an unlisted YouTube
  video, its ID in `content/equipos-medicos.md` (`video_youtube_id`). The
  player loads nothing from YouTube until someone taps play.

## Commands

- `npm install`, then `npm run dev` while working (http://localhost:4321),
  `npm run build` (into `dist/`), `npm run preview` to see the built site.
- Site check, after a build: `node .github/site-check.cjs` (every page at
  380 px and desktop, JavaScript on and off, links, alt text, draft banner,
  noindex, clinical note, preview tags, image sizes).
- Screenshots of every page: `npm run preview`, then
  `node tools/shots.cjs http://localhost:4321 <out-folder> [scale]`.

## Preview, checks and going live

- **Hosting: Vercel**, free tier, connected to this GitHub repo; production
  is `main`. Address: https://un-camino-de-esperanza.vercel.app (a domain
  like `uncaminodeesperanza.ec` later, if Richard wants one). Project
  `un-camino-de-esperanza` in the `language-services` team. The
  team-named aliases (`...-language-services.vercel.app`) and preview
  links ask for a Vercel login; the main address is public. The site's own address for share links
  and previews comes from Vercel at build time
  (`VERCEL_PROJECT_PRODUCTION_URL`, or `PUBLIC_SITE_URL` if set).
- **Preview.** Every pushed branch gets its own Vercel preview link (Vercel
  asks for a login to open it unless protection is turned off for
  previews: a project setting, Jose's call). Also send Playwright
  screenshots at 380 px first, then 1440 px, plus a short "try this" list.
  UI changes: before and after.
- **Checks.** `.github/workflows/check.yml` ("Site checks") builds and runs
  the site check on every pull request; it must be green before asking
  Jose to push.
- **Into `main`.** A pull request, a phone notification naming the change
  and saying it needs his "push", and buttons ("Push" first). On "Push",
  merge it, check the live site, then one line on how to undo it (Vercel,
  Deployments, the previous one, "Promote to Production").

## Working with Jose

- Plain English, one step at a time; he reviews from his phone.
  Screenshots beat description.
- Before a change that touches more than one page, say what will change
  and wait for his OK.
- After each phase, tell him exactly what to check on his phone.
- Anything he has to paste somewhere (an environment variable, a setting):
  one code block per field, under the field's name and where it goes;
  secrets as `YOUR_VALUE_HERE`.

## Tools

- **Helpers** in `.claude/agents/`: `scout` (Haiku, finding things),
  `test-runner` (Haiku, build and site check, failures only), `builder`
  (Sonnet, exactly specified text edits, never clinical text,
  `revisado_por_solca` or contact details). Check what they report before
  relying on it.
- **Taste skill** (`.claude/skills/taste/`): it asks for the Playwright MCP
  server. In a cloud session use the installed Playwright instead and run
  its `references/extract.js` with `page.evaluate`.
- **Refactor.** `docs/refactor.md`, run when Jose asks for "Refactor:
  CLEANUP.md items ...". `docs/cleanup-audit.md` writes `docs/CLEANUP.md`
  (none yet).
- **Richard's guide** to editing text and dates on GitHub, in Spanish:
  `docs/editar-contenido.md`. Keep it true when the content files change.
