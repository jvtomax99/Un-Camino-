# Un Camino de Esperanza: web app build guide

This guide is for building Richard's project as a website with Claude Code. Read it once yourself, then hand the whole folder to Claude Code and follow the phases at the bottom. Each phase has a prompt you can paste.

---

## 1. The plan

**What it does.** A Spanish, mobile-first website for families of transplant patients in Guayaquil. It explains the transplant journey in six stages, gives each of the five talks its own page, lists upcoming session dates, offers the printed handouts as downloads, and has one page for SOLCA and other medical teams that explains the program (with the narrated video).

**Who it's for.**
1. Families and caregivers of SOLCA transplant patients, mostly on a phone, often on mobile data, many of whom will receive the link by WhatsApp.
2. SOLCA staff and other medical teams deciding whether to work with Richard.
3. Richard himself, who needs to update dates and text without calling you.

**What v1 will NOT do.**
- No accounts, logins or sign-ups.
- No forms that collect anything about a patient's health. Contact is a WhatsApp button and an email link only. This keeps you out of medical-privacy problems entirely.
- No chatbot, no symptom checker, no "ask a question" box. Clinical questions always go to the SOLCA team.
- No clinical advice of Richard's own. Hygiene, diet and warning-sign content stays marked as a draft until SOLCA reviews it (see section 4).
- No Hackensack logo, and no wording that suggests Hackensack backs the project.
- No English version yet (one language done well first).
- No payments or donations (that comes with the foundation, much later).

---

## 2. How similar sites do it, and where this one can be better

**NMDP (Be The Match) Patient Support Center.** The biggest US resource. It has Spanish-language materials, bilingual navigators and social workers, and education in multiple formats. Its strength is depth and phone support. Its weakness for Richard's audience: it is built around the US system, US phone numbers and long PDFs.

**Mayo Clinic Connect, "Caregivers for BMT" transplant journey.** Walks through the transplant step by step (evaluation, conditioning and so on), saying what to expect and the caregiver's role at each step, with a packing list and infection-prevention notes. This stage-by-stage, "here's your job as the caregiver" structure is the best model to copy.

**BMT InfoNet.** Strong on caregivers. Its Caring Connections program pairs a caregiver with someone who has been through it. Good model for a later version (peer support), too much for v1.

**Where Un Camino de Esperanza can be better:**
1. **Local.** SOLCA's own protocols, SOLCA's phone numbers, Guayaquil session dates. None of the big sites can do that.
2. **Short and visual.** One idea per screen, watercolor illustrations, plain Spanish written for Ecuadorian families, not translated from English.
3. **Built for WhatsApp and cheap phones.** Every page loads fast on mobile data, shares cleanly as a WhatsApp link with a preview image, and the alert card works offline (v2).
4. **Tied to real sessions.** The site supports in-person talks instead of replacing them: each talk page says when the next session is.

---

## 3. What's in this kit

```
un-camino-webapp-kit/
  BUILD_GUIDE.md          this file
  CLAUDE.md               rules for Claude Code in this project (keep it in the repo root)
  content/                all site text, in Spanish, one Markdown file per page
    inicio.md
    programa.md
    recorrido.md
    charlas/charla-1.md ... charla-5.md
    materiales.md
    sesiones.md
    equipos-medicos.md
    sobre-richard.md
    limites.md
  public/img/             the 10 watercolor illustrations, web-sized (WebP)
```

Not included, on purpose:
- **The video** (90 MB, too big for a code repo). Upload it to YouTube as "Unlisted" and give Claude Code the video ID.
- **The handout PDFs.** They don't exist yet. The Materiales page shows "Disponible pronto" until Richard has SOLCA-approved versions.

The look comes from the deck: navy `#12324A`, cream `#FBF7EF`, sand `#F3EADB`, gold `#E8A33D`, teal `#2E7D8C`, coral `#D9644A`, purple `#7A5BA6`. Headings in EB Garamond, body text in Nunito Sans.

---

## 4. The one rule that matters most: draft until SOLCA approves

Every content file has a line at the top like this:

```
revisado_por_solca: false
```

While it is `false`, the site must:
- show a visible banner on that page: "Borrador: este contenido aún no ha sido revisado por el equipo de SOLCA."
- tell search engines not to index the page.

When SOLCA approves a page, Richard (or you) changes it to `true` and the banner disappears. This lets you build and share the site for feedback now without publishing unreviewed medical guidance as if it were final.

Every page with clinical content also shows a fixed footer note: "Contenido educativo. Siga siempre las indicaciones de su equipo de trasplante de SOLCA."

---

## 5. Tech choices (already decided, so Claude Code doesn't wander)

