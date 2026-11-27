# Reels’ų Karta: stand-up tour website

React + Vite. Vercel builds it automatically (framework: Vite, build: `npm run build`, output: `dist`).

```
npm install
npm run dev
```

## Adding tour dates and tickets

Open `src/content.js` and add one line per show to `shows`:

```js
{ date: '2027-02-14', time: '19:00', city: 'Vilnius', venue: 'Teatro salė', tickets: 'https://www.paysera.lt/...' },
```

- `tickets` empty (`''`) shows "Bilietai netrukus"; add the Paysera link when sales open.
- `soldOut: true` shows an "Išparduota" stamp.
- Past dates hide themselves. While the list is empty, the site shows a "coming soon" teaser.

## Where things live

- `src/content.js`: shows, e-mail, Instagram links and which photos go where.
- `src/i18n.jsx`: every piece of interface text in Lithuanian and English. Visitors switch with LT/EN
  in the nav (or the menu on phones); `?lang=en` in a link opens the English version.
- `src/App.jsx`: page sections (nav, hero, about, Patėvio Diskografija, contact, footer).
- `src/Reel.jsx`: the Instagram-style photo player in the hero.
- `src/PhotoStack.jsx`: the shuffling photo pile in "Apie".
- `src/Shows.jsx`: the ticket stubs.
- `src/styles.css`: colours (top of file, taken from the poster), type and all animations.
- `public/img/`: web-ready photos. `docs/BRIEF.md`: the project brief.

## Adding or changing photos

Originals stay outside the repo. Name the photo in `src/content.js` by its original file name
(lower-case, no extension), then cut every photo for its frame (tall reel, 4:5 cards, square sleeves):

```
node scripts/build-images.mjs --tour "<folder with tour originals>" --disko "<folder with Patėvio Diskografija originals>"
```

Frame shapes and sizes live in `src/slots.js`.

## Deploying

The GitHub repo is connected to Vercel. Every push to `main` goes live at reelsukarta.vercel.app;
every other branch gets its own preview link. The pre-redesign version is kept on the
`backup/pre-redesign` branch.
