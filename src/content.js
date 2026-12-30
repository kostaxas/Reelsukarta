// Everything you edit day to day lives in this file. Interface text (both languages) is in src/i18n.jsx.
//
// ── PASIRODYMAI (tour dates) ────────────────────────────────────────────────
// Add one entry per show. Past dates hide themselves automatically.
//   date:    'YYYY-MM-DD'
//   time:    '19:00'                  (optional)
//   city:    'Vilnius'
//   venue:   'Teatro salė'
//   tickets: 'https://www.paysera.lt/...'   full Paysera link; leave '' until sales open
//   soldOut: true                      (optional) shows "Išparduota" instead of the button
//
//   doors:   '19:00'                  (optional) when doors open
//
// Example:
//   { date: '2027-02-14', time: '19:00', city: 'Vilnius', venue: 'Teatro salė', tickets: 'https://www.paysera.lt/...' },
//
// A city with no date yet: leave `date` out. It shows "Data netrukus" at the end of the list.
// While this list is empty, the site shows a "dates coming soon" teaser.
const PAYSERA = 'https://tickets.paysera.com/lt/event/reels-u-karta-stand-up-pasirodymas-'
export const shows = [
  { date: '2027-01-21', time: '20:00', doors: '19:00', city: 'Kaunas', venue: 'Džem’pub', tickets: PAYSERA + 'kaunas', soldOut: true },
  { date: '2027-01-21', time: '22:00', doors: '21:30', city: 'Kaunas', venue: 'Džem’pub', tickets: PAYSERA + 'kaunas-papildomas' },
  { date: '2027-02-05', time: '20:00', doors: '19:00', city: 'Klaipėda', venue: 'Baras Rasãlas', tickets: PAYSERA + 'klaipeda' },
  { date: '2027-02-06', time: '19:00', doors: '18:00', city: 'Marijampolė', venue: 'Nica', tickets: PAYSERA + 'marijampole' },
  { date: '2027-02-13', time: '20:30', doors: '19:00', city: 'Palanga', venue: 'Rąžė', tickets: PAYSERA + 'palanga' },
  { date: '2027-02-18', time: '20:00', doors: '19:00', city: 'Šiauliai', venue: 'Dramaturgas', tickets: PAYSERA + 'siauliai' },
  { date: '2027-02-19', time: '19:30', doors: '18:00', city: 'Panevėžys', venue: 'Desperado77', tickets: PAYSERA + 'panevezys' },
  { date: '2027-02-24', time: '20:00', doors: '19:00', city: 'Vilnius', venue: 'K2 Comedy Club', tickets: PAYSERA + 'vilnius' },
  { date: '2027-02-27', time: '19:00', doors: '18:00', city: 'Druskininkai', venue: 'Klubas AQUA', tickets: PAYSERA + 'druskininkai' },
  { date: '2027-01-24', time: '18:00', doors: '17:00', city: 'Anykščiai', venue: 'Industrija', tickets: PAYSERA + 'anyksciai' },
  { date: '2027-01-31', time: '18:00', doors: '17:00', city: 'Alytus', venue: 'Gardas', tickets: PAYSERA + 'alytus' },
]

export const site = {
  name: 'Reels’ų Karta',
  email: 'reelsukarta@gmail.com',
  url: 'https://www.reelsukarta.com',
}

// ── PHOTOS ──────────────────────────────────────────────────────────────────
// `photo` is the original file name without extension, lower-case (9-IMG_6416.jpg → '9-img_6416').
// After changing photos, run scripts/build-images.mjs (see README) to cut them for their frames.
// `alt` describes the photo for screen readers, in both languages.

export const comedians = [
  {
    name: 'Goda Ančiukaitytė',
    first: 'Goda',
    handle: 'goda_anc',
    instagram: 'https://www.instagram.com/goda_anc/',
    photo: '17-img_6611',
    alt: {
      lt: 'Goda Ančiukaitytė mėlynu džemperiu su nėriniais, įtariai žiūri į kamerą',
      en: 'Goda Ančiukaitytė in a navy lace hoodie, giving the camera a suspicious look',
    },
  },
  {
    name: 'Kristupas Šileika',
    first: 'Kristupas',
    handle: 'kristupas.sileika',
    instagram: 'https://www.instagram.com/kristupas.sileika/',
    photo: '16-img_6610',
    alt: {
      lt: 'Kristupas Šileika iš arti, pakėlęs antakį, už jo krepšinio aikštelės tinklas',
      en: 'Kristupas Šileika up close with a raised eyebrow, a basketball court fence behind him',
    },
  },
]

