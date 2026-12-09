// Screenshots of every page at phone (380 px) and desktop (1440 px) width.
// Usage: node tools/shots.cjs <base-url> <out-folder> [scale]
// e.g.   node tools/shots.cjs http://localhost:4321/Un-Camino-/ /tmp/shots 1
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const base = (process.argv[2] || 'http://localhost:4321/Un-Camino-/').replace(/\/?$/, '/');
const out = process.argv[3] || 'shots';
const scale = Number(process.argv[4] || 1);
const PAGES = ['', 'programa/', 'recorrido/', 'charlas/', 'charlas/1/', 'charlas/2/', 'charlas/3/',
  'charlas/4/', 'charlas/5/', 'sesiones/', 'materiales/', 'equipos-medicos/', 'contacto/',
  'sobre-richard/', 'limites/', 'preguntas/', 'imprimir/', 'preguntas-frecuentes/', 'glosario/', 'revision/'];
const SIZES = [{ name: 'phone', width: 380, height: 800 }, { name: 'desktop', width: 1440, height: 900 }];
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  for (const s of SIZES) {
    const ctx = await browser.newContext({ viewport: { width: s.width, height: s.height }, deviceScaleFactor: scale });
    const page = await ctx.newPage();
    for (const p of PAGES) {
      await page.goto(base + p, { waitUntil: 'networkidle', referer: base + 'charlas/' }); // from inside: the home intro stays closed
      const name = (p === '' ? 'inicio' : p.replace(/\/$/, '').replace(/\//g, '-')) + `-${s.name}.png`;
      await page.screenshot({ path: path.join(out, name), fullPage: true });
    }
    await ctx.close();
  }
  await browser.close();
  console.log(`Saved ${PAGES.length * SIZES.length} screenshots in ${out}`);
})().catch((e) => { console.error(e); process.exit(1); });
