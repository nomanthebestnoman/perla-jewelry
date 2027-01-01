# PERLA Jewelry

Modern luxury jewelry storefront — engagement rings, wedding bands & sets,
earrings, necklaces, bracelets, birthstone pieces, men's rings and gifts.
60 products across all collections, with cart, search, wishlist-style
quick view, currency switcher (USD / EUR / PKR) and promo codes.

## Run locally
```bash
npm install
npm run dev
```

## Build / deploy
```bash
npm run build
```
Deploy on Vercel: import this repository — framework preset **Vite**,
build command `npm run build`, output directory `dist`.

## Photos
Brand photos are compressed WebP images embedded in
`src/data/brandImages.ts`, so they load instantly with the page.
To add your own photo: put it in `public/images/` (WebP, max ~1000px wide,
under ~100KB for fast loading) and reference it as `/images/your-photo.webp`
in `src/data/catalog.ts`, or replace a value in `brandImages.ts` with its URL.
Product images lazy-load automatically.
