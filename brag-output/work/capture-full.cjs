const { webkit } = require('playwright');
const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const OUT = path.join(DIR, 'frames');
const TOTAL = 630;
const PAGES = 4;
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(path.join(DIR, 'stills'), { recursive: true });

const url = 'file:///' + path.join(DIR, 'video.html').replace(/\\/g, '/');

(async () => {
  const b = await webkit.launch();
  const contexts = [];
  for (let i = 0; i < PAGES; i++) contexts.push(await b.newContext({ viewport: { width: 1920, height: 1080 } }));

  const workers = await Promise.all(contexts.map(async (ctx, idx) => {
    const p = await ctx.newPage();
    await p.goto(url, { waitUntil: 'load' });
    await p.waitForFunction(() =>
      document.fonts && document.fonts.ready &&
      Array.from(document.images).every(im => im.complete && im.naturalWidth > 0));
    await p.waitForTimeout(250);
    let done = 0;
    for (let f = idx; f < TOTAL; f += PAGES) {
      await p.evaluate(fn => window.setT(fn), f);
      await p.screenshot({ path: path.join(OUT, `frame_${String(f).padStart(4, '0')}.png`), type: 'png', animations: 'disabled' });
      if (++done % 30 === 0) process.stdout.write(`\r[${idx}] ${f}/${TOTAL}   `);
    }
    return p;
  }));

  await b.close();
  console.log(`\nall frames done`);

  // key stills for inspection (scene settles + mid-transitions)
  const key = [0, 60, 69, 75, 108, 213, 219, 255, 300, 357, 363, 390, 420, 495, 504, 540, 580, 627];
  for (const f of key) fs.copyFileSync(path.join(OUT, `frame_${String(f).padStart(4, '0')}.png`), path.join(DIR, 'stills', `s_${f}.png`));
  console.log('stills written');
})().catch(e => { console.error(e); process.exit(1); });
