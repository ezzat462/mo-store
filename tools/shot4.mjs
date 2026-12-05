import puppeteer from "puppeteer-core";
const BASE = "http://localhost:4173";
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none"] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await page.goto(BASE + "/shop", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 500));
await page.screenshot({ path: "/downloads/shots/x-shop-390.png" });
await page.evaluate(() => window.scrollTo(0, 700));
await new Promise((r) => setTimeout(r, 500));
await page.screenshot({ path: "/downloads/shots/x-shop-390-b.png" });
await browser.close();
console.log("ok");