// Hero reel (tall 9:16 frames)
export const reel = [
  { photo: '4-img_6154', alt: { lt: 'Kristupas ir Goda iš viršaus, abu raukosi į kamerą rožinėje riedlenčių aikštelėje', en: 'Kristupas and Goda from above, both frowning at the camera in a pink skatepark' } },
  { photo: '9-img_6416', alt: { lt: 'Kristupas ir Goda šaukia į kamerą', en: 'Kristupas and Goda shouting at the camera' } },
  { photo: '10-img_6425', alt: { lt: 'Goda ir Kristupas pasilenkę prie kameros mėlynais kostiumais su nėriniais', en: 'Goda and Kristupas leaning into the camera in navy lace tracksuits' } },
  { photo: '18-img_6659', alt: { lt: 'Kristupas plačiai šypsosi, Goda nusileidusi saulės akinius', en: 'Kristupas grinning, Goda pulling her sunglasses down' } },
  { photo: '1-img_6143', alt: { lt: 'Kristupas susiraukęs, Goda išsižiojusi rožinėje aikštelėje', en: 'Kristupas frowning and Goda open-mouthed in the pink skatepark' } },
  { photo: '11-img_6471', alt: { lt: 'Goda ir Kristupas paplūdimio tinklinio aikštelėje, žiūri į kamerą iš apačios', en: 'Goda and Kristupas on a beach volleyball court, looking down into the camera' } },
  { photo: '13-img_6483', alt: { lt: 'Goda ir Kristupas stovi paplūdimio tinklinio aikštelėje prie tinklo', en: 'Goda and Kristupas standing by the net on a beach volleyball court' } },
  { photo: '3-img_6223', alt: { lt: 'Kristupas su krepšinio kamuoliu, Goda su saulės akiniais iškišusi liežuvį', en: 'Kristupas holding a basketball, Goda in sunglasses sticking her tongue out' } },
]

// Shuffle pile in "Apie" (4:5 frames)
export const stack = [
  { photo: '2-img_6146', alt: { lt: 'Kristupas ir Goda tarp rožinių aikštelės sienų, abu skeptiškai žiūri į kamerą', en: 'Kristupas and Goda between pink skatepark walls, both looking sceptical' } },
  { photo: '14-img_6571', alt: { lt: 'Goda šypsosi ir pirštais rodo į akis', en: 'Goda grinning and pointing two fingers at her eyes' } },
  { photo: '7-img_6306', alt: { lt: 'Goda spiria koja ant Kristupo pečių, fone Vilniaus dangoraižiai', en: 'Goda kicking a leg up over Kristupas’s shoulders, Vilnius towers behind them' } },
  { photo: '12-img_6478', alt: { lt: 'Goda ir Kristupas iš arti paplūdimio tinklinio aikštelėje', en: 'Goda and Kristupas up close on a beach volleyball court' } },
  { photo: '8-img_6338', alt: { lt: 'Goda ir Kristupas šypsosi rožinėje riedlenčių aikštelėje', en: 'Goda and Kristupas smiling in the pink skatepark' } },
  { photo: '19-img_6227', alt: { lt: 'Kristupas meta krepšinio kamuolį, Goda su saulės akiniais', en: 'Kristupas tossing a basketball, Goda in sunglasses' } },
]

