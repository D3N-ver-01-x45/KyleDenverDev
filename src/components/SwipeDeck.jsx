import { useRef, useState } from 'react'
import { LuArrowLeft, LuArrowRight } from 'react-icons/lu'
import { asset } from '../lib/utils.js'

// One deck of photo cards.
// Swipe (or drag) the top card left for the next photo, right for the previous one.
// Arrow buttons and the keyboard arrows do the same. It loops.
const SHOW = 4 // cards visible in the deck
const FLY_MS = 360

export default function SwipeDeck({ cards }) {
  const n = cards.length
  const [i, setI] = useState(0)
  const [fly, setFly] = useState(0) // -1 flying left, 1 flying right
  const [enter, setEnter] = useState(false) // a previous card dropping back on top
  const [drag, setDrag] = useState(null)
  const start = useRef(null)

  const go = (dir) => {
    if (fly || n < 2) return
    setFly(dir)
    setTimeout(() => {
      setI((k) => (k + (dir < 0 ? 1 : -1) + n) % n)
      setEnter(dir > 0)
      setFly(0)
      setDrag(null)
    }, FLY_MS)
  }
  const next = () => go(-1)
  const prev = () => go(1)

  const onDown = (e) => {
    if (fly) return
    start.current = { x: e.clientX, y: e.clientY, t: performance.now() }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e) => {
    if (!start.current) return
    setDrag({ x: e.clientX - start.current.x, y: e.clientY - start.current.y })
  }
  const onUp = (e) => {
    if (!start.current) return
    const dx = e.clientX - start.current.x
    const speed = Math.abs(dx) / Math.max(1, performance.now() - start.current.t)
    start.current = null
    if (Math.abs(dx) > 90 || (Math.abs(dx) > 25 && speed > 0.55)) go(dx < 0 ? -1 : 1)
    else setDrag(null)
  }
  const onKey = (e) => {
    if (e.key === 'ArrowRight') next()
    if (e.key === 'ArrowLeft') prev()
  }

  const card = cards[i]
  const stack = Array.from({ length: Math.min(SHOW, n) }, (_, depth) => ({ idx: (i + depth) % n, depth })).reverse()
  const url = (u) => (/^https?:/.test(u) ? u : asset(u))

  return (
    <div className="mx-auto w-full max-w-[288px] select-none sm:max-w-[380px]">
      <div
        className="relative aspect-[4/5] outline-none"
        tabIndex={0}
        role="region"
        aria-roledescription="card deck"
        aria-label={`Photo ${i + 1} of ${n}: ${card.alt}. Use the arrow keys to move through the deck.`}
        onKeyDown={onKey}
      >
        {stack.map(({ idx, depth }) => {
          const c = cards[idx]
          const top = depth === 0
          const tilt = (idx % 2 ? 1 : -1) * depth * 1.6
          let transform = `translateY(${depth * 14}px) scale(${1 - depth * 0.05}) rotate(${tilt}deg)`
          let transition = 'transform 0.5s var(--spring), opacity 0.3s'
          let opacity = depth === SHOW - 1 ? 0 : 1
          if (top && fly) {
            transform = `translate(${fly * 560}px, ${(drag?.y || 0) * 0.3 - 20}px) rotate(${fly * 22}deg)`
            transition = `transform ${FLY_MS}ms cubic-bezier(0.5, 0, 0.75, 0.3), opacity ${FLY_MS}ms ease-in`
            opacity = 0
          } else if (top && drag) {
            transform = `translate(${drag.x}px, ${drag.y * 0.2}px) rotate(${drag.x / 16}deg)`
            transition = 'none'
          } else if (depth === 1 && (drag || fly)) {
            // the next card rises as you pull the top one away
            const pull = Math.min(1, Math.abs(drag?.x || 0) / 160 + (fly ? 1 : 0))
            transform = `translateY(${14 - pull * 14}px) scale(${0.95 + pull * 0.05}) rotate(${tilt * (1 - pull)}deg)`
          }
          return (
            <figure
              key={idx}
              aria-hidden={!top}
              onPointerDown={top ? onDown : undefined}
              onPointerMove={top ? onMove : undefined}
              onPointerUp={top ? onUp : undefined}
              onPointerCancel={top ? onUp : undefined}
              style={{ transform, transition, opacity, zIndex: SHOW - depth, touchAction: top ? 'pan-y' : 'auto', transformOrigin: '50% 100%' }}
              className={`swipe-card clay absolute inset-0 overflow-hidden rounded-[20px] ${
                top ? 'cursor-grab active:cursor-grabbing' : ''
              } ${top && enter ? 'swipe-enter' : ''}`}
              onAnimationEnd={top ? () => setEnter(false) : undefined}
            >
              <img
                src={asset(c.src)}
                alt={top ? c.alt : ''}
                draggable="false"
                loading={depth < 2 ? 'eager' : 'lazy'}
                className="size-full object-cover"
              />
              {!top && <span className="absolute inset-0 bg-black/10" aria-hidden="true" />}
            </figure>
          )
        })}
      </div>

      <div className="mt-7 min-h-[76px] text-center sm:mt-10 sm:min-h-[96px]" aria-live="polite">
        <p className="text-[18px] font-semibold tracking-[-0.02em] sm:text-[20px]">{card.title}</p>
        {card.meta && <p className="mt-1 text-[15px] text-muted">{card.meta}</p>}
        {card.credit && <p className="mt-1 text-[13px] text-muted">{card.credit}</p>}
        {card.link && (
          <a
            href={url(card.link.url)}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-[15px] font-medium text-accent-ink underline underline-offset-4"
          >
            {card.link.label} ↗
          </a>
        )}
      </div>

      <div className="mt-2 flex items-center justify-center gap-5 sm:mt-4">
        <button type="button" onClick={prev} aria-label="Previous photo" className="btn-clay press !size-12 !rounded-full !p-0">
          <LuArrowLeft className="size-5" />
        </button>
        <span className="min-w-[4.5rem] text-center text-[14px] tabular-nums text-muted">
          {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
        </span>
        <button type="button" onClick={next} aria-label="Next photo" className="btn-clay press !size-12 !rounded-full !p-0">
          <LuArrowRight className="size-5" />
        </button>
      </div>
    </div>
  )
}
