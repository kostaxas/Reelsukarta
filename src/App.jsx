import { useEffect, useState } from 'react'
import { copy, shows, contact, LANGS } from './content.js'

const initialLang = () => {
  try {
    const saved = localStorage.getItem('lang')
    if (LANGS.includes(saved)) return saved
  } catch {}
  return 'lt'
}

function upcoming() {
  const today = new Date().toISOString().slice(0, 10)
  return shows.filter((s) => s.date >= today).sort((a, b) => a.date.localeCompare(b.date))
}

function ShowRow({ show, t }) {
  const d = new Date(show.date + 'T12:00:00')
  const day = d.toLocaleDateString(t.locale, { day: '2-digit' })
  const month = d.toLocaleDateString(t.locale, { month: 'long' })
  const weekday = d.toLocaleDateString(t.locale, { weekday: 'long' })
  return (
    <li className="show">
      <div className="show-date">
        <span className="show-day">{day}</span>
        <span className="show-month">{month}</span>
      </div>
      <div className="show-place">
        <span className="show-city">{show.city}</span>
        <span className="show-venue">
          {show.venue}
          {show.time ? ` · ${weekday} ${show.time}` : ''}
        </span>
      </div>
      {show.soldOut ? (
        <span className="btn btn-ghost" aria-disabled="true">{t.dates.soldOut}</span>
      ) : show.tickets ? (
        <a className="btn" href={show.tickets} target="_blank" rel="noopener noreferrer">{t.dates.buy}</a>
      ) : null}
    </li>
  )
}

export default function App() {
  const [lang, setLang] = useState(initialLang)
  const t = copy[lang]
  const list = upcoming()
  const socials = [
    ['Instagram', contact.instagram],
    ['TikTok', contact.tiktok],
    ['YouTube', contact.youtube],
  ].filter(([, url]) => url)

  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('lang', lang) } catch {}
  }, [lang])

  return (
    <>
      <header className="nav">
        <a href="#top" className="logo">Reelsu karta</a>
        <nav aria-label="Main">
          <a href="#datos">{t.nav.dates}</a>
          <a href="#apie">{t.nav.about}</a>
          <a href="#kontaktai">{t.nav.contact}</a>
        </nav>
        <div className="lang" role="group" aria-label="Language">
          {LANGS.map((l) => (
            <button key={l} type="button" aria-pressed={l === lang} onClick={() => setLang(l)}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <p className="kicker">{t.hero.kicker}</p>
          <h1>{t.hero.title}</h1>
          <p className="sub">{t.hero.sub}</p>
          <a className="btn btn-big" href="#datos">{t.hero.cta}</a>
        </section>

        <section id="datos" className="section">
          <h2>{t.dates.title}</h2>
          {list.length ? (
            <ul className="shows">
              {list.map((s) => <ShowRow key={s.date + s.city} show={s} t={t} />)}
            </ul>
          ) : (
            <p className="empty">{t.dates.empty}</p>
          )}
        </section>

        <section id="apie" className="section">
          <h2>{t.about.title}</h2>
          <p className="lead">{t.about.text}</p>
        </section>

        <section id="kontaktai" className="section">
          <h2>{t.contact.title}</h2>
          <p className="lead">{t.contact.text}</p>
          {contact.email && <a className="mail" href={`mailto:${contact.email}`}>{contact.email}</a>}
          {socials.length > 0 && (
            <ul className="socials">
              {socials.map(([name, url]) => (
                <li key={name}><a href={url} target="_blank" rel="noopener noreferrer">{name}</a></li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} Reelsu karta. {t.footer}
      </footer>
    </>
  )
}
