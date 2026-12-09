// Site check: runs on every pull request (.github/workflows/check.yml) and
// before asking Jose to push. Reads the built site in dist/ and checks:
//  1. Files and rules, page by page: every link to the site's own pages and
//     files exists; every image has Spanish alt text; pages whose content
//     file says revisado_por_solca: false carry the draft banner AND noindex
//     (and reviewed ones carry neither); clinical pages carry the clinical
//     note; every page has WhatsApp preview tags; no <form> anywhere; the
//     sitemap lists only approved pages.
//  2. Browser: each page opens at 380 px and 1440 px with no script error,
//     no failed request to the site's own files and no sideways scrolling;
//     with JavaScript turned off it still shows its text and the menu opens.
//  3. The home page: the "Ver el video" button is there with JavaScript on
//     and off, and its tap starts Richard's video. The intro opens only by
//     itself, arriving from outside the site: from inside nothing of it
//     downloads; "Saltar" and Esc close it and the focus lands on the video
//     button; its pictures and music exist.
//  4. The posters page: one QR code per poster, and the draft line on
//     every poster whose page is still a draft.
//  5. The review packet (revision): one section per content page and
//     every [PENDIENTE] of content/ shown in it.
//  Every published file (pictures, music, everything) is under 300 KB,
//  except Richard's home-page video (under 10 MB, preload="none").
// The site is served from a subfolder like GitHub Pages does (BASE, default
// /Un-Camino-/; BASE=/ for a custom domain).
// Usage, after npm run build: node .github/site-check.cjs
const fs = require('fs');
const path = require('path');
const http = require('http');

const ROOT = path.resolve(process.env.SITE_ROOT || 'dist');
const CONTENT = path.resolve('content');
const BASE = (process.env.BASE || '/Un-Camino-/').replace(/\/?$/, '/');
const BANNER = 'Borrador: este contenido aún no ha sido revisado por el equipo de SOLCA.';
const CLINICAL = 'Contenido educativo. Siga siempre las indicaciones de su equipo de trasplante de SOLCA.';
const problems = [];

// ---------- which content file feeds which page ----------
const front = (file) => {
  const m = fs.readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---/);
  const get = (k) => (m && (m[1].match(new RegExp(`^${k}:\\s*(\\S+)`, 'm')) || [])[1]) || null;
  return { revisado: get('revisado_por_solca'), clinico: get('clinico') };
};
const pages = new Map(); // url path -> { file, revisado, clinico }
for (const f of fs.readdirSync(CONTENT).filter((f) => f.endsWith('.md'))) {
  const id = f.slice(0, -3);
  pages.set(id === 'inicio' ? BASE : `${BASE}${id}/`, { file: `content/${f}`, ...front(path.join(CONTENT, f)) });
}
for (const f of fs.readdirSync(path.join(CONTENT, 'charlas')).filter((f) => f.endsWith('.md'))) {
  const n = (fs.readFileSync(path.join(CONTENT, 'charlas', f), 'utf8').match(/^numero:\s*(\d+)/m) || [])[1];
  pages.set(`${BASE}charlas/${n}/`, { file: `content/charlas/${f}`, ...front(path.join(CONTENT, 'charlas', f)) });
}
for (const [p, info] of pages) {
  if (!['true', 'false'].includes(info.revisado)) problems.push(`${info.file}: revisado_por_solca must be true or false`);
}

