// Draws the site's icons. Run it again after changing any of them:
//   node tools/icons.cjs   (needs npm install first, for the fonts)
//
// - favicon-32.png: the browser tab, from public/favicon.svg (the sun and
//   path mark; some browsers ignore SVG icons). Lettering can't be read at
//   16 to 32 px, so the tab keeps the plain mark.
// - apple-touch-icon.png (180), icono-192.png and icono-512.png: the phone's
//   home screen (iPhone, and Android through manifest.webmanifest). The cover
//   watercolor (content/img/portada.webp, the sun over the river) with the
//   name as on the intro's title screen: "UN CAMINO DE" in Fraunces capitals,
//   "Esperanza" in gold Great Vibes. Square: phones round the corners
//   themselves, and the lettering stays inside Android's round crop.
const { chromium } = require('playwright');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const raiz = path.join(__dirname, '..');
const pub = (n) => path.join(raiz, 'public', n);
const url = (p) => 'file://' + path.join(raiz, p);
const svg = fs.readFileSync(pub('favicon.svg'), 'utf8');

// The painting is 848 x 1264; the icon shows the square from (40, 190),
// 560 px wide: the sun high, the river below it.
const LADO = 1024, X = 40, Y = 190, ANCHO = 560, k = LADO / ANCHO;
const html = `<!doctype html><style>
@font-face{font-family:GV;src:url(${url('node_modules/@fontsource/great-vibes/files/great-vibes-latin-400-normal.woff2')})}
@font-face{font-family:FR;src:url(${url('node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2')});font-weight:100 900}
body{margin:0}
.i{width:${LADO}px;height:${LADO}px;position:relative;overflow:hidden;
  background:url(${url('content/img/portada.webp')}) ${-X * k}px ${-Y * k}px/${848 * k}px auto no-repeat}
.i::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgb(18 50 74/0) 46%,rgb(18 50 74/.5) 62%,rgb(14 40 60/.9) 78%,#0e2a3e 100%)}
.n{position:absolute;left:0;right:0;bottom:120px;z-index:1;display:grid;justify-items:center}
.s{font:620 50px FR;letter-spacing:.3em;text-indent:.3em;color:#FBF7EF;text-shadow:0 2px 12px rgb(0 0 0/.5)}
.g{font:220px/1 GV;margin-top:-6px;padding:0 .12em .1em;background:linear-gradient(100deg,#d48d2a,#f6d39a 30%,#fff3d6 42%,#f0b04a 62%,#e8a33d);
  -webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 4px 14px rgb(8 24 38/.7))}
</style><div class="i"><div class="n"><span class="s">UN CAMINO DE</span><span class="g">Esperanza</span></div></div>`;

(async () => {
  const b = await chromium.launch();

  // The tab icon, from the SVG mark.
  {
    const page = await b.newPage({ viewport: { width: 32, height: 32 } });
    await page.setContent(`<html><body style="margin:0;background:transparent">${svg.replace('<svg ', '<svg width="32" height="32" ')}</body></html>`);
    await page.screenshot({ path: pub('favicon-32.png'), omitBackground: true, clip: { x: 0, y: 0, width: 32, height: 32 } });
    await page.close();
  }

  // The home-screen icons: drawn once at 1024 px, then scaled down by the
  // browser (smoother than drawing small).
  const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'icono-')), 'icono.html');
  fs.writeFileSync(tmp, html);
  const page = await b.newPage({ viewport: { width: LADO, height: LADO } });
  await page.goto('file://' + tmp);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  const grande = (await page.screenshot()).toString('base64');
  for (const [name, size] of [['apple-touch-icon.png', 180], ['icono-192.png', 192], ['icono-512.png', 512]]) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(`<body style="margin:0"><img src="data:image/png;base64,${grande}" style="width:${size}px;height:${size}px;display:block"></body>`);
    await page.waitForTimeout(100);
    await page.screenshot({ path: pub(name), clip: { x: 0, y: 0, width: size, height: size } });
  }
  await b.close();
  fs.rmSync(path.dirname(tmp), { recursive: true, force: true });
  // The 512 px one is about 390 KB in full colour, over the site's 300 KB a
  // file: 256 colours with dithering looks the same and is about 90 KB
  // (needs Python with Pillow).
  execFileSync('python3', ['-I', '-c', `from PIL import Image
p=${JSON.stringify(pub('icono-512.png'))}
Image.open(p).convert('RGB').quantize(colors=256,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.FLOYDSTEINBERG).save(p,optimize=True)`]);
  for (const n of ['favicon-32.png', 'apple-touch-icon.png', 'icono-192.png', 'icono-512.png']) console.log(n, Math.round(fs.statSync(pub(n)).size / 1024) + ' KB');
})();
