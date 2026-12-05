import puppeteer from "puppeteer-core";
const BASE = "http://localhost:4173";
const OUT = "/downloads/shots";
const seed = [
  { slug: "hoodie-oversize", colour: "olive", size: "L", qty: 1 },
  { slug: "bomber", colour: "wine", size: "XL", qty: 1 },
  { slug: "samba", colour: "white", size: "42", qty: 1 },
];
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none"] });
async function shot(path, w, ys, seedIt) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: 844, deviceScaleFactor: 2, isMobile: w < 500, hasTouch: w < 500 });
  await page.goto(BASE + "/", { waitUntil: "networkidle0" });
  await page.evaluate((s) => localStorage.setItem("mo-cart-v2", JSON.stringify({ v: 2, items: s })), seedIt ? seed : []);
  await page.goto(BASE + path, { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 500));
  for (const y of ys) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: `${OUT}/w-${path.replace(/\//g, "")}-${w}-${y}.png` });
  }
  await page.close();
}
await shot("/cart", 390, [0], true);
await shot("/p/hoodie-oversize", 390, [0, 640, 1200], false);
await browser.close();
console.log("ok");
