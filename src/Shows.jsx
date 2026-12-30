import { comedians, shows } from './content.js'
import { Arrow, Instagram } from './Icons.jsx'
import { ticketUrl, useLang } from './i18n.jsx'

// Today's date in Lithuania as YYYY-MM-DD, whatever the visitor's own time zone.
export function todayInVilnius(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Vilnius', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now)
}

// Two shows can share a day (Kaunas has an extra one), so order by date and then start time.
const startsAt = (s) => `${s.date} ${s.time || ''}`

function upcoming() {
  const today = todayInVilnius()
  // A show stays listed through its own day and disappears at midnight Lithuanian time.
  // This runs in each visitor's browser, so nothing needs redeploying when a date passes.
  // Dated shows in order, past ones hidden; cities without a date yet go last.
  const dated = shows.filter((s) => s.date && s.date >= today).sort((a, b) => startsAt(a).localeCompare(startsAt(b)))
  return [...dated, ...shows.filter((s) => !s.date)]
}

function ShowStub({ show, index }) {
  const { lang, t } = useLang()
  const s = t.shows
  const fmt = (opts) => new Date(show.date + 'T12:00:00').toLocaleDateString(t.locale, opts)
  const tba = !show.date
  const day = tba ? '??' : new Date(show.date + 'T12:00:00').getDate()
  const month = tba ? s.dateSoon : fmt({ month: 'long' })
  const weekday = tba ? '' : fmt({ weekday: 'long' })
  const fullDate = tba ? s.dateSoon : fmt({ month: 'long', day: 'numeric' }) // "sausio 21 d." / "21 January"
  const when = [show.venue, show.time && `${weekday}, ${show.time}`, show.doors && `${s.doors} ${show.doors}`].filter(Boolean).join(' · ')
  return (
    <li className={`stub ${tba ? 'is-tba' : ''}`} style={{ '--i': index }} data-reveal>
      <div className="stub-date">
        <span className="stub-day">{day}</span>
        <span className="stub-month">{month}</span>
      </div>
      <div className="stub-place">
        <span className="stub-city">{show.city}</span>
        <span className="stub-venue">{when || s.placeSoon}</span>
      </div>
      <div className="stub-cta">
        {show.soldOut ? (
          <span className="stamp">{s.soldOut}</span>
        ) : show.tickets ? (
          <a className="btn btn-ticket" href={ticketUrl(show.tickets, lang)} target="_blank" rel="noopener noreferrer">
            {s.buy} <Arrow />
            <span className="sr-only">: {show.city}, {fullDate}{show.time && `, ${show.time}`} ({s.opens})</span>
          </a>
        ) : (
          <span className="btn btn-ticket is-off" aria-disabled="true">{s.soon}</span>
        )}
      </div>
    </li>
  )
}

// Placeholder stubs while no dates are announced: redacted city, "??" day, a "soon" stamp.
function TeaserStub({ index }) {
  const { t } = useLang()
  const widths = ['62%', '48%', '70%']
  return (
    <li className="stub is-teaser" style={{ '--i': index }} data-reveal aria-hidden="true">
      <div className="stub-date">
        <span className="stub-day">??</span>
        <span className="stub-month">{t.shows.month}</span>
      </div>
      <div className="stub-place">
        <span className="redact" style={{ width: widths[index % 3] }} />
        <span className="redact thin" style={{ width: '38%' }} />
      </div>
      <div className="stub-cta">
        <span className="stamp">{t.shows.stamp}</span>
      </div>
    </li>
  )
}

export default function Shows() {
  const { t } = useLang()
  const s = t.shows
  const list = upcoming()
  return (
    <section id="pasirodymai" className="section shows" aria-labelledby="shows-title">
      <div className="wrap">
        <header className="section-head">
          <p className="kicker" data-reveal>{s.kicker}</p>
          <h2 id="shows-title" className="title" data-reveal>
            <span className="title-mask"><span>{s.title}</span></span>
          </h2>
        </header>

        {list.length > 0 ? (
          <>
            <p className="shows-lead" data-reveal>{s.lead}</p>
            <ol className="stubs">
              {list.map((show, k) => <ShowStub key={`${show.date || 'tba'} ${show.time || ''} ${show.city}`} show={show} index={k} />)}
            </ol>
          </>
        ) : (
          <>
            <p className="shows-lead" data-reveal>{s.emptyLead}</p>
            <ol className="stubs">
              {[0, 1, 2].map((k) => <TeaserStub key={k} index={k} />)}
            </ol>
            <div className="shows-follow" data-reveal>
              {comedians.map((c) => (
                <a key={c.handle} className="btn btn-ghost" href={c.instagram} target="_blank" rel="noopener noreferrer">
                  <Instagram /> {s.follow} @{c.handle}
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
