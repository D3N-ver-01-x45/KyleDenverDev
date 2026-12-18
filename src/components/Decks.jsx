import { useCallback, useEffect, useRef, useState } from 'react'
import { LuPlay, LuRefreshCw, LuX } from 'react-icons/lu'
import { asset } from '../lib/utils.js'

// The album as decks of cards.
// Closed: a neat stack. Hover fans it a little. Tap deals the deck out below.
// Each dealt card flips on tap: photo on the front, the story on the back.

// Card backs peek out behind the top card: rest pose -> fanned pose
const LAYERS = [
  { r: '-6deg', x: '-6px', y: '4px', fr: '-13deg', fx: '-26px', fy: '2px' },
  { r: '4deg', x: '6px', y: '2px', fr: '9deg', fx: '20px', fy: '-4px' },
]

function Deck({ deck, active, onOpen }) {
  const top = deck.cards[0]
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-expanded={active}
      aria-controls="deck-spread"
      className="deck group block w-full text-left"
    >
      <div className="relative mx-auto aspect-[3/4] w-[86%]">
        {LAYERS.map((l, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="deck-layer card-back"
            style={{ '--r': l.r, '--x': l.x, '--y': l.y, '--fr': l.fr, '--fx': l.fx, '--fy': l.fy }}
          />
        ))}
        <span className="deck-layer deck-top clay overflow-hidden" style={{ '--fy': '-10px', '--fr': '-1.5deg' }}>
          <img src={asset(top.src)} alt="" loading="lazy" className="size-full object-cover" />
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent px-4 pb-4 pt-14 text-white">
            <span className="block text-[19px] font-semibold tracking-[-0.02em]">{deck.name}</span>
            <span className="block text-[13px] text-white/80">{deck.cards.length} cards</span>
          </span>
        </span>
      </div>
      <p className="mt-6 text-center text-[14px] text-muted">{deck.note}</p>
    </button>
  )
}

function FlipCard({ card, deckName, i }) {
  const [flipped, setFlipped] = useState(false)
  const toggle = () => setFlipped((f) => !f)
  const onKey = (e) => {
    if (e.target !== e.currentTarget) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggle()
    }
  }
  const url = (u) => (/^https?:/.test(u) ? u : asset(u))
  return (
    <li className="deal w-[72vw] max-w-[280px] shrink-0 snap-center" style={{ '--i': i }}>
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${card.title}. ${flipped ? 'Showing the story, tap for the photo' : 'Tap to read the story'}`}
        onClick={toggle}
        onKeyDown={onKey}
        data-flipped={flipped}
        className="flip block w-full cursor-pointer"
      >
        <div className="flip-inner">
          <div className="flip-face clay">
            <img src={asset(card.src)} alt={card.alt} loading="lazy" className="size-full object-cover" />
            {card.video && (
              <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-[#14233D] shadow-lg backdrop-blur">
                <LuPlay className="ml-0.5 size-5" />
              </span>
            )}
            <span className="absolute bottom-3 right-3 grid size-8 place-items-center rounded-full bg-black/45 text-white backdrop-blur">
              <LuRefreshCw className="size-3.5" />
            </span>
          </div>
          <div className="flip-face flip-back clay flex flex-col p-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-ink">{deckName}</span>
            <span className="mt-3 text-[22px] font-semibold leading-tight tracking-[-0.02em]">{card.title}</span>
            {card.meta && <span className="mt-1.5 text-[14px] text-muted">{card.meta}</span>}
            {card.detail && <span className="mt-4 text-[16px] leading-relaxed">{card.detail}</span>}
            {card.link && (
              <a
                href={url(card.link.url)}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="mt-4 self-start text-[15px] font-medium text-accent-ink underline underline-offset-4"
              >
                {card.link.label} ↗
              </a>
            )}
            <span className="mt-auto pt-4 text-[12px] text-muted">{card.credit || 'Tap to flip back'}</span>
          </div>
        </div>
      </div>
    </li>
  )
}

function Spread({ deck, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div id="deck-spread" ref={ref} className="spread clay mt-12 scroll-mt-24 rounded-[28px] p-5 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[26px] font-semibold tracking-[-0.025em]">{deck.name}</h3>
          <p className="mt-1 text-[14px] text-muted">
            {deck.cards.length} cards · tap one to flip it
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Put the deck back"
          className="press grid size-11 shrink-0 place-items-center rounded-full bg-bg text-muted hover:text-ink"
        >
          <LuX className="size-5" />
        </button>
      </div>
      <ul className="thin-scroll -mx-5 mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 pt-2 sm:mx-0 sm:px-0">
        {deck.cards.map((c, i) => (
          <FlipCard key={c.src} card={c} deckName={deck.name} i={i} />
        ))}
      </ul>
    </div>
  )
}

export default function Decks({ decks }) {
  const [openId, setOpenId] = useState(null)
  const open = decks.find((d) => d.id === openId)
  const close = useCallback(() => setOpenId(null), [])
  return (
    <div>
      <div className="stagger grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4 md:gap-x-10">
        {decks.map((d) => (
          <Deck key={d.id} deck={d} active={openId === d.id} onOpen={() => setOpenId((id) => (id === d.id ? null : d.id))} />
        ))}
      </div>
      {open && <Spread key={open.id} deck={open} onClose={close} />}
    </div>
  )
}
