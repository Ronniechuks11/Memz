# Memz Culture website

A fast, static fashion and accessories site: no build step, no database, no framework.
Customers browse, save pieces to a list and send an enquiry on WhatsApp (0818 965 6448, memzculture@gmail.com).

## Folder structure

```
memz-culture/
├── index.html          Page shell (header, footer, search, modal)
├── css/style.css       All styling (colours are variables at the top)
├── js/products.js      EDIT THIS: phone number, collections, products
├── js/app.js           Site logic (pages, list, search, WhatsApp links)
├── assets/
│   ├── img/            Logo, pattern, product photos (img/sm = small card versions)
│   └── video/          hero.mp4 (muted, no audio) + hero-poster.jpg
├── robots.txt
└── README.md
```

## Run it locally

Open `index.html` by double-clicking it, or run a local server for best results:

```
python3 -m http.server 8000     # then visit http://localhost:8000
```

## Put it online

Upload the whole `memz-culture` folder contents to any static host (cPanel `public_html`,
Netlify, Vercel, GitHub Pages, Cloudflare Pages). `index.html` must sit in the web root.
Navigation uses `#/` links, so no server rewrite rules are needed.

## Common edits (all in `js/products.js`)

- **WhatsApp number:** change `phone` (display), `tel` and `intl` (international format, no `+`, no spaces) in `STORE`. Contact email is `email` in the same place.
- **Add a product:** copy one object in `PRODUCTS`, change `id`, `name`, `cat`, `desc`, `colors`, `sizes`, `specs`, and set `imgs` to the photo file names (without `.webp`).
  Add `new:true` for the "New" badge and `best:true` to show it in Best sellers.
- **Colour options with their own photo:** see the `charm-bracelet` entry; the third item in each colour is its photo list.
- **Collections:** edit `COLLECTIONS`; each product's `cat` must match a collection `id`.

## Adding product photos

Save two versions as WebP: a large one (about 1100 px wide) in `assets/img/` and a small one
(about 640 px wide) in `assets/img/sm/`, with the same file name. Keep photos under ~200 KB each.

## Hero video

Replace `assets/video/hero.mp4` (portrait works best, MP4/H.264, no audio, under ~3 MB) and
`assets/video/hero-poster.jpg` (a frame from the video, shown while it loads).

## Notes

- Product names, descriptions and sizes are sample text. Replace with your own.
- No prices are shown by design; customers ask on WhatsApp.
- Fonts (Cormorant Garamond, Jost) load from Google Fonts; the site still works with fallback fonts offline.
- Saved list is stored in the visitor's own browser (localStorage).
