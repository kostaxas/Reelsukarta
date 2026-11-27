// Everything you edit day to day lives in this file.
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
// Example:
//   { date: '2027-02-14', time: '19:00', city: 'Vilnius', venue: 'Teatro salė', tickets: 'https://www.paysera.lt/...' },
//
//   doors:   '19:00'                  (optional) when doors open
//
// A city with no date yet: leave `date` out. It shows "Data netrukus" at the end of the list.
// While this list is empty, the site shows a "dates coming soon" teaser.
const PAYSERA = 'https://tickets.paysera.com/lt/event/reels-u-karta-stand-up-pasirodymas-'
export const shows = [
  { date: '2027-01-21', time: '20:00', doors: '19:00', city: 'Kaunas', venue: 'Džem’pub', tickets: PAYSERA + 'kaunas' },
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
  url: 'https://reelsukarta.vercel.app',
}

export const comedians = [
  {
    name: 'Goda Ančiukaitytė',
    first: 'Goda',
    handle: 'goda_anc',
    instagram: 'https://www.instagram.com/goda_anc/',
    photo: '/img/tour/17-img-6611',
    alt: 'Goda Ančiukaitytė mėlynu džemperiu su nėriniais, įtariai žiūri į kamerą',
  },
  {
    name: 'Kristupas Šileika',
    first: 'Kristupas',
    handle: 'kristupas.sileika',
    instagram: 'https://www.instagram.com/kristupas.sileika/',
    photo: '/img/tour/16-img-6610',
    alt: 'Kristupas Šileika iš arti, pakėlęs antakį, už jo krepšinio aikštelės tinklas',
  },
]

// Photos for the reel in the hero. `src` is the file name without the -640/-1280 suffix.
export const reel = [
  { src: '/img/tour/4-img-6154', alt: 'Kristupas ir Goda iš viršaus, abu raukosi į kamerą rožinėje riedlenčių aikštelėje' },
  { src: '/img/tour/9-img-6416', alt: 'Kristupas ir Goda šaukia į kamerą' },
  { src: '/img/tour/10-img-6425', alt: 'Goda ir Kristupas pasilenkę prie kameros mėlynais kostiumais su nėriniais' },
  { src: '/img/tour/18-img-6659', alt: 'Kristupas plačiai šypsosi, Goda nusileidusi saulės akinius' },
  { src: '/img/tour/1-img-6143', alt: 'Kristupas susiraukęs, Goda išsižiojusi rožinėje aikštelėje' },
  { src: '/img/tour/11-img-6471', alt: 'Goda ir Kristupas paplūdimio tinklinio aikštelėje, žiūri į kamerą iš apačios' },
  { src: '/img/tour/20-img-6278', alt: 'Goda su saulės akiniais šaukia, Kristupas pasilenkęs virš jos' },
  { src: '/img/tour/3-img-6223', alt: 'Kristupas su krepšinio kamuoliu, Goda su saulės akiniais iškišusi liežuvį' },
]

// Photos for the shuffle stack in "Apie".
export const stack = [
  { src: '/img/tour/2-img-6146', alt: 'Kristupas ir Goda tarp rožinių aikštelės sienų, abu skeptiškai žiūri į kamerą' },
  { src: '/img/tour/14-img-6571', alt: 'Goda rodo pirštais, Kristupas šypsosi' },
  { src: '/img/tour/7-img-6306', alt: 'Goda spiria koja ant Kristupo pečių, fone Vilniaus dangoraižiai' },
  { src: '/img/tour/12-img-6478', alt: 'Goda ir Kristupas iš arti paplūdimio tinklinio aikštelėje' },
  { src: '/img/tour/8-img-6338', alt: 'Goda ir Kristupas šypsosi rožinėje riedlenčių aikštelėje' },
  { src: '/img/tour/19-img-6227', alt: 'Kristupas meta krepšinio kamuolį, Goda su saulės akiniais' },
]

// The first tour, "Patėvio Diskografija".
export const diskografija = [
  { src: '/img/diskografija/img-9748', alt: 'Goda ir Kristupas šaukia į seną radiją ant sovietinės sofos' },
  { src: '/img/diskografija/img-9729', alt: 'Kristupas su kepure iškišęs liežuvį' },
  { src: '/img/diskografija/img-9743', alt: 'Goda ir Kristupas ant gėlėtos sofos, nespalvota nuotrauka' },
  { src: '/img/diskografija/img-9750', alt: 'Goda ir Kristupas krenta nuo sofos su radija' },
  { src: '/img/diskografija/img-9737', alt: 'Kristupas kilnoja kepurę oranžinėje šviesoje' },
  { src: '/img/diskografija/img-9735', alt: 'Goda šoka prie durų, nespalvota nuotrauka' },
  { src: '/img/diskografija/img-9745', alt: 'Goda ir Kristupas ant sofos su radija, šalia prožektorius' },
  { src: '/img/diskografija/img-9747', alt: 'Goda ir Kristupas tingiai išsitiesę ant sofos' },
]
