import { useEffect, useRef, useState } from 'react'

// A ring that follows the normal cursor and reacts to what's under it.
// States: default · link · external (↗) · view (certificates) · text (terminal).
// Only on real mouse devices, and never when the visitor asked to reduce motion.
const QUERY = '(pointer: fine) and (prefers-reduced-motion: no-preference)'

export default function Cursor() {
  const ref = useRef(null)
  const [enabled, setEnabled] = useState(() => window.matchMedia(QUERY).matches)

  useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const onChange = (e) => setEnabled(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const el = ref.current
    let x = -100
    let y = -100
    let tx = -100
    let ty = -100
    let raf = 0

    const setState = (s) => {
      if (el.dataset.state === s) return
      el.dataset.state = s
      el.textContent = s === 'external' ? '↗' : s === 'view' ? 'view' : ''
    }

    const onMove = (e) => {
      tx = e.clientX
      ty = e.clientY
      el.dataset.hidden = 'false'
      const t = e.target instanceof Element ? e.target.closest('[data-cursor],a,button,input,textarea,label') : null
      if (!t) return setState('default')
      const custom = t.getAttribute('data-cursor')
      if (custom) return setState(custom)
      if (t.matches('input,textarea')) return setState('text')
      if (t.matches('a[target="_blank"]')) return setState('external')
      return setState('link')
    }
    const onLeave = () => {
      el.dataset.hidden = 'true'
    }
    const loop = () => {
      x += (tx - x) * 0.25
      y += (ty - y) * 0.25
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [enabled])

  if (!enabled) return null
  return <div ref={ref} className="cursor-ring" data-state="default" data-hidden="true" aria-hidden="true" />
}
