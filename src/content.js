// All site copy and tour data lives here. Edit both languages (lt, en).
//
// SHOWS: add one entry per show. Dates are YYYY-MM-DD; past shows hide themselves.
// `tickets` is the full link to the ticket page (Bilietai.lt, Paysera, etc.).
// Set `soldOut: true` to show "Išparduota" instead of the button.
//
// Example:
//   { date: '2027-02-14', time: '19:00', city: 'Vilnius', venue: 'Teatro salė', tickets: 'https://...' },
export const shows = [
  // TODO: add real tour dates
]

export const contact = {
  email: '', // TODO: booking / press e-mail
  instagram: '', // TODO: full Instagram link
  tiktok: '', // TODO: full TikTok link
  youtube: '', // TODO: full YouTube link
}

export const LANGS = ['lt', 'en']

export const copy = {
  lt: {
    nav: { dates: 'Datos', about: 'Apie', contact: 'Kontaktai', tickets: 'Bilietai' },
    hero: {
      kicker: 'Stand-up komedijos turas',
      title: 'Reelsu karta',
      sub: 'Vakaras gyvai, be filtrų ir be „skip“ mygtuko.',
      cta: 'Žiūrėti datas',
    },
    dates: {
      title: 'Turo datos',
      buy: 'Bilietai',
      soldOut: 'Išparduota',
      empty: 'Datos skelbiamos netrukus. Sekite mus socialiniuose tinkluose.',
    },
    about: {
      title: 'Apie turą',
      text: 'Čia bus trumpas turo aprašymas: kas lipa į sceną, apie ką šis vakaras ir kodėl verta ateiti.',
    },
    contact: {
      title: 'Kontaktai',
      text: 'Renginių organizavimo, spaudos ir bendradarbiavimo klausimais rašykite.',
    },
    footer: 'Visos teisės saugomos.',
    locale: 'lt-LT',
  },
  en: {
    nav: { dates: 'Dates', about: 'About', contact: 'Contact', tickets: 'Tickets' },
    hero: {
      kicker: 'Stand-up comedy tour',
      title: 'Reelsu karta',
      sub: 'A live night with no filters and no skip button.',
      cta: 'See dates',
    },
    dates: {
      title: 'Tour dates',
      buy: 'Tickets',
      soldOut: 'Sold out',
      empty: 'Dates coming soon. Follow us on social media.',
    },
    about: {
      title: 'About the tour',
      text: 'A short description of the tour goes here: who is on stage, what the night is about and why you should come.',
    },
    contact: {
      title: 'Contact',
      text: 'For bookings, press and partnerships, get in touch.',
    },
    footer: 'All rights reserved.',
    locale: 'en-GB',
  },
}
