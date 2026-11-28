import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { comedians, godaPodcastChannel, media, youtubeChannel } from './content.js'
import { imgSrc } from './slots.js'
import { pick, useLang } from './i18n.jsx'
import { Arrow, Close, Instagram, Play, YouTube } from './Icons.jsx'

// ── Player: one pop-up for YouTube and Instagram. Nothing from either site loads until a card is
// pressed; the cards are real links, so ctrl/cmd-click or JS-off still opens the original.
const PlayerContext = createContext(() => {})
const usePlayer = () => useContext(PlayerContext)

function embedSrc(item) {
  return item.kind === 'yt'
    ? `https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1&rel=0&playsinline=1`
    : `https://www.instagram.com/reel/${item.id}/embed/`
}

export function PlayerProvider({ children }) {
  const { lang, t } = useLang()
  const m = t.media
  const [item, setItem] = useState(null)
  const [igHeight, setIgHeight] = useState(760)
  const dialog = useRef(null)
  const returnTo = useRef(null)

  const open = useCallback((next) => {
    returnTo.current = document.activeElement
    setIgHeight(760)
    setItem(next)
  }, [])

  useEffect(() => {
    const d = dialog.current
    if (item && d && !d.open) {
      d.showModal()
      document.documentElement.classList.add('player-open')
    }
  }, [item])

  // Instagram's embed reports its own height; size the frame to it so there's no inner scrollbar.
  useEffect(() => {
    if (item?.kind !== 'ig') return
    const onMsg = (e) => {
      if (e.origin !== 'https://www.instagram.com') return
      let data = e.data
      if (typeof data === 'string') { try { data = JSON.parse(data) } catch { return } }
      const h = data?.type === 'MEASURE' && Number(data.details?.height)
      if (h > 200) setIgHeight(Math.ceil(h))
    }
    window.addEventListener('message', onMsg)
    return () => window.removeEventListener('message', onMsg)
  }, [item])

  const close = useCallback(() => {
    const d = dialog.current
    if (!d?.open || d.dataset.closing != null) return
    d.dataset.closing = ''
    setTimeout(() => d.close(), 170)
  }, [])

  const onClosed = () => {
    const d = dialog.current
    delete d.dataset.closing
    document.documentElement.classList.remove('player-open')
    setItem(null)
    returnTo.current?.focus?.({ preventScroll: true })
  }

  const title = item ? [item.label, pick(item.title, lang)].filter(Boolean).join(' · ') : ''

  return (
    <PlayerContext.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        className="player"
        data-kind={item?.kind}
        aria-label={title || m.player}
        onClose={onClosed}
        onCancel={(e) => { e.preventDefault(); close() }}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {item && (
          <div className="player-box">
            <div className="player-bar">
              <span className="player-title">{title}</span>
              <a className="player-out" href={item.url} target="_blank" rel="noopener noreferrer" aria-label={item.kind === 'yt' ? m.openYt : m.openIg}>
                {item.kind === 'yt' ? 'YouTube' : 'Instagram'} <Arrow />
              </a>
              <button type="button" className="player-close" onClick={close} aria-label={m.close}>
                <Close />
              </button>
            </div>
            <div className="player-frame">
              <iframe
                key={item.id}
                src={embedSrc(item)}
                title={title}
                style={item.kind === 'ig' ? { height: igHeight } : undefined}
                scrolling={item.kind === 'ig' ? 'no' : undefined}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        )}
      </dialog>
    </PlayerContext.Provider>
  )
}

// Opens the pop-up on a plain click; modified clicks keep the browser's own link behaviour.
function usePlayLink(item) {
  const open = usePlayer()
  return (e) => {
    if (item.embed === false) return
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    open(item)
  }
}

const byWho = (who) => comedians.find((c) => c.first.toLowerCase() === who)

function Who({ who }) {
  const { t } = useLang()
  const c = byWho(who)
  if (!c) return null
  return (
    <span className="who">
      <img src={imgSrc('avatar', c.photo).src} alt="" width="24" height="24" loading="lazy" decoding="async" />
      {t.media.who[who]}
    </span>
  )
}

function PlayBadge() {
  return <span className="play-badge" aria-hidden="true"><Play /></span>
}

// A YouTube video: `feature` is the big boxed card, `row` the thumbnail-and-text line.
function VideoCard({ item, variant = 'row', sizes }) {
  const { lang, t } = useLang()
  const onClick = usePlayLink(item)
  const img = imgSrc('yt', item.id)
  return (
    <a className={`vcard vcard-${variant}`} href={item.url} target="_blank" rel="noopener noreferrer" onClick={onClick} data-reveal>
      <span className="vcard-thumb">
        <img src={img.src} srcSet={img.srcSet} sizes={sizes} alt="" loading="lazy" decoding="async" width={img.width} height={img.height} />
        <PlayBadge />
      </span>
      <span className="vcard-meta">
        <span className="vcard-label">
          {item.who !== 'duo' && <Who who={item.who} />}
          {item.label && <span>{item.label}</span>}
        </span>
        <span className="vcard-title">{pick(item.title, lang)}</span>
        <span className="sr-only">, {t.media.watch}</span>
      </span>
    </a>
  )
}

