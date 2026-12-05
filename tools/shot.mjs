import puppeteer from "puppeteer-core";

const BASE = process.env.BASE || "http://localhost:4173";
const OUT = "/downloads/shots";

const shots = [
  { name: "home-390", path: "/", w: 390, h: 844, full: true },
  { name: "home-360", path: "/", w: 360, h: 780, full: true },
  { name: "home-1280", path: "/", w: 1280, h: 900, full: true },
  { name: "shop-390", path: "/shop", w: 390, h: 844, full: true },
  { name: "product-390", path: "/p/hoodie-oversize", w: 390, h: 844, full: true },
  { name: "product-1280", path: "/p/bomber", w: 1280, h: 900, full: true },
  { name: "cart-390", path: "/cart", w: 390, h: 844, full: true, seed: true },
  { name: "checkout-390", path: "/checkout", w: 390, h: 844, full: true, seed: true },
  { name: "contact-390", path: "/contact", w: 390, h: 844, full: true },
  { name: "menu-390", path: "/", w: 390, h: 844, full: false, menu: true },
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

for (const s of shots) {
  const page = await browser.newPage();
  await page.setViewport({ width: s.w, height: s.h, deviceScaleFactor: 2, isMobile: s.w < 500, hasTouch: s.w < 500 });
  if (s.seed) {
    await page.goto(BASE + "/", { waitUntil: "networkidle0" });
    await page.evaluate((items) => {
      localStorage.setItem("mo-cart-v2", JSON.stringify({ v: 2, items }));
    }, seed);
  }
  await page.goto(BASE + s.path, { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 500));
  if (s.menu) {
    await page.click(".hdr__menu");
    await new Promise((r) => setTimeout(r, 400));
  }
  // lazy images: scroll through to trigger loading
  if (s.full) {
    await page.evaluate(async () => {
      await new Promise((res) => {
        let y = 0;
        const step = () => {
          y += window.innerHeight * 0.8;
          window.scrollTo(0, y);
          if (y < document.body.scrollHeight) setTimeout(step, 90);
          else { window.scrollTo(0, 0); setTimeout(res, 300); }
        };
        step();
      });
    });
  }
  await page.screenshot({ path: `${OUT}/${s.name}.png`, fullPage: s.full });
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  console.log(s.name, s.w, "scrollHeight", height);
  await page.close();
}

await browser.close();
