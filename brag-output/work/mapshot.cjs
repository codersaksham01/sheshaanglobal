const { firefox } = require('playwright');
(async () => {
  const b = await firefox.launch({
    executablePath: 'C:/Users/sakshxmsingh/AppData/Local/ms-playwright/firefox-1572/firefox/firefox.exe',
  });
  const p = await b.newPage({ viewport: { width: 760, height: 330 } });
  await p.goto('file:///D:/uday/Sana Zeba Project/Crixy/Website designs/Website/brag-output/work/maptest.html', { waitUntil: 'networkidle' });
  await p.waitForTimeout(400);
  await p.screenshot({ path: 'maptest.png', timeout: 90000, animations: 'disabled' });
  await b.close();
  console.log('ok');
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
