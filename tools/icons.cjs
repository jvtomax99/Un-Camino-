// Draws public/favicon-32.png and public/apple-touch-icon.png from
// public/favicon.svg (iPhones and some browsers ignore SVG icons). Run it
// again after changing favicon.svg: node tools/icons.cjs
const { chromium } = require('playwright');
const fs = require('fs');
const svg = fs.readFileSync(require('path').join(__dirname, '../public/favicon.svg'), 'utf8');
(async () => {
  const b = await chromium.launch();
  for (const [name, size, full] of [['favicon-32.png', 32, false], ['apple-touch-icon.png', 180, true]]) {
    const page = await b.newPage({ viewport: { width: size, height: size } });
    // apple-touch-icon: iOS rounds the corners itself, so fill the square (no transparent corners).
    const s = full ? svg.replace('rx="14"', 'rx="0"') : svg;
    await page.setContent(`<html><body style="margin:0;background:transparent">${s.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`);
    await page.screenshot({ path: require('path').join(__dirname, '../public', name), omitBackground: !full, clip: { x: 0, y: 0, width: size, height: size } });
    await page.close();
  }
  await b.close();
})();
