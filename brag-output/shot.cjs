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
  const url = "file:///" + path.join(__dirname, "catalogue", "catalog.html").replace(/\\/g, "/");
  await page.goto(url, { waitUntil: "networkidle0" });
  await page.evaluateHandle("document.fonts.ready");

  // Desktop-ish width so .page (210mm) fits; screenshot each .page + .cover
  const pages = await page.$$(".page, .cover");
  for (let i = 0; i < pages.length; i++) {
    await pages[i].screenshot({
      path: path.join(__dirname, "shots", `p${String(i + 1).padStart(2, "0")}.png`),
      type: "png",
    });
  }
  await browser.close();
  console.log("shot", pages.length, "pages");
})().catch((e) => { console.error(e); process.exit(1); });
