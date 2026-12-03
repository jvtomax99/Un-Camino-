// A frame-perfect video of the home page's intro, for previews: the intro is
// stepped 1/30 s at a time (every browser animation, clip and the landing are
// set to that moment) and each frame is photographed, so the result shows
// what a phone that keeps up would show, whatever the speed of this machine.
// A live screen recording from a test browser stutters; this doesn't.
//
// Usage: npm run preview (in another terminal), then
//   node tools/intro-video.cjs http://localhost:4321/Un-Camino-/ out.mp4 [width] [height] [scale]
// Needs ffmpeg. The music is added from public/sonidos/.
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const [url, out, W = '380', H = '800', SCALE = '2'] = process.argv.slice(2);
if (!url || !out) { console.error('usage: node tools/intro-video.cjs <url> <out.mp4> [w] [h] [scale]'); process.exit(1); }
const FPS = 30, TITULO = 4.2, FIN = 31.9, DESPUES = 1.2;
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'intro-'));
const musica = path.join(__dirname, '..', 'public', 'sonidos', 'introduccion-2.m4a');

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +W, height: +H }, deviceScaleFactor: +SCALE });
  await p.goto(url, { waitUntil: 'load', referer: url + 'charlas/' }); // from inside: no self-opening
  await p.waitForTimeout(600);
  await p.click('.comenzar');
  await p.waitForSelector('[data-entrar="musica"]', { state: 'visible', timeout: 15000 });
  await p.waitForTimeout(1500); // the first clips have arrived
  let n = 0;
  const foto = async () => { await p.screenshot({ path: path.join(dir, `f${String(n++).padStart(5, '0')}.png`) }); };

  // The title screen: its own animations, stepped; the buttons after 3.2 s.
  await p.evaluate(() => {
    window.__vistas = new Map();
    document.getAnimations().forEach((a) => { a.pause(); window.__vistas.set(a, 0); });
  });
  for (let f = 0; f < TITULO * FPS; f++) {
    const T = f / FPS;
    await p.evaluate((T) => {
      document.getAnimations().forEach((a) => { if (!window.__vistas.has(a)) window.__vistas.set(a, T); a.pause(); a.currentTime = (T - window.__vistas.get(a)) * 1000; });
      document.querySelector('.titulo-entrar').hidden = T < 3.2;
      document.querySelector('.intro').classList.toggle('listo', T >= 3.2);
    }, T);
    await foto();
  }

  // The film: the intro's clock is set by hand (window.__introT); every
  // animation is set to its own moment, and each clip to where it would be.
  // Every animation gets its birth on the film's clock: the title's ones
  // began TITULO seconds before the film; new ones at the moment first seen.
  await p.evaluate((TITULO) => {
    window.__introT = 0;
    window.__vistas.forEach((nacio, a) => window.__vistas.set(a, nacio - TITULO));
  }, TITULO);
  await p.click('[data-entrar="silencio"]');
  for (let f = 0; f <= (FIN + DESPUES) * FPS; f++) {
    const t = f / FPS;
    await p.evaluate(async (t) => {
      window.__introT = t;
      const intro = document.querySelector('.intro');
      // let the script's own checks (clips, the landing, the end) see this moment
      await new Promise((r) => setTimeout(r, 120));
      document.getAnimations().forEach((a) => {
        if (!window.__vistas.has(a)) window.__vistas.set(a, t);
        a.pause();
        a.currentTime = (t - window.__vistas.get(a)) * 1000;
      });
      const esperas = [];
      document.querySelectorAll('.intro-plano.con-clip video').forEach((v) => {
        const j = +v.dataset.n, desde = j === 0 ? 0 : j * 4.5 - 0.8 - 0.35;
        v.pause();
        const at = Math.max(0, Math.min(v.duration || 0, t - desde));
        if (Math.abs(v.currentTime - at) > 0.001) { esperas.push(new Promise((r) => v.addEventListener('seeked', r, { once: true }))); v.currentTime = at; }
      });
      await Promise.all(esperas);
      return intro.open;
    }, t);
    await foto();
  }
  await b.close();

  // Frames to video, with the music from the moment the film starts.
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(FPS), '-i', path.join(dir, 'f%05d.png'),
    '-itsoffset', String(TITULO), '-i', musica, '-map', '0:v', '-map', '1:a', '-af', 'apad', '-shortest',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-preset', 'veryfast', '-c:a', 'aac', '-b:a', '128k', out]);
  fs.rmSync(dir, { recursive: true, force: true });
  console.log(`${out}: ${n} frames, ${(n / FPS).toFixed(1)} s`);
})().catch((e) => { console.error(e); process.exit(1); });
