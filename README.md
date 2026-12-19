# How to Make Money from IPOs – High-Converting Landing Page

**NextGen Digital Products** ke 65-page Hinglish PDF ebook ke liye banaya gaya mobile-first, GitHub Pages-ready landing page.

## Official Checkout Link
Saare CTA buttons directly is checkout page par link karte hain:
- `https://superprofile.bio/vp/how-to-make-money-from-ipo`

## Files Structure
- `index.html` — Semantic HTML5, SEO + Open Graph meta tags, JSON-LD Product schema
- `styles.css` — Midnight Navy & Bullion Gold theme, responsive layout, sticky mobile CTA bar
- `script.js` — Scroll progress bar, smooth FAQ accordion, scroll-reveal animations
- `assets/book-cover.jpg` — 3D hardcover ebook mockup for hero section
- `assets/og-banner.jpg` — Social share preview banner (WhatsApp / Twitter / Instagram)

## GitHub Pages Pe Live Kaise Karein (2 Minutes)

1. GitHub CLI se login karein:
   ```bash
   gh auth login
   ```
2. Is folder se repo create karke push karein:
   ```bash
   cd ipo-guide-landing
   git init -b main
   git add .
   git commit -m "Launch IPO Guide high-converting landing page"
   gh repo create how-to-make-money-from-ipos --public --source=. --remote=origin --push
   ```
3. GitHub Pages enable karein:
   - Repo open karein → **Settings** → **Pages**
   - Source: **Deploy from a branch** → Branch: `main` / `/ (root)` → **Save**
4. 1–2 minute mein aapki live URL ready hogi:
   `https://<your-github-username>.github.io/how-to-make-money-from-ipos/`

> **Tip:** Live hone ke baad `index.html` ke `og:image` aur `twitter:image` URL ko apni full live GitHub Pages URL (e.g. `https://<username>.github.io/how-to-make-money-from-ipos/assets/og-banner.jpg`) se update kar dena taaki WhatsApp / Telegram share preview perfect dikhe!
