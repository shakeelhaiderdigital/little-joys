# Little Joys

A responsive React storefront demonstration for a Pakistan-focused children’s toy and lifestyle brand.

## Run locally

Install Node.js 20.19+ or 22.12+ and run the following from the project directory.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. The project also supports pnpm using the included lockfile.

```sh
npm run build
npm run lint
npm run preview
```

Deploy the `dist` directory with an SPA fallback to `index.html` for routes such as `/shop` and `/product/classic-teddy`.

## What is included

- Homepage, catalog, category and product pages, keyword search, wishlist, cart, and checkout preview
- About, contact, FAQ, journal, article, privacy, terms, and shipping and returns pages
- Responsive navigation, keyboard focus styles, reduced-motion support, and local cart and wishlist persistence
- Local WebP photography and locally hosted Inter and Manrope fonts

## Demo boundaries

Inventory, prices, age guidance, availability, reviews, and article content are demonstration data. Update `src/data/catalog.js`, `src/data/site.js`, and `src/data/journal.js` with approved content. Policies and contact details remain pending business approval.

Checkout validates fields locally. It does not place orders or process payments. Contact and newsletter forms do not transmit or store submissions. Account sign-in is not connected. Cart and wishlist data are saved in the browser’s local storage when available.

Photography is provided for visual demonstration. Review the source and usage rights in [image sources](docs/image-sources.md) before publishing, and replace any assets that lack appropriate permission.
