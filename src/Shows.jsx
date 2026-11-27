import { shows } from './content.js'
import { Arrow, Instagram } from './Icons.jsx'
import { comedians } from './content.js'

function upcoming() {
  const today = new Date().toISOString().slice(0, 10)
  return shows.filter((s) => s.date >= today).sort((a, b) => a.date.localeCompare(b.date))
}

const fmt = (date, opts) => new Date(date + 'T12:00:00').toLocaleDateString('lt-LT', opts)

function ShowStub({ show, index }) {
  const day = new Date(show.date + 'T12:00:00').getDate()
  const month = fmt(show.date, { month: 'long' })
  const weekday = fmt(show.date, { weekday: 'long' })
  return (
    <li className="stub" style={{ '--i': index }} data-reveal>
      <div className="stub-date">
        <span className="stub-day">{day}</span>
        <span className="stub-month">{month}</span>
      </div>
      <div className="stub-place">
        <span className="stub-city">{show.city}</span>
        <span className="stub-venue">
          {show.venue}
          {show.time ? ` · ${weekday}, ${show.time}` : ''}
        </span>
      </div>
      <div className="stub-cta">
        {show.soldOut ? (
          <span className="stamp">Išparduota</span>
        ) : show.tickets ? (
          <a className="btn btn-ticket" href={show.tickets} target="_blank" rel="noopener noreferrer">
            Bilietai <Arrow />
            <span className="sr-only"> į {show.city} pasirodymą (atsidaro Paysera)</span>
          </a>
        ) : (
          <span className="btn btn-ticket is-off" aria-disabled="true">Bilietai netrukus</span>
        )}
      </div>
    </li>
  )
}

// Placeholder stubs while no dates are announced: redacted city, "??" day, a NETRUKUS stamp.
function TeaserStub({ index }) {
  const widths = ['62%', '48%', '70%']
  return (
    <li className="stub is-teaser" style={{ '--i': index }} data-reveal aria-hidden="true">
      <div className="stub-date">
        <span className="stub-day">??</span>
        <span className="stub-month">mėnuo</span>
      </div>
      <div className="stub-place">
        <span className="redact" style={{ width: widths[index % 3] }} />
        <span className="redact thin" style={{ width: '38%' }} />
      </div>
      <div className="stub-cta">
        <span className="stamp">Netrukus</span>
      </div>
    </li>
  )
}

export default function Shows() {
  const list = upcoming()
  return (
    <section id="pasirodymai" className="section shows" aria-labelledby="shows-title">
      <div className="wrap">
        <header className="section-head">
          <p className="kicker" data-reveal>Turo datos ir bilietai</p>
          <h2 id="shows-title" className="title" data-reveal>
            <span className="title-mask"><span>Pasirodymai</span></span>
          </h2>
        </header>

        {list.length > 0 ? (
          <ol className="stubs">
            {list.map((s, k) => <ShowStub key={s.date + s.city} show={s} index={k} />)}
          </ol>
        ) : (
          <>
            <p className="shows-lead" data-reveal>
              Miestus ir datas dar dėliojam. Kai prasidės bilietų prekyba, viską rasit čia, o pirmieji sužinos tie,
              kas seka Godą ir Kristupą Instagrame.
            </p>
            <ol className="stubs">
              {[0, 1, 2].map((k) => <TeaserStub key={k} index={k} />)}
            </ol>
            <div className="shows-follow" data-reveal>
              {comedians.map((c) => (
                <a key={c.handle} className="btn btn-ghost" href={c.instagram} target="_blank" rel="noopener noreferrer">
                  <Instagram /> Sekti @{c.handle}
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