const inside = (urlPath) => urlPath.slice(BASE.length);
const htmlFile = (urlPath) => path.join(ROOT, inside(urlPath), 'index.html');
const resolves = (ref) => {
  const p = '/' + decodeURIComponent(ref.split(/[?#]/)[0]).slice(BASE.length);
  if (!p || p === '/') return fs.existsSync(path.join(ROOT, 'index.html'));
  const direct = path.join(ROOT, p);
  return (fs.existsSync(direct) && fs.statSync(direct).isFile()) || fs.existsSync(path.join(direct, 'index.html'));
};

// ---------- 1. Files and rules ----------
for (const [urlPath, info] of pages) {
  const file = htmlFile(urlPath);
  if (!fs.existsSync(file)) { problems.push(`${urlPath}: page missing (from ${info.file})`); continue; }
  const html = fs.readFileSync(file, 'utf8');
  const tag = urlPath;

  const re = /\b(?:src|href|srcset)\s*=\s*"([^"]+)"/gi;
  let m;
  while ((m = re.exec(html))) {
    for (const part of m[1].split(',').map((s) => s.trim().split(/\s+/)[0])) {
      if (!part || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(part)) continue;
      if (!part.startsWith(BASE)) { problems.push(`${tag}: link outside ${BASE} (breaks on Pages; use ruta()): ${part}`); continue; }
      if (!resolves(part)) problems.push(`${tag}: broken link or missing file ${part}`);
    }
  }
  for (const img of html.match(/<img\b[^>]*>/gi) || []) {
    const alt = (img.match(/\balt="([^"]*)"/) || [])[1];
    if (alt === undefined) problems.push(`${tag}: image without alt: ${img.slice(0, 80)}`);
    // alt="" is allowed only for decorative images inside a link or box that has its own text (the video poster).
    else if (!alt.trim() && !/video/.test(html.slice(Math.max(0, html.indexOf(img) - 300), html.indexOf(img)))) problems.push(`${tag}: empty alt text: ${img.slice(0, 80)}`);
  }
  const noindex = /<meta name="robots" content="noindex"/.test(html);
  const banner = html.includes(BANNER);
  if (info.revisado === 'false' && !(noindex && banner)) problems.push(`${tag}: not reviewed by SOLCA but missing ${noindex ? '' : 'noindex '}${banner ? '' : 'draft banner'}`);
  if (info.revisado === 'true' && (noindex || banner)) problems.push(`${tag}: reviewed by SOLCA but still has ${noindex ? 'noindex ' : ''}${banner ? 'draft banner' : ''}`);
  if (info.clinico === 'true' && !html.includes(CLINICAL)) problems.push(`${tag}: clinical page without the clinical note`);
  for (const p of ['og:title', 'og:description', 'og:image', 'og:url']) {
    if (!html.includes(`property="${p}"`)) problems.push(`${tag}: missing ${p} (WhatsApp preview)`);
  }
  const og = (html.match(/property="og:image" content="([^"]+)"/) || [])[1];
  if (og) {
    const u = new URL(og);
    if (!/\.jpe?g$/i.test(u.pathname)) problems.push(`${tag}: og:image is not a JPEG: ${og}`);
    if (!u.pathname.startsWith(BASE) || !fs.existsSync(path.join(ROOT, u.pathname.slice(BASE.length)))) problems.push(`${tag}: og:image file missing: ${u.pathname}`);
    if (u.protocol !== 'https:') problems.push(`${tag}: og:image is not https: ${og}`);
  }
  if (!/<html lang="es"/.test(html)) problems.push(`${tag}: page language is not es`);
  if (/<form\b/i.test(html)) problems.push(`${tag}: has a form (v1 has no forms)`);
  if (/\[PENDIENTE/.test(html) && !/class="pendiente"/.test(html)) problems.push(`${tag}: [PENDIENTE] text not marked as a placeholder`);
}
// The posters page: one QR code per sheet (the home page and each talk),
// and each sheet whose page is still a draft says so on the sheet itself.
{
  const f = path.join(ROOT, 'imprimir', 'index.html');
  if (fs.existsSync(f)) {
    const html = fs.readFileSync(f, 'utf8');
    const hojas = html.split(/<article class="hoja"/).slice(1);
    const esCharla = (p) => /charlas\/\d+\/$/.test(p);
    const charlas = [...pages.keys()].filter(esCharla).length;
    if (hojas.length !== charlas + 1) problems.push(`imprimir: ${hojas.length} posters, expected ${charlas + 1} (the site and each talk)`);
    hojas.forEach((h, i) => { if (!/class="qr"[^>]*>\s*<svg/.test(h)) problems.push(`imprimir: poster ${i + 1} has no QR code`); });
    const drafts = [pages.get(BASE), ...[...pages].filter(([p]) => esCharla(p)).map(([, v]) => v)].filter((v) => v && v.revisado === 'false').length;
    const marked = hojas.filter((h) => h.includes(BANNER)).length;
    if (marked !== drafts) problems.push(`imprimir: ${marked} posters carry the draft line, but ${drafts} of their pages are drafts`);
  }
}
// The review packet for SOLCA: one section per content page (all but the
// packet itself), and every [PENDIENTE] in content/ shown in it.
{
  const f = path.join(ROOT, 'revision', 'index.html');
  if (fs.existsSync(f)) {
    const html = fs.readFileSync(f, 'utf8');
    const fichas = (html.match(/<article class="ficha"/g) || []).length;
    if (fichas !== pages.size - 1) problems.push(`revision: ${fichas} sections, expected ${pages.size - 1} (one per content page)`);
    // Notes for Richard in a file's header (lines starting with #) are not content.
    const sinNotas = (t) => t.replace(/^---\n[\s\S]*?\n---/, (c) => c.replace(/^\s*#.*$/gm, ''));
    const pendientes = [...pages.values()].reduce((n, v) => n + sinNotas(fs.readFileSync(v.file, 'utf8')).split('[PENDIENTE').length - 1, 0);
    const mostrados = html.split('[PENDIENTE').length - 1;
    if (mostrados !== pendientes) problems.push(`revision: shows ${mostrados} pending items, but content/ has ${pendientes}`);
  }
}
// Calendar files (one per session date, none while sesiones.md is empty):
// the format phones expect, and an end after the start.
{
  const dir = path.join(ROOT, 'calendario');
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.ics')) : []) {
    const raw = fs.readFileSync(path.join(dir, f), 'utf8');
    if (/[^\r]\n/.test(raw)) problems.push(`calendario/${f}: line ends must be CRLF`);
    if (raw.split('\r\n').some((l) => Buffer.byteLength(l) > 75)) problems.push(`calendario/${f}: a line is longer than 75 bytes`);
    const t = (k) => (raw.match(new RegExp(`^${k}:(\\d{8}T\\d{6}Z)`, 'm')) || [])[1];
    if (!t('DTSTART') || !t('DTEND') || t('DTEND') <= t('DTSTART')) problems.push(`calendario/${f}: needs a start and a later end`);
  }
}
const VIDEO_RICHARD = 'videos/richard.mp4';
const big = [];
const walk = (d) => fs.readdirSync(d).forEach((f) => {
  const p = path.join(d, f);
  if (fs.statSync(p).isDirectory()) return walk(p);
  const rel = path.relative(ROOT, p).split(path.sep).join('/');
  // The one exception: Richard's video on the home page, which downloads
  // only when someone taps play (checked below). Still capped at 10 MB.
  const limit = rel === VIDEO_RICHARD ? 10 * 1024 * 1024 : 300 * 1024;
  if (fs.statSync(p).size > limit) big.push(`${rel} ${(fs.statSync(p).size / 1024).toFixed(0)} KB (limit ${limit / 1024} KB)`);
});
walk(ROOT);
big.forEach((b) => problems.push(`file too big: ${b}`));
{
  const home = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const tagVideo = (home.match(/<video\b[^>]*>/) || [''])[0];
  if (!fs.existsSync(path.join(ROOT, VIDEO_RICHARD))) problems.push(`home: ${VIDEO_RICHARD} missing`);
  else if (!/preload="none"/.test(tagVideo)) problems.push('home: Richard\'s video must have preload="none" (it may download only on tap)');
}

// The intro's pictures and music are named in data- attributes (they load
// only on tap), so the link check above doesn't see them: check them here.
{
  const home = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const files = [...home.matchAll(/data-(?:chica|grande|musica|clip)="([^"]+)"/g)].map((m) => m[1]);
  if (files.length < 17) problems.push(`home: the intro names ${files.length} files (expected 6 pictures twice, 4 clips and the music)`);
  for (const u of files) {
    if (!u.startsWith(BASE)) problems.push(`home: intro file outside ${BASE}: ${u}`);
    else if (!fs.existsSync(path.join(ROOT, u.slice(BASE.length)))) problems.push(`home: intro file missing: ${u}`);
  }
}

// The 404 page: GitHub Pages shows it at any missing address, so every link
// in it must be absolute inside the site, and it has no canonical link.
const p404 = path.join(ROOT, '404.html');
if (!fs.existsSync(p404)) problems.push('404.html missing');
else {
  const html = fs.readFileSync(p404, 'utf8');
  if (/rel="canonical"/.test(html)) problems.push('404.html: has a canonical link (it has no address of its own)');
  if (!/<meta name="robots" content="noindex"/.test(html)) problems.push('404.html: missing noindex');
  for (const [, ref] of html.matchAll(/\b(?:src|href)\s*=\s*"([^"]+)"/gi)) {
    if (/^(?:[a-z][a-z0-9+.-]*:|#)/i.test(ref)) continue;
    if (!ref.startsWith(BASE)) problems.push(`404.html: link outside ${BASE} (breaks at nested missing addresses): ${ref}`);
    else if (!resolves(ref)) problems.push(`404.html: broken link ${ref}`);
  }
}

// The sitemap lists only pages SOLCA approved (drafts carry noindex), and
// each of them exists.
const mapa = path.join(ROOT, 'sitemap.xml');
if (!fs.existsSync(mapa)) problems.push('sitemap.xml missing');
else for (const [, loc] of fs.readFileSync(mapa, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const info = pages.get(new URL(loc).pathname);
  if (!info) problems.push(`sitemap lists a page that doesn't exist: ${loc}`);
  else if (info.revisado !== 'true') problems.push(`sitemap lists a draft page (noindex): ${loc}`);
}

// ---------- 2. Browser ----------
let chromium;
try { ({ chromium } = require('playwright')); } catch { console.log('(Playwright not installed: browser part skipped)'); }

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain', '.m4a': 'audio/mp4', '.mp4': 'video/mp4', '.json': 'application/json', '.ics': 'text/calendar; charset=utf-8' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  if (!u.startsWith(BASE)) { res.writeHead(404); return res.end(); }
  let p = path.join(ROOT, u.slice(BASE.length));
  if (!p.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
  if (!fs.existsSync(p)) { res.writeHead(404, { 'Content-Type': 'text/html' }); return fs.createReadStream(path.join(ROOT, '404.html')).pipe(res); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(p).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});

// In the page: is a picture really on screen (shown, and with something in it)?
const seen = () => [...document.querySelectorAll('[data-intro] .intro-plano')].some((p) => {
  if (+getComputedStyle(p).opacity <= 0.5) return false;
  const e = p.classList.contains('con-clip') ? p.querySelector('video') : p.querySelector('img.intro-cuadro');
  return !!e && (e.tagName === 'VIDEO' ? e.readyState >= 2 : e.complete && e.naturalWidth > 0);
});
(async () => {
  if (chromium) {
    await new Promise((r) => server.listen(0, '127.0.0.1', r));
    const origin = `http://127.0.0.1:${server.address().port}`;
    const browser = await chromium.launch();
    for (const vp of [{ name: '380px', width: 380, height: 800 }, { name: 'desktop', width: 1440, height: 900 }]) {
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await ctx.newPage();
      let where = '';
      page.on('pageerror', (e) => problems.push(`${where}: script error: ${String(e.message || e).split('\n')[0]}`));
      page.on('response', (r) => { if (r.url().startsWith(origin) && r.status() >= 400) problems.push(`${where}: ${r.status()} ${r.url().slice(origin.length)}`); });
      for (const urlPath of pages.keys()) {
        where = `${urlPath} (${vp.name})`;
        try {
          await page.goto(origin + urlPath, { waitUntil: 'load', timeout: 30000 });
          const wide = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
          if (wide > 1) problems.push(`${where}: scrolls sideways by ${wide}px`);
          const small = await page.evaluate(() => [...document.querySelectorAll('main p, main li')]
            .filter((e) => e.offsetParent && parseFloat(getComputedStyle(e).fontSize) < 16).length);
          if (small) problems.push(`${where}: ${small} text block(s) under 16px`);
        } catch (e) { problems.push(`${where}: did not load: ${e.message.split('\n')[0]}`); }
      }
      await ctx.close();
    }
    // JavaScript off: the text is there and the phone menu still opens.
    const ctx = await browser.newContext({ viewport: { width: 380, height: 800 }, javaScriptEnabled: false });
    const page = await ctx.newPage();
    for (const urlPath of pages.keys()) {
      await page.goto(origin + urlPath, { waitUntil: 'load' });
      const h1 = await page.locator('main h1').first().isVisible().catch(() => false);
      if (!h1) problems.push(`${urlPath} (no JavaScript): title not visible`);
    }
    await page.goto(origin + BASE);
    await page.locator('.nav-movil summary').click();
    if (!(await page.locator(`.nav-movil a[href="${BASE}contacto/"]`).isVisible())) problems.push('menu does not open without JavaScript');
    {
      const ver = page.locator('.ver-video');
      if (!(await ver.isVisible())) problems.push('home (no JavaScript): the "Ver el video" button is not visible');
      else {
        await ver.click();
        await page.waitForTimeout(300);
        const enPantalla = await page.evaluate(() => { const r = document.querySelector('#video-programa')?.getBoundingClientRect(); return !!r && r.top < innerHeight && r.bottom > 0; });
        if (!enPantalla) problems.push('home (no JavaScript): "Ver el video" does not bring the video on screen');
      }
    }
    await ctx.close();

    // The home page, JavaScript on, phone size, arriving from inside the site:
    // the intro stays closed and nothing of it downloads.
    const desde = origin + BASE + 'charlas/';
    {
      const ctx = await browser.newContext({ viewport: { width: 380, height: 800 } });
      const page = await ctx.newPage();
      const asked = [];
      page.on('request', (r) => asked.push(r.url()));
      page.on('pageerror', (e) => problems.push(`home intro: script error: ${String(e.message || e).split('\n')[0]}`));
      await page.goto(origin + BASE, { waitUntil: 'load', referer: desde });
      await page.waitForTimeout(500);
      const intro = await page.evaluate(() => [...document.querySelectorAll('[data-intro] [data-chica], [data-intro] [data-grande], [data-intro] [data-clip]')]
        .flatMap((e) => [e.dataset.chica, e.dataset.grande, e.dataset.clip]).filter(Boolean).concat(document.querySelector('[data-intro]')?.dataset.musica || ''));
      // The last picture is the home painting itself: the page loads it anyway.
      const hero = await page.evaluate(() => [...document.querySelectorAll('.portada img')].map((i) => i.currentSrc));
      const early = asked.filter((u) => intro.some((f) => f && u.endsWith(f)) && !hero.includes(u));
      if (early.length) problems.push(`home: the intro downloads before the tap: ${early.map((u) => u.slice(origin.length)).join(', ')}`);
      if (await page.evaluate(() => document.querySelector('[data-intro]')?.open)) problems.push('home: arriving from inside the site, the intro opens');
      // "Ver el video": big enough to tap, and the tap starts Richard's video.
      const boton = page.locator('.ver-video');
      if (!(await boton.isVisible())) problems.push('home: the "Ver el video" button is not visible');
      else {
        const box = await boton.boundingBox();
        if (box && box.height < 48) problems.push(`home: the "Ver el video" button is ${box.height}px tall (48 minimum)`);
        if (asked.some((u) => u.endsWith('/videos/richard.mp4'))) problems.push('home: Richard\'s video downloads before the tap');
        await boton.click();
        await page.waitForTimeout(1500);
        const estado = await page.evaluate(() => { const v = document.querySelector('#video-programa'); const r = v?.getBoundingClientRect(); return { suena: !!v && !v.paused, visible: !!r && r.top < innerHeight && r.bottom > 0 }; });
        if (!estado.visible) problems.push('home: "Ver el video" does not bring the video on screen');
        // Started: it plays, or (a test browser without the video's codec) it was asked for.
        if (!estado.suena && !asked.some((u) => u.endsWith('/videos/richard.mp4'))) problems.push('home: "Ver el video" does not start the video');
      }
      await ctx.close();
    }
    // Arriving from outside the site (a WhatsApp link): the title screen
    // opens by itself; "Saltar" closes it onto the home page; a reload
    // doesn't open it again.
    {
      const ctx = await browser.newContext({ viewport: { width: 380, height: 800 } });
      const page = await ctx.newPage();
      page.on('pageerror', (e) => problems.push(`home intro (arriving): script error: ${String(e.message || e).split('\n')[0]}`));
      await page.goto(origin + BASE, { waitUntil: 'load', referer: 'https://wa.me/' });
      const open = await page.waitForFunction(() => document.querySelector('[data-intro]')?.open, null, { timeout: 5000 }).then(() => true, () => false);
      if (!open) problems.push('home: arriving from outside the site, the intro does not open by itself');
      else {
        const saltar = page.locator('[data-intro] [data-saltar]');
        if (!(await saltar.isVisible())) problems.push('home intro (arriving): "Saltar" not visible on the title screen');
        await saltar.click();
        await page.waitForTimeout(400);
        if (await page.evaluate(() => document.querySelector('[data-intro]')?.open)) problems.push('home intro (arriving): "Saltar" does not close it');
        if (!(await page.evaluate(() => document.activeElement?.classList.contains('ver-video')))) problems.push('home intro (arriving): after "Saltar" the focus is not on "Ver el video"');
        if (await page.evaluate(() => history.state && history.state.intro)) problems.push('home intro: closing it leaves its entry in the history (Back would do nothing)');
        await page.reload({ waitUntil: 'load' });
        await page.waitForTimeout(800);
        if (await page.evaluate(() => document.querySelector('[data-intro]')?.open)) problems.push('home intro: a reload opens it again');
      }
      await ctx.close();
    }
    // Arriving from outside again: the title screen lets you in, the film
    // shows "Saltar" and the sound button, and Esc closes it.
    {
      const ctx = await browser.newContext({ viewport: { width: 380, height: 800 } });
      const page = await ctx.newPage();
      await page.goto(origin + BASE, { waitUntil: 'load', referer: 'https://wa.me/' });
      const entra = page.locator('[data-intro] [data-entrar="musica"]');
      const ver = await entra.waitFor({ state: 'visible', timeout: 8000 }).then(() => true, () => false);
      if (!ver) problems.push('home intro: the title screen never shows "Comenzar con música"');
      else {
        await entra.click();
        await page.waitForTimeout(1500);
        if (!(await page.locator('[data-intro] [data-saltar]').isVisible())) problems.push('home intro: "Saltar" not visible');
        if (!(await page.locator('[data-intro] [data-sonido]').isVisible())) problems.push('home intro: the sound button is not visible');
        await page.keyboard.press('Escape');
        await page.waitForTimeout(400);
        if (await page.evaluate(() => document.querySelector('[data-intro]')?.open)) problems.push('home intro: Esc does not close it');
      }
      await ctx.close();
    }
    // The intro on slow mobile data: the music never arrives. The pictures
    // must still play (silently), never a blank screen.
    {
      const ctx = await browser.newContext({ viewport: { width: 380, height: 800 } });
      const page = await ctx.newPage();
      await page.route('**/*.m4a', () => {}); // never answers
      await page.goto(origin + BASE, { waitUntil: 'load', referer: 'https://wa.me/' });
      await page.locator('[data-intro] [data-entrar="musica"]').click({ timeout: 8000 }).catch(() => problems.push('home intro: with the music stuck, the title screen never lets you in'));
      await page.waitForTimeout(4000);
      if (!(await page.evaluate(seen))) problems.push('home intro: with the music stuck downloading, the intro shows no picture 4 s after going in');
      await ctx.close();
    }
    // The intro when the phone refuses to play the clips (an iPhone in Low
    // Power Mode): each picture still shows, as its painting.
    {
      const ctx = await browser.newContext({ viewport: { width: 380, height: 800 } });
      const page = await ctx.newPage();
      await page.addInitScript(() => {
        const play = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = function () { return this.tagName === 'VIDEO' ? Promise.reject(new DOMException('no', 'NotAllowedError')) : play.call(this); };
      });
      await page.goto(origin + BASE, { waitUntil: 'load', referer: 'https://wa.me/' });
      await page.locator('[data-intro] [data-entrar="silencio"]').click({ timeout: 8000 }).catch(() => {});
      for (const at of [3, 7.5, 12, 16.5]) {
        await page.waitForTimeout(at === 3 ? 3000 : 4500);
        if (!(await page.evaluate(seen))) problems.push(`home intro: with clips refused, nothing shows at about ${at} s`);
      }
      await ctx.close();
    }
    await browser.close();
    server.close();
  }
  const unique = [...new Set(problems)];
  if (unique.length) {
    console.log(`Site check found ${unique.length} problem(s):`);
    unique.forEach((p) => console.log('  - ' + p));
    process.exit(1);
  }
  console.log(`Site check passed: ${pages.size} pages${chromium ? ', 380px and desktop, JavaScript on and off, the home intro' : ''}; links, alt text, draft banner, noindex, clinical note, preview tags and file sizes all in place.`);
})().catch((e) => { console.error(e); process.exit(1); });
