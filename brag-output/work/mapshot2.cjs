const { webkit } = require('playwright');
(async () => {
  const b = await webkit.launch();
  const p = await b.newPage({ viewport: { width: 760, height: 330 } });
  await p.goto('file:///D:/uday/Sana Zeba Project/Crixy/Website designs/Website/brag-output/work/maptest.html', { waitUntil: 'networkidle' });
  await p.waitForTimeout(500);
  await p.screenshot({ path: 'maptest.png' });
  await b.close();
  console.log('webkit-ok');
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