// An Instagram reel in a phone-shaped frame.
function ReelCard({ item, tilt = 0 }) {
  const { lang, t } = useLang()
  const onClick = usePlayLink(item)
  const img = imgSrc('ig', item.id)
  return (
    <li className="rcard-item" data-reveal>
      <a className="rcard" href={item.url} target="_blank" rel="noopener noreferrer" onClick={onClick} style={{ '--tilt': `${tilt}deg` }}>
        <img src={img.src} srcSet={img.srcSet} sizes="(max-width: 700px) 62vw, 240px" alt="" loading="lazy" decoding="async" width={img.width} height={img.height} />
        <span className="rcard-top"><Instagram /> @{item.handle}</span>
        <PlayBadge />
        <span className="rcard-cap">
          {pick(item.title, lang)}
          <span className="sr-only">, {t.media.watch}</span>
        </span>
      </a>
    </li>
  )
}

const TILTS = [-2.5, 1.5, -1]

export function MediaSection() {
  const { t } = useLang()
  const m = t.media
  return (
    <section id="ziurek" className="section media" aria-labelledby="media-title">
      <div className="wrap">
        <header className="section-head media-head">
          <p className="kicker" data-reveal>{m.kicker}</p>
          <h2 id="media-title" className="title" data-reveal>
            <span className="title-mask"><span>{m.title[0]}</span></span>{' '}
            <span className="title-mask"><span>{m.title[1]}</span></span>
          </h2>
          <p className="media-lead" data-reveal>
            {m.lead}
            {m.note && <> <span className="media-note">{m.note}</span></>}
          </p>
        </header>

        <div className="media-grid">
          <div className="media-block">
            <h3 className="media-label" data-reveal>{m.podcast}</h3>
            <VideoCard item={media.podcast} variant="feature" sizes="(max-width: 900px) 92vw, 700px" />
          </div>

          <div className="media-block">
            <h3 className="media-label" data-reveal>{m.series}: Reaguojam</h3>
            <ul className="vrows">
              {media.series.map((v) => (
                <li key={v.id}><VideoCard item={v} sizes="(max-width: 700px) 42vw, 220px" /></li>
              ))}
            </ul>
            <a className="channel-card" href={youtubeChannel} target="_blank" rel="noopener noreferrer" data-reveal>
              <span className="channel-name">(Ne)girdėti</span>
              <span className="channel-cta">{m.channel} <Arrow /></span>
            </a>
          </div>

          <div className="media-block media-reels">
            <h3 className="media-label" data-reveal>{m.reels}</h3>
            <ul className="rcards">
              {media.reels.map((r, k) => <ReelCard key={r.id} item={r} tilt={TILTS[k % TILTS.length]} />)}
            </ul>
          </div>

          <div className="media-block">
            <h3 className="media-label" data-reveal>{m.solo}</h3>
            <ul className="vrows">
              {media.solo.map((v) => (
                <li key={v.id}><VideoCard item={v} sizes="(max-width: 700px) 42vw, 220px" /></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="media-more" data-reveal>
          <div className="media-more-copy">
            <p className="media-more-title">{m.moreTitle}</p>
            <p className="media-more-text">{m.moreText}</p>
          </div>
          <ul className="media-more-links">
            <li>
              <a className="btn btn-more" href={youtubeChannel} target="_blank" rel="noopener noreferrer">
                <YouTube /> (Ne)girdėti
              </a>
            </li>
            <li>
              <a className="btn btn-more" href={godaPodcastChannel} target="_blank" rel="noopener noreferrer">
                <YouTube /> Ar aš laukiuosi?
              </a>
            </li>
            {comedians.map((c) => (
              <li key={c.handle}>
                <a className="btn btn-more" href={c.instagram} target="_blank" rel="noopener noreferrer">
                  <Instagram /> @{c.handle}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

// Two reels from the first tour, inside the Patėvio Diskografija section.
export function DiskoReels() {
  const { t } = useLang()
  return (
    <div className="disko-reels">
      <h3 className="disko-reels-title" data-reveal>{t.disko.reels}</h3>
      <ul className="rcards rcards-disko">
        {media.disko.map((r, k) => <ReelCard key={r.id} item={r} tilt={k ? 2 : -2} />)}
      </ul>
    </div>
  )
}
