import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { LuArrowUpRight, LuPlay, LuX } from 'react-icons/lu'
import { projects } from '../data/profile.js'
import { asset } from '../lib/utils.js'
import Section from './Section.jsx'

// A project with an `image` that exists gets the big showcase card (desktop + phone screenshots).
// Put a phone screenshot next to it named like the image plus "-mobile" (csc-reviewer-mobile.png).
// A mobile app can list phone screenshots instead: screens: ['images/projects/rage-1.png', ...]
//   → the card shows them as a fan of phones.
// Projects without screenshots stay as compact cards.
const liveUrl = (p) => p.links.find((l) => /live|demo|site/i.test(l.label))?.url
const mobileOf = (src) => src.replace(/(\.\w+)$/, '-mobile$1')

function useImageExists(src) {
  const [ok, setOk] = useState(null)
  useEffect(() => {
    if (!src) return
    const img = new Image()
    img.onload = () => setOk(true)
    img.onerror = () => setOk(false)
    img.src = asset(src)
  }, [src])
  return src ? ok : false
}

// Phones have no hover, so on touch screens a card "hovers" itself
// while it sits in the middle of the screen.
function useTouchActive() {
  const ref = useRef(null)
  const [active, setActive] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia('(hover: none)').matches) return
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), {
      rootMargin: '-35% 0px -35% 0px',
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, active]
}

function Links({ p }) {
  return p.links.length ? (
    p.links.map((l) => (
      <a
        key={l.url}
        href={l.url}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1 whitespace-nowrap text-accent-ink underline-offset-4 hover:underline"
      >
        {l.label} <LuArrowUpRight className="size-4" aria-hidden="true" />
      </a>
    ))
  ) : (
    <span className="whitespace-nowrap font-mono text-xs text-muted">links soon</span>
  )
}

