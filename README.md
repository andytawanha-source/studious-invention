# Nordhandel24.de – static storefront (Vercel)

Plain HTML/CSS/JS, no build step. Layout inspired by Evermart.dk (topbar, big search, category nav,
campaign bar, USP bar, category tiles, deal grids, SEO text, newsletter, footer). Own branding.

## Files
- `index.html`, `kategorie.html` (?c=<cat> | ?q=<search> | ?c=deals), `produkt.html?id=`, `warenkorb.html`, `rechtliches.html?p=`
- `assets/data.js` – categories, products, DE/EN texts, shop settings (email, phone, free-shipping limit)
- `assets/legal.js` – Impressum/AGB/Widerruf/Datenschutz/Versand/Kontakt/FAQ **templates** (fill <mark> fields, get legal check)
- `assets/app.js` – layout, language switch (?lang=de|en, remembered), cart (localStorage), rendering
- `vercel.json` – clean URLs, /impressum etc. redirects, security headers

## Deploy
1. Push folder to a GitHub repo, then Vercel → Add New Project → import repo → Framework preset "Other" → Deploy.
   (Or: `npx vercel` in this folder.)
2. Vercel → Project → Settings → Domains → add `nordhandel24.de` + `www.nordhandel24.de`, set DNS records shown.

## Before launch
- Real products/images (add `img: "/img/xyz.jpg"` per product in data.js)
- Checkout: connect Stripe Checkout / Mollie / PayPal (button currently shows a note)
- Complete Impressum (company, address, USt-IdNr., LUCID, WEEE-Reg.-Nr.) and legal texts