- **Astro**, static site. Pages are built from the Markdown files in `content/`, which means Richard can edit text without touching code. It produces plain, fast HTML, which suits mobile data.
- **No database, no backend.** Session dates live in `content/sesiones.md`.
- **Plain CSS** with the palette above. Fonts installed with npm (`@fontsource-variable/eb-garamond` and `@fontsource-variable/nunito-sans`) so they don't depend on Google's servers.
- **Hosting on Vercel**, free tier, connected to a GitHub repo. Every push updates the site.
- **Domain later.** Start with the free `*.vercel.app` address.

---

## 6. Before you start (Windows)

1. **Make the project folder outside OneDrive.** OneDrive tries to sync thousands of tiny files in `node_modules` and slows everything down or breaks installs. Use `C:\dev\un-camino` instead of your Desktop.
2. Copy this whole kit into that folder.
3. Have Node.js installed (LTS version). Check in a terminal with `node -v`.
4. Have a GitHub account and a Vercel account (you can sign into Vercel with GitHub).
5. Open a terminal in `C:\dev\un-camino` and start Claude Code there.

---

## 7. Build phases (paste one prompt at a time)

Wait for each phase to finish and check it in the browser before moving on. If something looks wrong, describe what you see, not how to fix it.

### Phase 1: Set up the project

> Read CLAUDE.md and BUILD_GUIDE.md first. Then set up an Astro project in this folder using the content in /content and the images in /public/img. Don't build any pages yet. Show me the folder structure you created and how I start the local preview.

**Check:** you can run the preview command and see a blank Astro page at `localhost`.

### Phase 2: Layout and look

> Build the shared layout: a header with the project name and a simple menu (Inicio, El programa, Charlas, Sesiones, Materiales, Para equipos médicos, Contacto), and a footer. Use the colors and fonts from section 3 of BUILD_GUIDE.md. Mobile first: design for a 380px-wide phone, then make it work on desktop. Add the draft banner and the clinical footer note from section 4 as reusable pieces.

**Check:** on your phone-sized browser window, the menu works, text is big enough to read without zooming, nothing runs off the side.

### Phase 3: Pages from the content files

> Build every page from the Markdown files in /content, one page per file, with its illustration where the file names one. The Charlas section is an overview page plus one page per talk. Respect revisado_por_solca exactly as section 4 of BUILD_GUIDE.md says.

**Check:** every page exists, every clinical page shows the draft banner, images load.

### Phase 4: Journey diagram and sessions

> On the Recorrido page, build the six-stage transplant timeline as a responsive graphic: horizontal on desktop, vertical on phones. Each stage links to the talk that covers it. On the Sesiones page and on each talk page, show the next session for that talk from content/sesiones.md, or "Próximamente" if there is none.

**Check:** the timeline reads top to bottom on a phone, and changing a date in `sesiones.md` changes the site.

### Phase 5: Sharing and contact

> Add WhatsApp sharing: every page gets a "Compartir por WhatsApp" button, and every page has proper preview tags so a WhatsApp link shows the title, a short description and the illustration. The Contacto section has only a WhatsApp button and an email link, using placeholders I will fill in. No contact forms.

**Check:** paste a page link into WhatsApp (to yourself) after deploying in phase 7 and confirm the preview looks right.

### Phase 6: Medical teams page and video

> Build the Para equipos médicos page from content/equipos-medicos.md, with the YouTube video embedded using this ID: [PASTE ID]. Load the video only when someone taps play, so the page stays fast on mobile data.

### Phase 7: Check and deploy

> Before we deploy: check every page on a 380px screen and on desktop, check that all images have Spanish alt text, that color contrast passes, that pages with revisado_por_solca: false are noindex, and that the site works with JavaScript turned off. Fix what you find and list what you changed. Then walk me through putting this on GitHub and deploying to Vercel, one step at a time.

**Check:** the live `vercel.app` link opens on your actual phone over mobile data, quickly.

---

## 8. Things only Richard can provide (get these before launch)

- [ ] His WhatsApp number and the email he wants public
- [ ] Two or three lines on what he actually does on the unit (for Sobre Richard)
- [ ] Whether the talks are free for families
- [ ] Session dates, once SOLCA agrees
- [ ] SOLCA's approved clinical content, warning signs and the unit's phone number
- [ ] An answer from HMH HR on outside projects and using the hospital's name
- [ ] A domain name, if he wants one (for example `uncaminodeesperanza.ec`)

---

## 9. Version 2 ideas (not now)

- Alert card that works offline and can be saved to the phone's home screen
- Downloadable, SOLCA-approved PDF handouts
- Short videos per talk, using the same voice and illustrations
- Peer connection between caregivers, modeled on BMT InfoNet's program, once there are enough families
- English version for donors and supporters
