import { useEffect, useRef, useState } from 'react'
import { useOnScreen, usePageVisible, useReducedMotion } from './hooks.js'
import { Shuffle } from './Icons.jsx'
import { imgSrc } from './slots.js'
import { pick, useLang } from './i18n.jsx'

const TILT = [-4, 3, -1.5, 5, -3, 2]
const EVERY = 4200

// A pile of photos. The top one flies off and slides back under the pile,
// on its own every few seconds while on screen, or when tapped.
export default function PhotoStack({ items }) {
  const { lang, t } = useLang()
  const reduced = useReducedMotion()
  const visible = usePageVisible()
  const [ref, onScreen] = useOnScreen({ threshold: 0.35 })
  const [order, setOrder] = useState(() => items.map((_, k) => k))
  const [flying, setFlying] = useState(null)
  const [hover, setHover] = useState(false)
  const busy = useRef(false)

  const deal = () => {
    if (busy.current) return
    busy.current = true
    const top = order[0]
    setFlying(top)
    setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]])
      setFlying(null)
      busy.current = false
    }, reduced ? 0 : 420)
  }

  useEffect(() => {
    if (reduced || !onScreen || !visible || hover) return
    const t = setTimeout(deal, EVERY)
    return () => clearTimeout(t)
  }, [order, reduced, onScreen, visible, hover])

  return (
    <div className="stack" ref={ref} onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}>
      <div className="stack-pile">
        {items.map((it, k) => {
          const pos = order.indexOf(k)
          const img = imgSrc('stack', it.photo)
          return (
            <figure
              key={it.photo}
              className="stack-card"
              data-flying={flying === k || undefined}
              style={{ '--pos': pos, '--tilt': `${TILT[k % TILT.length]}deg`, zIndex: items.length - pos }}
              aria-hidden={pos !== 0}
            >
              <img
                src={img.src}
                srcSet={img.srcSet}
                sizes="(max-width: 900px) 86vw, 440px"
                alt={pick(it.alt, lang)}
                loading="lazy"
                decoding="async"
                width={img.width}
                height={img.height}
                draggable="false"
              />
            </figure>
          )
        })}
      </div>
      <button type="button" className="stack-btn" onClick={deal}>
        <Shuffle /> {t.about.shuffle}
      </button>
    </div>
  )
}
