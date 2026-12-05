# mo — متجر ملابس رجالي وسنيكرز

React 18 + Vite store, Arabic RTL, mobile-first. Product photos are the shop's own stock, cut and normalised to 4:5 WebP (1000x1250 + 500x625).

## Run

```bash
npm install
npm run dev      # local
npm run build    # production build -> dist/
npm run preview  # serve the built site
```

## Where to edit things

| What | Where |
| --- | --- |
| Store name, phone, WhatsApp, email, address, map link, tagline | `src/brand.js` |
| Products: name, description, colours, photos, sizes, **price** | `src/catalog.js` |
| Show prices in the UI (currently off, shows "السعر عند الطلب") | `src/brand.js` → `showPrices: true` |
| Colours / spacing / typography | `src/styles.css` |
| Logo, hero, product images | `public/img/` |

Prices are per product: add `price: 950` to a product in `src/catalog.js`, then set `showPrices: true` in `src/brand.js`.

## Deploy (Vercel)

`vercel.json` rewrites every route to `index.html` (single page app). Import the repo at vercel.com, framework preset **Vite**, build `npm run build`, output `dist`. The prebuilt `dist/` in this repo can also be dragged straight into Vercel.

## Orders

No payment gateway. Checkout composes the order (items, sizes, customer name, phone, address) into a WhatsApp message to the shop number in `src/brand.js`.

## Screenshot checks

`tools/shot*.mjs` are the Puppeteer scripts used for visual QA at 390 / 360 / 1280.
