import { useEffect, useRef, useState } from 'react'

const RM_QUERY = '(prefers-reduced-motion: reduce)'

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && window.matchMedia(RM_QUERY).matches)
  useEffect(() => {
    const mq = window.matchMedia(RM_QUERY)
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

// True while the element is on screen (used to pause auto-playing things off screen).
export function useOnScreen(options = { threshold: 0.25 }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), options)
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, on]
}

// True while the browser tab is visible.
export function usePageVisible() {
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const on = () => setVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', on)
    return () => document.removeEventListener('visibilitychange', on)
  }, [])
  return visible
}

// Adds `is-in` to every [data-reveal] element the first time it scrolls into view.
// Elements that arrive together are staggered among themselves (60ms apart, capped), so a row
// scrolled into view on its own starts at once instead of waiting for its place in the list.
export function useRevealOnScroll() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    if (window.matchMedia(RM_QUERY).matches) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        const arriving = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
        arriving.forEach((e, k) => {
          e.target.style.setProperty('--rd', `${Math.min(k, 5) * 60}ms`)
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        })
      },
      { rootMargin: '0px 0px -4% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
