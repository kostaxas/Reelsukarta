# Reelsu karta: stand-up tour website

React + Vite, same setup as the VarmoCraft site. Vercel detects it automatically
(framework: Vite, build: `npm run build`, output: `dist`).

```
npm install
npm run dev
```

## Where things live

- `src/content.js`: **everything you edit day to day.** Tour dates (`shows`), contact e-mail and
  social links (`contact`), and all page text in Lithuanian and English (`copy`).
  Past show dates hide themselves automatically.
- `src/App.jsx`: the page (header, hero, dates, about, contact, footer).
- `src/styles.css`: colours and layout. Colours are custom properties at the top.
- `index.html`: page title, description and share text.
- `public/`: favicon, and later photos (`public/img/`).
- `vercel.json`: cache headers.

## Deploying

The GitHub repo is connected to Vercel. Every push to `main` goes live; every other branch
gets its own preview link.
