import { useEffect, useRef, useState } from 'react'
import { useOnScreen, usePageVisible, useReducedMotion, srcSet } from './hooks.js'
import { Heart, Pause, Play, Share, Ticket, Note } from './Icons.jsx'
import { comedians, site } from './content.js'

const DURATION = 3600 // ms each photo stays up
const FX = ['circle', 'wipe', 'slice'] // reveal styles, cycled

// An Instagram-reels style photo player: progress bars, tap left/right, hold to pause,
// double-tap to like. Pauses off screen, in a hidden tab, and starts paused under reduced motion.
export default function Reel({ items, onShare }) {
  const reduced = useReducedMotion()
  const visible = usePageVisible()
  const [ref, onScreen] = useOnScreen({ threshold: 0.3 })
  const [i, setI] = useState(0)
  const [prev, setPrev] = useState(null)
  const [origin, setOrigin] = useState({ x: 50, y: 50 })
  const [userPaused, setUserPaused] = useState(reduced)
  const [holding, setHolding] = useState(false)
  const [liked, setLiked] = useState(false)
  const [burst, setBurst] = useState(null)
  const [seen, setSeen] = useState(() => new Set([0, 1]))
  const press = useRef(0)
  const n = items.length
  const paused = userPaused || holding || !visible || !onScreen

  useEffect(() => setUserPaused(reduced), [reduced])
  useEffect(() => {
    setSeen((s) => (s.has(i) && s.has((i + 1) % n) ? s : new Set([...s, i, (i + 1) % n])))
  }, [i, n])

  const go = (to, o = { x: 50, y: 50 }) => {
    setPrev(i)
    setOrigin(o)
    setI((to + n) % n)
  }

  const onZone = (dir) => (e) => {
    const held = press.current && Date.now() - press.current > 260
    press.current = 0
    if (held) return // it was a press-and-hold to pause, not a tap (keyboard clicks have no press)
    const r = e.currentTarget.parentElement.getBoundingClientRect()
    const x = e.clientX ? ((e.clientX - r.left) / r.width) * 100 : dir > 0 ? 80 : 20
    const y = e.clientY ? ((e.clientY - r.top) / r.height) * 100 : 50
    go(i + dir, { x, y })
  }

  const like = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setLiked(true)
    setBurst({ x: e.clientX - r.left, y: e.clientY - r.top, key: Date.now() })
  }

  const holdOn = () => { press.current = Date.now(); setHolding(true) }
  const holdOff = () => setHolding(false)

  return (
    <div
      className="reel"
      ref={ref}
      role="region"
      aria-roledescription="nuotraukų karuselė"
      aria-label="Turo nuotraukos"
      data-paused={paused || undefined}
    >
      <div className="reel-bars" aria-hidden="true">
        {items.map((_, k) => (
          <span key={k} className="reel-bar">
            <span
              key={k === i ? `on-${i}` : k}
              className={`reel-fill ${k < i ? 'done' : k === i ? 'run' : ''}`}
              style={k === i ? { animationDuration: `${DURATION}ms`, animationPlayState: paused ? 'paused' : 'running' } : undefined}
              onAnimationEnd={k === i ? () => go(i + 1, { x: 78, y: 40 }) : undefined}
            />
          </span>
        ))}
      </div>

      <div className="reel-head">
        <span className="reel-avatars" aria-hidden="true">
          {comedians.map((c) => (
            <img key={c.handle} src={`${c.photo}-640.webp`} alt="" width="32" height="32" />
          ))}
        </span>
        <span className="reel-who">
          <b>goda_anc</b> ir <b>kristupas.sileika</b>
        </span>
        <button
          type="button"
          className="reel-icon-btn"
          onClick={() => setUserPaused((p) => !p)}
          aria-label={userPaused ? 'Leisti nuotraukas' : 'Sustabdyti nuotraukas'}
        >
          {userPaused ? <Play /> : <Pause />}
        </button>
      </div>

      <div
        className="reel-media"
        onPointerDown={holdOn}
        onPointerUp={holdOff}
        onPointerLeave={holdOff}
        onPointerCancel={holdOff}
        onDoubleClick={like}
        onContextMenu={(e) => e.preventDefault()}
      >
        {items.map((it, k) => {
          const state = k === i ? 'active' : k === prev ? 'leaving' : undefined
          return (
            <div
              key={it.src}
              className="reel-slide"
              data-state={state}
              data-fx={FX[k % FX.length]}
              data-first={k === 0 && prev === null ? '' : undefined}
              style={k === i ? { '--ox': `${origin.x}%`, '--oy': `${origin.y}%` } : undefined}
              aria-hidden={k !== i}
            >
              {seen.has(k) && (
                <img
                  src={`${it.src}-640.webp`}
                  srcSet={srcSet(it.src)}
                  sizes="(max-width: 900px) 80vw, 420px"
                  alt={it.alt}
                  width="640"
                  height="960"
                  draggable="false"
                  fetchpriority={k === 0 ? 'high' : undefined}
                  decoding="async"
                />
              )}
            </div>
          )
        })}

        <button type="button" className="reel-zone prev" onClick={onZone(-1)} aria-label="Ankstesnė nuotrauka" />
        <button type="button" className="reel-zone next" onClick={onZone(1)} aria-label="Kita nuotrauka" />

        {burst && (
          <span key={burst.key} className="reel-burst" style={{ left: burst.x, top: burst.y }} onAnimationEnd={() => setBurst(null)} aria-hidden="true">
            <Heart filled />
          </span>
        )}
      </div>

      <div className="reel-side">
        <button
          type="button"
          className={`reel-act ${liked ? 'is-liked' : ''}`}
          aria-pressed={liked}
          aria-label="Patinka"
          onClick={() => setLiked((l) => !l)}
        >
          <Heart filled={liked} />
        </button>
        <a className="reel-act" href="#pasirodymai" aria-label="Į pasirodymų sąrašą">
          <Ticket />
        </a>
        <button type="button" className="reel-act" aria-label="Pasidalinti svetaine" onClick={onShare}>
          <Share />
        </button>
      </div>

      <div className="reel-foot">
        <p className="reel-title">{site.name}</p>
        <div className="reel-sound" aria-hidden="true">
          <Note />
          <span className="reel-sound-clip">
            <span className="reel-sound-track">
              <span>Originalus garsas · {site.name} · antrasis turas ·&nbsp;</span>
              <span>Originalus garsas · {site.name} · antrasis turas ·&nbsp;</span>
            </span>
          </span>
        </div>
      </div>
    </div>
  )
}
