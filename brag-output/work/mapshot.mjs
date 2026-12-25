import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 760, height: 330 } });
await p.goto('file:///D:/uday/Sana Zeba Project/Crixy/Website designs/Website/brag-output/work/maptest.html');
await p.waitForTimeout(500);
await p.screenshot({ path: 'maptest.png' });
await b.close();
console.log('ok');
