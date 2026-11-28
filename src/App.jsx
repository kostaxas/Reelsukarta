import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { comedians, diskografija, reel, shows, site, stack } from './content.js'
import { useOnScreen, useRevealOnScroll } from './hooks.js'
import { imgSrc } from './slots.js'
import { LANGS, pick, useLang } from './i18n.jsx'
import Reel from './Reel.jsx'
import PhotoStack from './PhotoStack.jsx'
import Shows from './Shows.jsx'
import { DiskoReels, MediaSection, PlayerProvider } from './Media.jsx'
import { Arrow, Check, Close, Copy, Instagram, Mail, Menu } from './Icons.jsx'

// Section ids stay Lithuanian in both languages so shared links keep working.
const NAV = [
  { id: 'pagrindinis', key: 'home' },
  { id: 'pasirodymai', key: 'shows' },
  { id: 'apie', key: 'about' },
  { id: 'kontaktai', key: 'contact' },
]

function LangSwitch({ className = '' }) {
  const { lang, setLang, t } = useLang()
  return (
    <div className={`lang ${className}`} role="group" aria-label={t.nav.lang}>
      {LANGS.map((l) => (
        <button key={l} type="button" lang={l} title={t.nav.switchTo[l]} aria-pressed={lang === l} onClick={() => setLang(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

function useActiveSection() {
  const [active, setActive] = useState('pagrindinis')
  useEffect(() => {
    // The video section and Diskografija have no nav item; they count as part of "Apie".
    const partOfAbout = ['ziurek', 'diskografija']
    const els = [...NAV.map((n) => n.id), ...partOfAbout].map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(partOfAbout.includes(e.target.id) ? 'apie' : e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return active
}

function Nav() {
  const { lang, t } = useLang()
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const listRef = useRef(null)
  const [pill, setPill] = useState(null)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  // Slide the lilac pill under the active link.
  useLayoutEffect(() => {
    const measure = () => {
      const a = listRef.current?.querySelector(`[data-id="${active}"]`)
      if (a) setPill({ x: a.offsetLeft, w: a.offsetWidth })
    }
    measure()
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    return () => window.removeEventListener('resize', measure)
  }, [active, lang])

  // The page is scroll-locked while the menu is open, so close it first, then scroll.
  const go = (e, id) => {
    e.preventDefault()
    document.documentElement.classList.remove('menu-open')
    setOpen(false)
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      history.replaceState(null, '', `#${id}`)
    })
  }

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-bar">
        <a href="#pagrindinis" className="nav-logo" aria-label={`${site.name}, ${t.nav.logo}`}>
          <img src="/img/logo.webp" alt="" width="140" height="70" />
        </a>
        <nav aria-label={t.nav.label} className="nav-links-wrap">
          <ul className="nav-links" ref={listRef}>
            {pill && <li className="nav-pill" aria-hidden="true" style={{ transform: `translateX(${pill.x}px)`, width: pill.w }} />}
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} data-id={n.id} aria-current={active === n.id ? 'true' : undefined}>
                  {t.nav[n.key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <LangSwitch className="lang-bar" />
        <a href="#pasirodymai" className="btn btn-nav">{t.nav.tickets}</a>
        <button
          type="button"
          className="nav-burger"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t.nav.close : t.nav.open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      <div id="mobile-menu" className="menu" data-open={open || undefined} hidden={!open}>
        <ul>
          {NAV.map((n, k) => (
            <li key={n.id} style={{ '--i': k }}>
              <a href={`#${n.id}`} onClick={(e) => go(e, n.id)} aria-current={active === n.id ? 'true' : undefined}>
                {t.nav[n.key]}
              </a>
            </li>
          ))}
        </ul>
        <div className="menu-foot">
          <LangSwitch className="lang-menu" />
          {comedians.map((c) => (
            <a key={c.handle} href={c.instagram} target="_blank" rel="noopener noreferrer">
              <Instagram /> @{c.handle}
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}

function BowlLines() {
  // Skatepark bowl edges and green graffiti doodles, after the poster's floor.
  return (
    <svg className="hero-bowl" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <path className="bowl" d="M-80 760 C 240 520, 560 470, 900 560 S 1400 760, 1560 640" />
      <path className="bowl" d="M-80 860 C 300 640, 640 600, 980 690 S 1420 880, 1560 780" />
      <path className="bowl soft" d="M1100 -40 C 980 140, 1040 300, 1240 360 S 1500 360, 1560 300" />
      <g className="doodle">
        <path d="M700 800 l26 -30 m-26 0 l26 30 m6 -36 c10 6 14 18 8 28" />
        <path d="M1260 610 c18 -22 40 -22 52 0 c10 18 -6 34 -22 24 m40 -40 l22 -18" />
        <path d="M640 120 c14 -10 30 -6 34 8 c4 16 -16 24 -26 14 m28 -4 l20 10 l-6 -22" />
      </g>
    </svg>
  )
}

function Hero({ onShare }) {
  const { t } = useLang()
  return (
    <section id="pagrindinis" className="hero" aria-labelledby="hero-title">
      <BowlLines />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker" data-enter style={{ '--d': '0ms' }}>{t.hero.kicker}</p>
          <h1 id="hero-title" className="hero-logo" data-enter="pop" style={{ '--d': '90ms' }}>
            <img src="/img/logo.webp" alt={site.name} width="1400" height="700" fetchpriority="high" />
          </h1>
          <ul className="hero-tags" aria-label={t.hero.onStage}>
            {comedians.map((c, k) => (
              <li key={c.handle} className={`tag tag-${k}`} data-enter={k ? 'right' : 'left'} style={{ '--d': `${340 + k * 90}ms` }}>
                <a href={c.instagram} target="_blank" rel="noopener noreferrer">{c.name}</a>
              </li>
            ))}
          </ul>
          <p className="hero-sub" data-enter style={{ '--d': '480ms' }}>
            {t.hero.sub}
          </p>
          <div className="hero-ctas" data-enter style={{ '--d': '560ms' }}>
            <a href="#pasirodymai" className="btn btn-primary">
              {t.hero.cta} <Arrow />
            </a>
            <a href="#apie" className="btn btn-ghost">{t.hero.who}</a>
          </div>
        </div>
        <div className="hero-reel" data-enter="rise" style={{ '--d': '220ms' }}>
          <Reel items={reel} onShare={onShare} />
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const { t } = useLang()
  const m = t.marquee
  const [ref, onScreen] = useOnScreen({ threshold: 0 })
  const words = [m.kicker, 'Goda Ančiukaitytė', 'Kristupas Šileika', shows.length ? m.onSale : m.soon, m.second]
  const row = (hidden) => (
    <div className="marquee-row" aria-hidden={hidden || undefined}>
      {words.map((w) => (
        <span key={w} className="marquee-item">
          {w}
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 1.5 14.6 9.4 22.5 12 14.6 14.6 12 22.5 9.4 14.6 1.5 12 9.4 9.4Z" /></svg>
        </span>
      ))}
    </div>
  )
  return (
    <div className="marquee" role="presentation" ref={ref} data-off={onScreen ? undefined : ''}>
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}

function About() {
  const { lang, t } = useLang()
  const a = t.about
  return (
    <section id="apie" className="section about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div className="about-copy">
          <p className="kicker" data-reveal>{a.kicker}</p>
          <h2 id="about-title" className="title" data-reveal>
            <span className="title-mask"><span>{a.title[0]}</span></span>{' '}
            <span className="title-mask"><span>{a.title[1]}</span></span>
          </h2>
          <div className="about-text" data-reveal>
            <p>
              {a.p1a} <mark className="stroke">{a.highlight}</mark>{a.p1b}
            </p>
            <p>{a.p2}</p>
            <p className="about-punch">{a.p3}</p>
          </div>
        </div>
        <div className="about-visual" data-reveal>
          <PhotoStack items={stack} />
        </div>
      </div>

      <div className="wrap duo">
        {comedians.map((c, k) => {
          const img = imgSrc('duo', c.photo)
          return (
            <a key={c.handle} className="duo-card" href={c.instagram} target="_blank" rel="noopener noreferrer" data-reveal style={{ '--i': k }}>
              <span className="duo-photo">
                <img src={img.src} srcSet={img.srcSet} sizes="(max-width: 700px) 90vw, 46vw" alt={pick(c.alt, lang)} loading="lazy" decoding="async" width={img.width} height={img.height} />
              </span>
              <span className="duo-meta">
                <span className="duo-name">{c.name}</span>
                <span className="duo-handle"><Instagram /> @{c.handle} <Arrow className="duo-arrow" /></span>
              </span>
            </a>
          )
        })}
      </div>
    </section>
  )
}

function Diskografija() {
  const { lang, t } = useLang()
  return (
    <section id="diskografija" className="section disko" aria-labelledby="disko-title">
      <div className="wrap">
        <header className="section-head disko-head">
          <p className="kicker" data-reveal>{t.disko.kicker}</p>
          <h2 id="disko-title" className="title" data-reveal>
            <span className="title-mask"><span>Patėvio</span></span>{' '}
            <span className="title-mask"><span>Diskografija</span></span>
          </h2>
          <p className="disko-lead" data-reveal>{t.disko.lead}</p>
        </header>
        <ul className="sleeves">
          {diskografija.map((p, k) => {
            const img = imgSrc('disko', p.photo)
            return (
              <li key={p.photo} className="sleeve" style={{ '--i': k }} data-reveal>
                <span className="vinyl" aria-hidden="true"><span className="vinyl-label" /></span>
                <span className="sleeve-cover">
                  <img src={img.src} srcSet={img.srcSet} sizes="(max-width: 700px) 40vw, (max-width: 1080px) 28vw, 290px" alt={pick(p.alt, lang)} loading="lazy" decoding="async" width={img.width} height={img.height} />
                </span>
              </li>
            )
          })}
        </ul>
        <DiskoReels />
      </div>
    </section>
  )
}

function Contact({ toast }) {
  const { t } = useLang()
  const c = t.contact
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      toast(c.toast)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }
  return (
    <section id="kontaktai" className="section contact" aria-labelledby="contact-title">
      <div className="wrap">
        <p className="kicker" data-reveal>{c.kicker}</p>
        <h2 id="contact-title" className="title" data-reveal>
          <span className="title-mask"><span>{c.title}</span></span>
        </h2>
        <p className="contact-lead" data-reveal>
          {c.lead}
        </p>
        <div className="contact-mail" data-reveal>
          <a className="mail-link" href={`mailto:${site.email}`}>
            <span className="mail-user">reelsukarta</span><span className="mail-domain">@gmail.com</span>
          </a>
          <div className="mail-actions">
            <a className="btn btn-primary" href={`mailto:${site.email}`}><Mail /> {c.write}</a>
            <button type="button" className="btn btn-ghost" onClick={copy}>
              {copied ? <Check /> : <Copy />} {copied ? c.copied : c.copy}
            </button>
          </div>
        </div>
        <ul className="socials" data-reveal>
          {comedians.map((p) => (
            <li key={p.handle}>
              <a href={p.instagram} target="_blank" rel="noopener noreferrer" className="social">
                <img src={imgSrc('avatar', p.photo).src} alt="" width="56" height="56" loading="lazy" />
                <span>
                  <span className="social-name">{p.first}</span>
                  <span className="social-handle">@{p.handle}</span>
                </span>
                <Instagram className="social-ig" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <img src="/img/logo.webp" alt={site.name} width="160" height="80" loading="lazy" className="footer-logo" />
        <p>© {new Date().getFullYear()} {site.name}. {t.footer.tagline}</p>
        <a href="#pagrindinis" className="footer-top">{t.footer.top}</a>
      </div>
    </footer>
  )
}

function useToast() {
  const [msg, setMsg] = useState(null)
  const timer = useRef()
  const show = useCallback((text) => {
    clearTimeout(timer.current)
    setMsg({ text, key: Date.now() })
    timer.current = setTimeout(() => setMsg(null), 2200)
  }, [])
  const node = (
    <div className="toast-region" role="status" aria-live="polite">
      {msg && <div key={msg.key} className="toast">{msg.text}</div>}
    </div>
  )
  return [show, node]
}

export default function App() {
  const { t } = useLang()
  const [toast, toastNode] = useToast()
  useRevealOnScroll()

  const share = async () => {
    const data = { title: `${site.name} · ${t.share.title}`, url: site.url }
    if (navigator.share) {
      try { await navigator.share(data) } catch {}
      return
    }
    try {
      await navigator.clipboard.writeText(site.url)
      toast(t.share.toast)
    } catch {}
  }

  return (
    <PlayerProvider>
      <a href="#main" className="skip">{t.skip}</a>
      <Nav />
      <main id="main">
        <Hero onShare={share} />
        <Marquee />
        <Shows />
        <About />
        <MediaSection />
        <Diskografija />
        <Contact toast={toast} />
      </main>
      <Footer />
      {toastNode}
    </PlayerProvider>
  )
}
