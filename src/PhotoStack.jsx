import { useEffect, useRef, useState } from 'react'
import { useOnScreen, usePageVisible, useReducedMotion, srcSet } from './hooks.js'
import { Shuffle } from './Icons.jsx'

const TILT = [-4, 3, -1.5, 5, -3, 2]
const EVERY = 4200

// A pile of photos. The top one flies off and slides back under the pile,
// on its own every few seconds while on screen, or when tapped.
export default function PhotoStack({ items }) {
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
          return (
            <figure
              key={it.src}
              className="stack-card"
              data-flying={flying === k || undefined}
              style={{ '--pos': pos, '--tilt': `${TILT[k % TILT.length]}deg`, zIndex: items.length - pos }}
              aria-hidden={pos !== 0}
            >
              <img
                src={`${it.src}-640.webp`}
                srcSet={srcSet(it.src)}
                sizes="(max-width: 900px) 80vw, 460px"
                alt={it.alt}
                loading="lazy"
                decoding="async"
                width="640"
                height="800"
                draggable="false"
              />
            </figure>
          )
        })}
      </div>
      <button type="button" className="stack-btn" onClick={deal}>
        <Shuffle /> Kita nuotrauka
      </button>
    </div>
  )
}
