const { webkit } = require('playwright');
const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const OUT = path.join(DIR, 'frames');
const TOTAL = 630;
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const b = await webkit.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  const url = 'file:///' + path.join(DIR, 'video.html').replace(/\\/g, '/');
  await p.goto(url, { waitUntil: 'load' });
  // wait for all images + fonts
  await p.waitForFunction(() => {
    return document.fonts && document.fonts.ready &&
      Array.from(document.images).every(im => im.complete && im.naturalWidth > 0);
  });
  await p.waitForTimeout(300);

  const range = process.argv[2];
  let lo = 0, hi = TOTAL - 1;
  if (range) {
    const parts = range.split('-').map(Number);
    lo = parts[0]; hi = parts[1] !== undefined ? Math.min(TOTAL - 1, parts[1]) : TOTAL - 1;
  }

  for (let f = lo; f <= hi; f++) {
    await p.evaluate(fn => window.setT(fn), f);
    const name = path.join(OUT, `frame_${String(f).padStart(4, '0')}.png`);
    await p.screenshot({ path: name, type: 'png', animations: 'disabled' });
    if ((f - lo) % 40 === 0) process.stdout.write(`\rframe ${f}/${TOTAL}`);
  }
  await b.close();
  console.log(`\ndone ${lo}..${hi}`);
})().catch(e => { console.error(e); process.exit(1); });
