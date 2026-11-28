# Reels'ų Karta — project brief

## Context (carry forward)
- Stack locked: React 18 + Vite 5, deployed on Vercel from `main` (www.reelsukarta.com; DNS at Interneto vizija).
- Content lives in `src/content.js`; components in `src/`; images in `public/img/` (WebP, made by `scripts/optimize-images.mjs` with sharp).
- Backup of the pre-redesign site: branch `backup/pre-redesign` + zip in `../ReelsuKarta-Backups/`.

## Goal
A one-page, Lithuanian-only tour site for the stand-up comedy tour **Reels'ų Karta** by
Goda Ančiukaitytė (@goda_anc) and Kristupas Šileika (@kristupas.sileika). Audience: Gen Z.
It should feel alive: lots of motion, photos that swap with character, and the energy of the poster.

## Sections (nav order)
1. **Pagrindinis**: hero with the bubble wordmark, the two comedians, CTA to the shows.
2. **Pasirodymai**: tour dates list. Each row has city, venue, date and time, plus a "Bilietai" button
   linking out to Paysera (new tab). Until links exist: "Bilietai netrukus" state. Past dates hide themselves.
3. **Apie**: the provided story text, both comedians, and the previous tour *Patėvio Diskografija* as a photo strip.
4. **Kontaktai**: reelsukarta@gmail.com, the two Instagram profiles.

## Visual source of truth
The poster: skatepark pink (#c97a9b family) floor, navy hoodies with white lace, lilac paint-stroke
name tags (#d9a6e6 family), white bubbly wordmark, condensed navy caps for labels. Fisheye, top-down,
pulling faces. Previous tour shoot: warm retro Soviet apartment (orange, purple, patterned wallpaper).

## Constraints
- MUST: Lithuanian copy only, real diacritics; mobile-first (375px) and desktop (1440px).
- MUST: respect `prefers-reduced-motion`; keyboard reachable; images lazy-loaded; WebP.
- MUST: ticket URLs edited in one place (`src/content.js`), no code changes needed to add shows.
- NEVER: copy layouts from the reference sites (evaldasjasaitis.com, emilisjokubas.com, vitaziba.lt); use them for mood only.
- NEVER: heavy animation libraries when CSS + small hooks do the job.

## Done when
- `npm run build` passes, no console errors.
- All four nav items scroll to their sections; tickets open Paysera in a new tab or show "netrukus".
- Verified in the browser at 375px and 1440px, reduced-motion checked.
- Pushed to `main`, live at www.reelsukarta.com.

## Addition: videos (Nov 2026)
- New section `#ziurek` ("Ką jau priveikę?", lilac) between Apie and Patėvio Diskografija; no nav item, it
  highlights "Apie". Podcast "Negirdėti" (featured), "Reaguojam" series, three joint reels, solo videos,
  plus a link to the (NE)GIRDĖTI YouTube channel.
- Two first-tour reels sit inside Patėvio Diskografija ("Iš turo").
- Nothing from YouTube or Instagram loads until a card is pressed; covers are local WebP. Cards are
  real links, so modified clicks open the original. One pop-up player (native `<dialog>`) for both.