// The first tour, "Patėvio Diskografija" (square record sleeves)
export const diskografija = [
  { photo: 'img_9748', alt: { lt: 'Goda ir Kristupas šaukia į seną radiją ant sovietinės sofos', en: 'Goda and Kristupas yelling into an old radio on a Soviet-era sofa' } },
  { photo: 'img_9729', alt: { lt: 'Kristupas su kepure iškišęs liežuvį', en: 'Kristupas in a flat cap sticking his tongue out' } },
  { photo: 'img_9743', alt: { lt: 'Goda ir Kristupas ant gėlėtos sofos, nespalvota nuotrauka', en: 'Goda and Kristupas on a flowery sofa, black and white' } },
  { photo: 'img_9750', alt: { lt: 'Goda ir Kristupas krenta nuo sofos su radija', en: 'Goda and Kristupas tumbling off the sofa with a radio' } },
  { photo: 'img_9737', alt: { lt: 'Kristupas kilnoja kepurę oranžinėje šviesoje', en: 'Kristupas tipping his cap in orange light' } },
  { photo: 'img_9735', alt: { lt: 'Goda šoka prie durų, nespalvota nuotrauka', en: 'Goda dancing by a door, black and white' } },
  { photo: 'img_9745', alt: { lt: 'Goda ir Kristupas ant sofos su radija, šalia prožektorius', en: 'Goda and Kristupas on the sofa with a radio, a studio light beside them' } },
  { photo: 'img_9747', alt: { lt: 'Goda ir Kristupas tingiai išsitiesę ant sofos', en: 'Goda and Kristupas sprawled lazily on the sofa' } },
]

// Videos. YouTube covers are downloaded by scripts/build-media.mjs; Instagram covers have to be
// saved by hand as <id>.jpg into the --covers folder (Instagram doesn't hand them out to scripts).
// `who`: 'duo' | 'goda' | 'kristupas'. Titles are the videos' own (Lithuanian in both languages).
const yt = (id, rest) => ({ kind: 'yt', id, url: `https://www.youtube.com/watch?v=${id}`, ...rest })
const ig = (handle, id, rest) => ({ kind: 'ig', id, handle, url: `https://www.instagram.com/${handle}/reel/${id}/`, ...rest })

export const youtubeChannel = 'https://www.youtube.com/@Negird%C4%97ti'
export const godaPodcastChannel = 'https://www.youtube.com/@Ara%C5%A1laukiuosi' // Goda's podcast "Ar aš laukiuosi?"

export const media = {
  podcast: yt('HVekJ5NIdwQ', { who: 'duo', label: 'Negirdėti #6', title: 'Apie tėvus, koncertus ir Vitos skyrybas, ft. Vita Žiba' }),
  series: [
    yt('Zy_arM_daeU', { who: 'duo', label: 'Reaguojam #2', title: 'Sesės sode: nauja sekta? Pelenė princesė' }),
    yt('XqYXS9mibJQ', { who: 'duo', label: 'Reaguojam #9', title: 'Iškritimas ir girtas naujokas! Kelias į žvaigždes' }),
  ],
  reels: [
    ig('kristupas.sileika', 'DP9XQssjDVX', { who: 'duo', title: 'Locationas išjungtas' }),
    ig('goda_anc', 'DA3s6LQsE_k', { who: 'duo', title: 'Šeimos istorija' }),
    ig('kristupas.sileika', 'DOD6GVhDHlC', { who: 'duo', title: 'Mergos' }),
  ],
  solo: [
    yt('ZjcUTyoweyA', { who: 'kristupas', title: 'Kaziuko mugė, suvirinimas ir apgavystės' }),
    yt('C8cGhiabuqU', { who: 'kristupas', title: '7 dienos be telefono. Pakeitė mano gyvenimą' }),
    yt('H908-EiqVtc', { who: 'goda', label: 'Goda ir visi jos vyrai #1', title: 'Pravirkdžiau Emilį Jokūbą' }),
    yt('Sm-tBH2QYo4', { who: 'goda', label: 'Ar aš laukiuosi? #38', title: 'Godos gimtadienis, futbolo varžybos ir ko nesakyti vienišam žmogui?' }),
  ],
  // Reels from the first tour, shown in the Patėvio Diskografija section.
  disko: [
    // embed: false = Instagram won't play this one on other sites (music rights), so it opens Instagram.
    ig('goda_anc', 'DOp0gBSiO3Y', { who: 'duo', embed: false, title: { lt: 'Turo anonsas', en: 'Tour trailer' } }),
    ig('goda_anc', 'DRHtUFkCDqU', { who: 'duo', title: { lt: 'Ačiū, Alytau!', en: 'Thank you, Alytus!' } }),
  ],
}
