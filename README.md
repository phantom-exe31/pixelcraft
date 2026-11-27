# PixelCraft

Three demo business websites by Phantom.exe, built to show the kind of sites I can deliver for local businesses. All businesses, names and prices are fictional.

| Demo | Folder |
| --- | --- |
| Restaurant (Ember & Oak) | `restaurant/` |
| Hair salon (Lumi Hair Studio) | `salon/` |
| Construction (Granite Ridge) | `construction/` |

## Stack
React, Vite, plain CSS. One shared template (`src/Site.jsx`); each site's content and colours live in `src/data/`.

## Features
Responsive layout, services and pricing, about section, validated contact form that opens WhatsApp with a prefilled message, per-page SEO tags and structured data.

## Run
```bash
npm install
npm run dev
npm run build
```

## Customising for a real client
Edit the matching file in `src/data/` (name, items, prices, hours, address) and replace the placeholder WhatsApp number `263770000000`.

## Deploy
Push to `main`. In repo Settings → Pages set Source to GitHub Actions. Live at `https://<username>.github.io/pixelcraft/`.
