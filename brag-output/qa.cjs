const puppeteer = require("puppeteer-core");
const path = require("path");
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--allow-file-access-from-files"],
  });
  const page = await browser.newPage();
  // 210mm at 96dpi
  await page.setViewport({ width: 794, height: 1123 });
  const url = "file:///" + path.join(__dirname, "catalogue", "catalog.html").replace(/\\/g, "/");
  await page.goto(url, { waitUntil: "networkidle0" });
  await page.evaluateHandle("document.fonts.ready");

  const report = await page.evaluate(() => {
    const PAGE = 1123; // 297mm
    const out = [];
    const nodes = [...document.querySelectorAll(".page, .cover")];
    nodes.forEach((n, i) => {
      const cs = getComputedStyle(n);
      // content height of this page element (padding-box)
      const h = n.getBoundingClientRect().height;
      // measure the tallest overflowing child
      let maxChild = 0, worst = "";
      for (const c of n.children) {
        const cb = c.getBoundingClientRect().bottom - n.getBoundingClientRect().top;
        if (cb > maxChild) { maxChild = cb; worst = c.className; }
      }
      const over = h > PAGE + 2;
      out.push({
        i: i + 1,
        cls: (n.className || "").slice(0, 30),
        height: Math.round(h),
        maxChildBottom: Math.round(maxChild),
        overflow: over ? Math.round(h - PAGE) : 0,
        worst,
      });
    });
    return out;
  });

  report.forEach(r => {
    const flag = r.overflow ? "  <<< OVERFLOW" : "";
    console.log(
      `p${String(r.i).padStart(2)}  ${r.cls.padEnd(24)} h=${r.height} child=${r.maxChildBottom} over=${r.overflow}${flag}`
    );
  });
  const bad = report.filter(r => r.overflow);
  console.log("\nOverflowing pages:", bad.length ? bad.map(b => "p" + b.i).join(", ") : "none");
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
