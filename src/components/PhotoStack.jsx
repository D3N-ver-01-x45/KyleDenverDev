import { useRef, useState } from 'react'
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu'
import { asset } from '../lib/utils.js'

// A pile of photo cards. Swipe or drag the top one away (or tap it) and it goes to the back.
// Each photo: { src, alt, caption }
const TILT = [-2.5, 3.5, -5, 4.5, -1.5, 6, -4, 2]
const SHOW = 4 // cards visible in the pile

export default function PhotoStack({ photos }) {
  const [order, setOrder] = useState(() => photos.map((_, i) => i))
  const [fly, setFly] = useState(null) // { dir } while the top card flies away
  const [drag, setDrag] = useState(null) // { x, y } while dragging
  const start = useRef(null)
  const moved = useRef(false)

  const top = order[0]
  const next = (dir = 1) => {
    if (fly) return
    setFly({ dir })
    setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]])
      setFly(null)
    }, 430)
  }
  const prev = () => {
    if (fly) return
    setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)])
  }

  const onDown = (e) => {
    if (fly) return
    start.current = { x: e.clientX, y: e.clientY, t: performance.now() }
    moved.current = false
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e) => {
    if (!start.current) return
    const x = e.clientX - start.current.x
    const y = e.clientY - start.current.y
    if (Math.abs(x) + Math.abs(y) > 6) moved.current = true
    setDrag({ x, y })
  }
  const onUp = (e) => {
    if (!start.current) return
    const dx = e.clientX - start.current.x
    const speed = Math.abs(dx) / Math.max(1, performance.now() - start.current.t)
    start.current = null
    setDrag(null)
    if (!moved.current) next(1)
    else if (Math.abs(dx) > 80 || speed > 0.6) next(dx > 0 ? 1 : -1)
  }

  const onKey = (e) => {
    if (e.key === 'ArrowRight') next(1)
    if (e.key === 'ArrowLeft') prev()
  }

  return (
    <div className="mx-auto w-full max-w-[320px] select-none">
      <div
        className="relative aspect-[4/5] outline-none [perspective:1000px]"
        tabIndex={0}
        role="region"
        aria-roledescription="photo stack"
        aria-label={`Photo ${top + 1} of ${photos.length}: ${photos[top].alt}`}
        onKeyDown={onKey}
      >
        {order
          .slice(0, SHOW)
          .map((idx, depth) => ({ idx, depth }))
          .reverse()
          .map(({ idx, depth }) => {
            const p = photos[idx]
            const isTop = depth === 0
            let transform = `translate(${depth * 6}px, ${depth * 8}px) rotate(${TILT[idx % TILT.length]}deg) scale(${1 - depth * 0.04})`
            let transition = 'transform 0.5s var(--spring), opacity 0.3s'
            let opacity = 1
            if (isTop && drag) {
              transform = `translate(${drag.x}px, ${drag.y * 0.4}px) rotate(${drag.x / 14}deg)`
              transition = 'none'
            } else if (isTop && fly) {
              transform = `translate(${fly.dir * 230}px, -18px) rotateY(${fly.dir * -82}deg) rotateZ(${fly.dir * 9}deg)`
              transition = 'transform 0.43s cubic-bezier(0.55, 0, 0.8, 0.4), opacity 0.2s ease-in 0.23s'
              opacity = 0
            } else if (depth === 1 && (drag || fly)) {
              // the next card rises a little as you pull the top one
              transform = `translate(3px, 4px) rotate(${TILT[idx % TILT.length] / 2}deg) scale(0.98)`
            }
            return (
              <figure
                key={idx}
                aria-hidden={!isTop}
                onPointerDown={isTop ? onDown : undefined}
                onPointerMove={isTop ? onMove : undefined}
                onPointerUp={isTop ? onUp : undefined}
                onPointerCancel={isTop ? onUp : undefined}
                style={{ transform, transition, opacity, zIndex: SHOW - depth, touchAction: isTop ? 'pan-y' : 'auto' }}
                className={`absolute inset-0 flex flex-col rounded-xl border border-line bg-surface p-2.5 pb-0 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)] ${
                  isTop ? 'cursor-grab active:cursor-grabbing' : ''
                }`}
              >
                <img
                  src={asset(p.src)}
                  alt={isTop ? p.alt : ''}
                  draggable="false"
                  loading={depth < 2 ? 'eager' : 'lazy'}
                  className="min-h-0 w-full flex-1 rounded-lg object-cover"
                />
                <figcaption className="line-clamp-2 px-1 py-2.5 text-center text-[13px] leading-snug text-muted">
                  {p.caption}
                </figcaption>
              </figure>
            )
          })}
      </div>

      <div className="mt-8 flex items-center justify-center gap-4 font-mono text-xs text-muted">
        <button type="button" onClick={prev} aria-label="Previous photo" className="press grid size-9 place-items-center rounded-full border border-line hover:text-ink">
          <LuChevronLeft className="size-4" />
        </button>
        <span aria-live="polite">
          {top + 1} / {photos.length}
        </span>
        <button type="button" onClick={() => next(1)} aria-label="Next photo" className="press grid size-9 place-items-center rounded-full border border-line hover:text-ink">
          <LuChevronRight className="size-4" />
        </button>
      </div>
      <p className="mt-2 text-center text-[12px] text-muted">Swipe, drag or tap the photo</p>
    </div>
  )
}
