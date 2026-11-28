import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

// All interface text in both languages. Names, cities and venues stay as they are.
// To change a sentence, edit it here in `lt` and `en`.
export const STRINGS = {
  lt: {
    locale: 'lt-LT',
    meta: {
      title: 'Reels’ų Karta · Godos Ančiukaitytės ir Kristupo Šileikos stand-up turas',
      description: 'Reels’ų Karta: antrasis Godos Ančiukaitytės ir Kristupo Šileikos stand-up komedijos turas. Pasirodymų datos, miestai ir bilietai.',
    },
    skip: 'Pereiti prie turinio',
    nav: {
      home: 'Pagrindinis', shows: 'Pasirodymai', about: 'Apie', contact: 'Kontaktai', tickets: 'Bilietai',
      label: 'Pagrindinė navigacija', logo: 'į pradžią', open: 'Atidaryti meniu', close: 'Uždaryti meniu',
      lang: 'Kalba', switchTo: { lt: 'Lietuvių kalba', en: 'English' },
    },
    hero: {
      kicker: 'Stand-up komedijos turas',
      onStage: 'Scenoje',
      sub: 'Antrasis Godos ir Kristupo turas. Ilgiau nei 30 sekundžių ir be „skip“ mygtuko.',
      cta: 'Žiūrėti datas',
      who: 'Kas jie tokie?',
    },
    reel: {
      region: 'Turo nuotraukos', role: 'nuotraukų karuselė',
      play: 'Leisti nuotraukas', pause: 'Sustabdyti nuotraukas',
      prev: 'Ankstesnė nuotrauka', next: 'Kita nuotrauka',
      like: 'Patinka', toShows: 'Į pasirodymų sąrašą', share: 'Pasidalinti svetaine',
      and: 'ir', sound: 'Originalus garsas', second: 'antrasis turas',
    },
    marquee: { kicker: 'Stand-up komedijos turas', onSale: 'Bilietai jau parduodami', soon: 'Datos netrukus', second: 'Antrasis turas' },
    shows: {
      kicker: 'Turo datos ir bilietai',
      title: 'Pasirodymai',
      lead: 'Bilietus parduoda Paysera. Spausk „Bilietai“ prie savo miesto ir pateksi tiesiai į renginio puslapį.',
      emptyLead: 'Miestus ir datas dar dėliojam. Kai prasidės bilietų prekyba, viską rasit čia, o pirmieji sužinos tie, kas seka Godą ir Kristupą Instagrame.',
      buy: 'Bilietai', soon: 'Bilietai netrukus', soldOut: 'Išparduota',
      dateSoon: 'data netrukus', placeSoon: 'Vieta ir data paaiškės netrukus', doors: 'durys',
      opens: 'atsidaro Paysera', day: 'd.', month: 'mėnuo', stamp: 'Netrukus', follow: 'Sekti',
    },
    about: {
      kicker: 'Apie',
      title: ['Viskas prasidėjo', 'prie alaus'],
      p1a: 'Goda ir Kristupas komedijos pasaulyje atsirado beveik tuo pačiu metu ir kažkaip labai greitai susidraugavo. Tuo metu viskas buvo nauja, įdomu, o vakarai po pasirodymų dažniausiai nesibaigdavo nulipus nuo scenos.',
      highlight: 'Vienas aliukas, antras aliukas',
      p1b: ', daug žvengimo, pokalbių apie svajones ir planų, kurie tuo metu gal net atrodė nelabai realūs.',
      p2: 'Va taip ir gimė šitas duetas. Vėliau atsirado vis daugiau projektų, tiek kartu, tiek atskirai, o dabar, nors bendrų projektų gal ir mažiau, draugystė niekur nedingo.',
      p3: 'Ir panašu, kad tų kalbų prie alaus būta ne veltui, nes šiandien Goda ir Kristupas leidžiasi jau į antrąjį savo komedijos turą!',
      shuffle: 'Kita nuotrauka',
    },
    media: {
      kicker: 'Daugiausiai peržiūrų',
      title: ['Ką jau', 'priveikę?'],
      lead: 'Čia tik dalis to, ką Goda ir Kristupas kuria: daugiausiai peržiūrų surinkę podkasto „Negirdėti“ ir „Reaguojam“ epizodai, bendri reelsai ir solo video.',
      note: '',
      podcast: 'Podkastas', series: 'Video serija', reels: 'Reelsai', solo: 'Solo',
      who: { duo: 'Goda ir Kristupas', goda: 'Goda', kristupas: 'Kristupas' },
      watch: 'Žiūrėti', channel: 'Visi epizodai', close: 'Uždaryti',
      moreTitle: 'Čia tik dalis', moreText: 'Daugiau video, reelsų ir podkasto epizodų rasite jų kanaluose.',
      openYt: 'Atidaryti YouTube', openIg: 'Atidaryti Instagram', player: 'Vaizdo įrašas',
      scroll: 'Reelsai, slinkite į šoną',
    },
    disko: {
      kicker: 'Stand-up komedijos turas',
      lead: 'Prieš „Reels’ų kartą“ buvo „Patėvio diskografija“ – pirmasis bendras Godos ir Kristupo stand-up komedijos turas. Būtent tada šis duetas leidosi į kelionę po Lietuvą, kuri, kaip matot, vienu turu nesibaigė.',
      reels: 'Iš turo',
    },
    contact: {
      kicker: 'Kontaktai',
      title: 'Rašykit',
      lead: 'Jei turite kokių klausimų ar norit pasakyti, kad buvo juokinga.',
      write: 'Parašyti laišką', copy: 'Kopijuoti adresą', copied: 'Nukopijuota', toast: 'El. paštas nukopijuotas',
    },
    footer: { tagline: 'Stand-up komedijos turas.', top: 'Į viršų ↑' },
    share: { title: 'stand-up turas', toast: 'Nuoroda nukopijuota' },
  },

  en: {
    locale: 'en-GB',
    meta: {
      title: 'Reels’ų Karta · Stand-up comedy tour by Goda Ančiukaitytė and Kristupas Šileika',
      description: 'Reels’ų Karta is the second stand-up comedy tour by Goda Ančiukaitytė and Kristupas Šileika. Dates, cities and tickets.',
    },
    skip: 'Skip to content',
    nav: {
      home: 'Home', shows: 'Shows', about: 'About', contact: 'Contact', tickets: 'Tickets',
      label: 'Main navigation', logo: 'back to top', open: 'Open menu', close: 'Close menu',
      lang: 'Language', switchTo: { lt: 'Lietuvių kalba', en: 'English' },
    },
    hero: {
      kicker: 'Stand-up comedy tour',
      onStage: 'On stage',
      sub: 'Goda and Kristupas’s second tour. It runs a lot longer than 30 seconds, and you can’t skip it.',
      cta: 'See dates',
      who: 'Who are they?',
    },
    reel: {
      region: 'Tour photos', role: 'photo carousel',
      play: 'Play photos', pause: 'Pause photos',
      prev: 'Previous photo', next: 'Next photo',
      like: 'Like', toShows: 'Go to the list of shows', share: 'Share this site',
      and: 'and', sound: 'Original audio', second: 'second tour',
    },
    marquee: { kicker: 'Stand-up comedy tour', onSale: 'Tickets on sale now', soon: 'Dates coming soon', second: 'Second tour' },
    shows: {
      kicker: 'Tour dates and tickets',
      title: 'Shows',
      lead: 'Tickets are sold on Paysera. Hit “Tickets” next to your city to go straight to the event page.',
      emptyLead: 'We’re still lining up the cities and dates. Once tickets go on sale you’ll find them here, and people who follow Goda and Kristupas on Instagram will hear first.',
      buy: 'Tickets', soon: 'Tickets soon', soldOut: 'Sold out',
      dateSoon: 'date TBA', placeSoon: 'Venue and date coming soon', doors: 'doors',
      opens: 'opens Paysera', day: '', month: 'month', stamp: 'Soon', follow: 'Follow',
    },
    about: {
      kicker: 'About',
      title: ['It all started', 'over a beer'],
      p1a: 'Goda and Kristupas turned up on the comedy scene at almost the same time and somehow became friends really fast. Everything was new and exciting back then, and the nights after a show rarely ended when they stepped off stage.',
      highlight: 'One beer, then another',
      p1b: ', lots of laughing, talk about dreams and plans that probably didn’t even seem realistic at the time.',
      p2: 'That’s how this duo was born. More projects followed, some together and some apart, and while they work together less these days, the friendship never went anywhere.',
      p3: 'And it looks like all that talk over beers paid off, because Goda and Kristupas are now heading out on their second comedy tour!',
      shuffle: 'Next photo',
    },
    media: {
      kicker: 'Most watched',
      title: ['What have they', 'pulled off?'],
      lead: 'This is only part of what Goda and Kristupas make: the most watched episodes of the podcast “Negirdėti” and the “Reaguojam” series, joint reels and solo videos.',
      note: 'All videos are in Lithuanian.',
      podcast: 'Podcast', series: 'Video series', reels: 'Reels', solo: 'Solo',
      who: { duo: 'Goda and Kristupas', goda: 'Goda', kristupas: 'Kristupas' },
      watch: 'Watch', channel: 'All episodes', close: 'Close',
      moreTitle: 'There’s more', moreText: 'More videos, reels and podcast episodes are on their channels.',
      openYt: 'Open on YouTube', openIg: 'Open on Instagram', player: 'Video',
      scroll: 'Reels, scroll sideways',
    },
    disko: {
      kicker: 'Stand-up comedy tour',
      lead: 'Before “Reels’ų karta” there was “Patėvio diskografija” (Stepdad’s Discography), Goda and Kristupas’s first stand-up comedy tour together. That’s when the duo set off around Lithuania, and as you can see, one tour wasn’t the end of it.',
      reels: 'From the tour',
    },
    contact: {
      kicker: 'Contact',
      title: 'Get in touch',
      lead: 'If you have any questions, or just want to tell us it was funny.',
      write: 'Send an email', copy: 'Copy address', copied: 'Copied', toast: 'Email address copied',
    },
    footer: { tagline: 'Stand-up comedy tour.', top: 'Back to top ↑' },
    share: { title: 'stand-up tour', toast: 'Link copied' },
  },
}

export const LANGS = ['lt', 'en']

// Language comes from ?lang=en in the link, then the visitor's last choice, then Lithuanian.
function initialLang() {
  try {
    const q = new URLSearchParams(window.location.search).get('lang')
    if (LANGS.includes(q)) return q
    const saved = localStorage.getItem('lang')
    if (LANGS.includes(saved)) return saved
  } catch {}
  return 'lt'
}

const LangContext = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)
  const t = STRINGS[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [lang, t])

  const setLang = useCallback((next) => {
    if (!LANGS.includes(next)) return
    setLangState(next)
    try { localStorage.setItem('lang', next) } catch {}
    const url = new URL(window.location.href)
    if (next === 'lt') url.searchParams.delete('lang')
    else url.searchParams.set('lang', next)
    history.replaceState(null, '', url)
  }, [])

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

// Picks the right language from a { lt, en } value; plain strings pass through.
export const pick = (value, lang) => (value && typeof value === 'object' ? value[lang] ?? value.lt : value)

// Paysera serves the same event in English at /en/event/...
export const ticketUrl = (url, lang) => (lang === 'en' ? url.replace('/lt/event/', '/en/event/') : url)
