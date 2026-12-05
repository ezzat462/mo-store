import puppeteer from "puppeteer-core";

const BASE = "http://localhost:4173";
const OUT = "/downloads/shots";

const pages = [
  { name: "home", path: "/", w: 390, ys: [0, 760, 1520, 2280, 3000] },
  { name: "home", path: "/", w: 360, ys: [0] },
  { name: "home", path: "/", w: 1280, h: 900, ys: [0, 820, 1640] },
  { name: "shop", path: "/shop", w: 390, ys: [0, 760] },
  { name: "product", path: "/p/hoodie-oversize", w: 390, ys: [0, 700, 1400] },
  { name: "product", path: "/p/bomber", w: 1280, h: 900, ys: [0] },
  { name: "cart", path: "/cart", w: 390, ys: [0], seed: true },
  { name: "checkout", path: "/checkout", w: 390, ys: [0, 700], seed: true },
  { name: "contact", path: "/contact", w: 390, ys: [0] },
  { name: "menu", path: "/", w: 390, ys: [0], menu: true },
];

const seed = [
  { slug: "hoodie-oversize", colour: "olive", size: "L", qty: 1 },
  { slug: "bomber", colour: "wine", size: "XL", qty: 1 },
  { slug: "samba", colour: "white", size: "42", qty: 1 },
];

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none"],
});

for (const p of pages) {
  const page = await browser.newPage();
  const h = p.h || 844;
  await page.setViewport({ width: p.w, height: h, deviceScaleFactor: 2, isMobile: p.w < 500, hasTouch: p.w < 500 });
  if (p.seed) {
    await page.goto(BASE + "/", { waitUntil: "networkidle0" });
    await page.evaluate((items) => localStorage.setItem("mo-cart-v2", JSON.stringify({ v: 2, items })), seed);
  }
  await page.goto(BASE + p.path, { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 400));
  if (p.menu) {
    await page.click(".hdr__menu");
    await new Promise((r) => setTimeout(r, 400));
  }
  for (const y of p.ys) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await new Promise((r) => setTimeout(r, 450));
    await page.screenshot({ path: `${OUT}/v-${p.name}-${p.w}-${y}.png` });
  }
  await page.close();
}
await browser.close();
console.log("done");
