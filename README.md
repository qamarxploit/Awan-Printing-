# Awan Printing Press — Website

Multi-page marketing site built with React, Vite, Tailwind CSS, Framer Motion and Lucide icons.

Pages: Home · Services · Products · Portfolio · About · Contact / Get a Quote · 404

## Run locally

```bash
npm install
npm run dev      # development server
npm run build    # production build -> dist/index.html (single self-contained file)
npm run preview  # preview the production build
```

The build outputs a single `dist/index.html`. Pages use hash routing (`/#/services`) so every page works when the site is served as one static file, with no server rewrite rules.

## Where to edit business details

| What | File |
| --- | --- |
| Phone, WhatsApp, email, address, map links, social links, navigation | `src/data/site.ts` |
| Services, products, process steps, portfolio items | `src/data/catalog.ts` |
| Images | `src/assets/` (WebP) |
| Colours and fonts | `src/index.css` (`@theme` block) |

## Items awaiting owner verification (all in `src/data/site.ts`)

- **Opening hours**: `OPENING_HOURS` is `null`, so nothing is published. Set a string once 09:00 AM vs 10:00 AM is confirmed.
- **Shop number**: `SHOP_NUMBER` (Shop #03) is kept out of the site until verified.
- **Prices**: the previously shared rates are stored in `PRICE_LIST` but hidden. All products show "Request a Quote". To publish, update the prices, set each `verified: true`, and set `published: true`.
- **"Free designing with every print order"**: the `PROMO` object controls the banner. Edit the text, or set `enabled: false` to remove it.
- **Domain** `awanprintingpress.info` is used in canonical, Open Graph and sitemap tags. Confirm the domain is live and pointed at the hosting before launch.

## Logo

The logo file was not available to the project as a file, so a vector re-creation of the mark is used. To use the original artwork unchanged, save it as `src/assets/logo.png` (`.webp`, `.jpg` or `.svg` also work). It is picked up automatically in the navbar and footer. The navbar and footer are navy, so use a version with light lettering.

## Images

Product and portfolio images are AI-generated mockups and illustrative visuals. They are labelled on the site as not being photographs of completed customer orders. Replace them with real photos in `src/assets/` when available.

## Enquiry form

The form validates its fields and opens WhatsApp (`wa.me/923477376667`) with a formatted, prefilled message. Nothing is stored or sent to a server. The customer must press Send in WhatsApp. No backend, database or API keys are needed.

## SEO

Each page sets its own title and description. `index.html` holds the Open Graph tags and LocalBusiness structured data. `public/robots.txt` and `public/sitemap.xml` are included. Because routes use hash URLs, the sitemap lists the site root only. For per-page indexing, serve the build with server rewrites and switch `HashRouter` to `BrowserRouter` in `src/App.tsx`. The Google Search Console placeholder is commented out in `index.html`.