function Preview({ url, title, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])
  // portal to <body> so the hover-lifted card can't trap the popup inside it
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} live preview`}
      className="fixed inset-0 z-[60] grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="page-in flex h-[min(760px,92dvh)] w-[min(400px,100%)] flex-col overflow-hidden rounded-[28px] border-[6px] border-[#1d1d1d] bg-black shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 bg-[#1d1d1d] px-3 pb-1.5 font-mono text-[11px] text-white/70">
          <span className="truncate">{url.replace(/^https?:\/\//, '')}</span>
          <span className="flex items-center gap-1">
            <a href={url} target="_blank" rel="noreferrer" className="press grid size-7 place-items-center rounded-full hover:bg-white/10" aria-label="Open in new tab">
              <LuArrowUpRight className="size-4" />
            </a>
            <button type="button" onClick={onClose} className="press grid size-7 place-items-center rounded-full hover:bg-white/10" aria-label="Close preview">
              <LuX className="size-4" />
            </button>
          </span>
        </div>
        <iframe src={url} title={`${title} live preview`} className="min-h-0 w-full flex-1 bg-white" />
      </div>
    </div>,
    document.body,
  )
}

function Showcase({ p, n }) {
  const live = liveUrl(p)
  const [open, setOpen] = useState(false)
  const hasPhone = useImageExists(mobileOf(p.image))
  const [ref, active] = useTouchActive()
  return (
    <li ref={ref} data-active={active} className="card group grid overflow-hidden rounded-2xl border border-line bg-surface md:grid-cols-[1fr_1.15fr]">
      <div className="flex flex-col p-5 sm:p-6">
        <span className="font-mono text-xs text-muted transition-colors group-hover:text-accent-ink group-data-[active=true]:text-accent-ink">{n} · featured</span>
        <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">{p.title}</h3>
        <p className="mt-1 font-mono text-xs text-accent-ink">{p.tag}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5 text-sm">
          {live && (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="press inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 font-medium text-black"
            >
              <LuPlay className="size-3.5" aria-hidden="true" /> Try it here
            </button>
          )}
          <Links p={p} />
        </div>
      </div>

      {/* desktop screenshot in a browser frame, phone screenshot overlapping it */}
      <div className="relative h-[260px] overflow-hidden bg-bg/60 px-5 pt-5 sm:h-[320px] md:h-auto md:min-h-[320px] md:px-6 md:pt-6">
        <div className="absolute inset-x-5 bottom-0 top-5 translate-y-3 overflow-hidden rounded-t-xl border border-b-0 border-line bg-surface shadow-xl transition-transform duration-500 [transition-timing-function:var(--spring)] group-hover:translate-y-0 group-data-[active=true]:translate-y-0 md:inset-x-6 md:top-6">
          <div className="flex gap-1.5 border-b border-line px-3 py-2">
            <span className="size-2 rounded-full bg-muted/40" />
            <span className="size-2 rounded-full bg-muted/40" />
            <span className="size-2 rounded-full bg-muted/40" />
          </div>
          <img src={asset(p.image)} alt={`${p.title} on desktop`} loading="lazy" className="w-full object-cover object-top" />
        </div>
        {hasPhone && (
          <img
            src={asset(mobileOf(p.image))}
            alt={`${p.title} on a phone`}
            loading="lazy"
            className="float absolute -bottom-10 right-4 w-[28%] max-w-[140px] rotate-[4deg] rounded-[18px] border-[4px] border-[#1d1d1d] shadow-2xl transition-transform duration-500 [transition-timing-function:var(--spring)] group-hover:-translate-y-4 group-data-[active=true]:-translate-y-4 group-hover:rotate-0 group-data-[active=true]:rotate-0 sm:right-8"
          />
        )}
      </div>

      {open && live && <Preview url={live} title={p.title} onClose={() => setOpen(false)} />}
    </li>
  )
}

function PhoneShowcase({ p, n }) {
  const shots = p.screens.slice(0, 3)
  const [ref, active] = useTouchActive()
  // middle phone in front, the others fanned out behind it
  const pose = shots.length === 1 ? [''] : shots.length === 2
    ? ['-rotate-6 -translate-x-[38%] group-hover:-translate-x-[48%] group-data-[active=true]:-translate-x-[48%] group-hover:-rotate-[9deg] group-data-[active=true]:-rotate-[9deg]', 'rotate-6 translate-x-[38%] group-hover:translate-x-[48%] group-data-[active=true]:translate-x-[48%] group-hover:rotate-[9deg] group-data-[active=true]:rotate-[9deg]']
    : [
        '-rotate-[8deg] -translate-x-[62%] translate-y-4 group-hover:-translate-x-[78%] group-data-[active=true]:-translate-x-[78%] group-hover:-rotate-[12deg] group-data-[active=true]:-rotate-[12deg]',
        'z-10 group-hover:-translate-y-2 group-data-[active=true]:-translate-y-2',
        'rotate-[8deg] translate-x-[62%] translate-y-4 group-hover:translate-x-[78%] group-data-[active=true]:translate-x-[78%] group-hover:rotate-[12deg] group-data-[active=true]:rotate-[12deg]',
      ]
  return (
    <li ref={ref} data-active={active} className="card group grid overflow-hidden rounded-2xl border border-line bg-surface md:grid-cols-[1fr_1.15fr]">
      <div className="flex flex-col p-5 sm:p-6">
        <span className="font-mono text-xs text-muted transition-colors group-hover:text-accent-ink group-data-[active=true]:text-accent-ink">{n} · featured</span>
        <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">{p.title}</h3>
        <p className="mt-1 font-mono text-xs text-accent-ink">{p.tag}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5 text-sm">
          <Links p={p} />
        </div>
      </div>
      <div className="relative grid h-[340px] place-items-center overflow-hidden bg-bg/60 sm:h-[380px] md:h-auto md:min-h-[380px]">
        {shots.map((src, i) => (
          <img
            key={src}
            src={asset(src)}
            alt={`${p.title} screen ${i + 1}`}
            loading="lazy"
            style={{ animationDelay: `${i * -1.3}s` }}
            className={`float absolute w-[32%] max-w-[170px] rounded-[20px] border-[4px] border-[#1d1d1d] shadow-2xl transition-transform duration-500 [transition-timing-function:var(--spring)] ${pose[i]}`}
          />
        ))}
      </div>
    </li>
  )
}

function Compact({ p, n }) {
  return (
    <li className="card group grid gap-x-5 gap-y-2 rounded-2xl border border-line bg-surface p-4 sm:grid-cols-[2.5rem_1fr_auto] sm:items-start sm:p-5">
      <span className="font-mono text-xs text-muted transition-colors group-hover:text-accent-ink group-data-[active=true]:text-accent-ink sm:pt-1">{n}</span>
      <div className="min-w-0">
        <h3 className="text-base font-semibold leading-snug tracking-tight transition-colors group-hover:text-accent-ink group-data-[active=true]:text-accent-ink sm:text-lg">{p.title}</h3>
        <p className="mt-1 font-mono text-xs text-accent-ink">{p.tag}</p>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{p.description}</p>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm sm:justify-end sm:pt-1">
        <Links p={p} />
      </div>
    </li>
  )
}

function ProjectItem({ p, n }) {
  const hasScreens = useImageExists(p.screens?.[0])
  const hasShot = useImageExists(p.image)
  if (hasScreens) return <PhoneShowcase p={p} n={n} />
  return hasShot ? <Showcase p={p} n={n} /> : <Compact p={p} n={n} />
}

export default function Projects() {
  return (
    <Section id="projects" num="01" label="projects">
      <ol className="stagger grid gap-3">
        {projects.map((p, i) => (
          <ProjectItem key={p.title} p={p} n={String(i + 1).padStart(2, '0')} />
        ))}
      </ol>
    </Section>
  )
}
