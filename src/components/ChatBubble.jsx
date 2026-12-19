import { useEffect, useRef, useState } from 'react'

// Messenger-style chat head.
// - Floats over the page; drag it anywhere and it stays where you drop it.
// - Tap it: it bursts, then the chat box opens out of that spot.
// - After the chat closes it pops back in where it was.
// 44px on phones so it stays out of the text, 60px on bigger screens
const sizeNow = () => (window.innerWidth < 640 ? 44 : 60)
const EDGE = 16
const BURST_MS = 280
// the comic speech bubble types this once on load, holds it ~3 s, then tucks away
// (short on purpose so it never sits on top of the page text on phones)
const LINES = ["I'm here right now"]
const HOLD_MS = 3000
const ROUNDS = 1
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const clampPos = ({ x, y }) => {
  const SIZE = sizeNow()
  const w = window.innerWidth
  const h = window.innerHeight
  return {
    x: Math.min(Math.max(EDGE, x), w - SIZE - EDGE),
    y: Math.min(Math.max(EDGE + 56, y), h - SIZE - EDGE),
  }
}
const snap = ({ x, y }) => {
  const SIZE = sizeNow()
  const w = window.innerWidth
  return clampPos({ x: x + SIZE / 2 < w / 2 ? EDGE : w - SIZE - EDGE, y })
}
const defaultPos = () => snap({ x: window.innerWidth, y: window.innerHeight - sizeNow() - (sizeNow() < 60 ? EDGE : 28) })

export default function ChatBubble({ pos, setPos, onOpen, returning, face }) {
  const [drag, setDrag] = useState(null) // live position while dragging
  const [burst, setBurst] = useState(false)
  const [tip, setTip] = useState(null) // text typed so far, null = hidden
  const start = useRef(null)
  const btn = useRef(null)
  const p = drag || pos || defaultPos()

  // keep it on screen when the window changes size
  useEffect(() => {
    const onResize = () => setPos((q) => clampPos(q || defaultPos()))
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [setPos])

  // a comic speech bubble types a line next to the chat head, once per visit
  useEffect(() => {
    let seen = false
    try {
      seen = sessionStorage.getItem('kd-chat-tip') === '1'
    } catch {
      /* private mode */
    }
    if (seen || returning) return
    let alive = true
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ;(async () => {
      await sleep(1200)
      for (let round = 0; round < ROUNDS && alive; round++) {
        for (const line of LINES) {
          if (still) {
            setTip(line)
            await sleep(HOLD_MS)
            continue
          }
          for (let k = 1; k <= line.length && alive; k++) {
            setTip(line.slice(0, k))
            await sleep(55)
          }
          await sleep(HOLD_MS)
          for (let k = line.length - 1; k >= 0 && alive; k--) {
            setTip(line.slice(0, k))
            await sleep(22)
          }
          await sleep(300)
          if (!alive) return
        }
      }
      if (alive) setTip(null)
    })()
    return () => {
      alive = false
    }
  }, [returning])

  const hideTip = () => {
    setTip(null)
    try {
      sessionStorage.setItem('kd-chat-tip', '1')
    } catch {
      /* ignore */
    }
  }

  const open = () => {
    if (burst) return
    hideTip()
    setBurst(true)
    const r = btn.current.getBoundingClientRect()
    setTimeout(() => onOpen({ x: r.left + r.width / 2, y: r.top + r.height / 2 }), BURST_MS)
  }

  const onDown = (e) => {
    if (burst) return
    start.current = { px: e.clientX, py: e.clientY, x: p.x, y: p.y, moved: false }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e) => {
    const s = start.current
    if (!s) return
    const dx = e.clientX - s.px
    const dy = e.clientY - s.py
    if (!s.moved && Math.hypot(dx, dy) < 6) return
    s.moved = true
    hideTip()
    setDrag(clampPos({ x: s.x + dx, y: s.y + dy }))
  }
  const onUp = () => {
    const s = start.current
    start.current = null
    if (!s) return
    if (s.moved && drag) {
      setPos(clampPos(drag))
      setDrag(null)
    } else open()
  }

  const SIZE = sizeNow()
  const onRight = p.x + SIZE / 2 > window.innerWidth / 2

  return (
    <div
      className="fixed left-0 top-0 z-50"
      style={{
        transform: `translate(${p.x}px, ${p.y}px)`,
        transition: drag ? 'none' : 'transform 0.5s var(--spring)',
      }}
    >
      {tip !== null && (
        <button
          type="button"
          onClick={open}
          aria-label="Chat with Kyle"
          className={`comic-tip absolute bottom-[calc(100%+14px)] min-h-[44px] whitespace-nowrap px-4 py-2.5 text-[15px] font-semibold ${
            onRight ? 'right-0 comic-tip-right' : 'left-0 comic-tip-left'
          }`}
        >
          {tip}
          <span className="blink ml-px font-normal text-accent-ink" aria-hidden="true">
            |
          </span>
        </button>
      )}
      <button
        ref={btn}
        id="chat-bubble"
        type="button"
        aria-label="Chat with Kyle"
        onDragStart={(e) => e.preventDefault()}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => {
          start.current = null
          setDrag(null)
        }}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), open())}
        style={{ width: SIZE, height: SIZE, touchAction: 'none' }}
        className={`chat-bubble relative block rounded-full ${drag ? 'cursor-grabbing' : 'cursor-pointer'} ${
          burst ? 'is-bursting' : returning ? 'is-returning' : 'is-idle'
        }`}
      >
        <span className="chat-bubble-face pointer-events-none block size-full overflow-hidden rounded-full shadow-xl shadow-black/35 ring-2 ring-accent">
          {face}
        </span>
        <span className="absolute bottom-0 right-0 size-3 rounded-full sm:bottom-0.5 sm:right-0.5 sm:size-3.5 border-2 border-bg bg-[#31d158]" aria-hidden="true" />
        {burst &&
          Array.from({ length: 10 }, (_, i) => (
            <span key={i} className="chat-spark" style={{ '--a': `${i * 36}deg` }} aria-hidden="true" />
          ))}
      </button>
    </div>
  )
}
