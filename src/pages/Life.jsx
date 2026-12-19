import '@fontsource-variable/inter'
import { LuArrowDown, LuArrowUpRight, LuCheck } from 'react-icons/lu'
import Nav from '../components/Nav.jsx'
import SwipeDeck from '../components/SwipeDeck.jsx'
import { Footer } from '../components/Contact.jsx'
import { useEffect } from 'react'
import { asset, scrollToId } from '../lib/utils.js'
import { cover, about, album, cards, links } from '../data/life.js'

// Life side: a magazine-style cover, About me, then the album as one swipeable deck of cards.

function Cover() {
  return (
    <section id="top" className="border-b border-line">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex items-center justify-between border-b border-line py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
          <span>{cover.issue[0]}</span>
          <span className="text-accent-ink">{cover.issue[1]}</span>
          <span className="hidden sm:inline">{cover.issue[2]}</span>
        </div>

        <div className="grid md:min-h-[min(760px,calc(100svh-120px))] md:grid-cols-[1fr_1.1fr]">
          {/* masthead + cutout photo (the photo sits over the top edge of the card on phones) */}
          <div className="cover-art relative z-20 h-[430px] overflow-hidden select-none sm:h-[540px] md:order-2 md:h-auto">
            <span aria-hidden="true" className="masthead">
              KYLE
            </span>
            <img
              src={asset(cover.photo)}
              alt={cover.photoAlt}
              className="cover-photo"
              fetchPriority="high"
              draggable="false"
            />
          </div>

          {/* headline + overview (a clay sheet on phones) */}
          <div className="cover-copy relative z-10 -mt-3 self-center md:order-1 md:mt-0 md:py-16">
            <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-accent-ink">
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
              {cover.kicker}
            </p>
            <h1 className="mt-5 text-[clamp(2.9rem,6vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
              {cover.headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-6 max-w-[30rem] text-[17px] leading-[1.55] tracking-[-0.01em] text-muted sm:text-[19px]">
              {cover.overview}
            </p>
            <button
              type="button"
              onClick={() => scrollToId('about')}
              className="press mt-8 inline-flex items-center gap-2 text-[16px] font-medium text-accent-ink"
            >
              {cover.more} <LuArrowDown className="size-[18px]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

// Cards rise in (24px, fade) as they enter the screen
function useLift() {
  useEffect(() => {
    const els = [...document.querySelectorAll('.lift')]
    if (!('IntersectionObserver' in window)) return els.forEach((el) => el.classList.add('is-in'))
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Kicker({ children }) {
  return (
    <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-accent-ink">
      <span className="h-px w-10 bg-accent" aria-hidden="true" />
      {children}
    </p>
  )
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-[1200px] scroll-mt-16 px-5 pt-20 sm:px-8 md:pt-28">
      <Kicker>{about.kicker}</Kicker>
      <div className="mt-6 grid gap-10 md:grid-cols-[1.2fr_1fr] md:gap-14">
        <div>
          <p className="text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.03em]">{about.intro}</p>
          {about.story.map((t) => (
            <p key={t} className="mt-5 text-[17px] leading-[1.6] text-muted sm:text-[18px]">
              {t}
            </p>
          ))}
        </div>
        <figure className="clay life-card lift self-start p-7 sm:p-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent-ink">{about.taglineTitle}</p>
          <blockquote className="mt-4 text-[clamp(1.5rem,2.6vw,1.9rem)] font-semibold leading-[1.2] tracking-[-0.03em]">
            “{about.tagline}”
          </blockquote>
          <figcaption className="mt-4 text-[16px] leading-[1.55] text-muted">{about.taglineNote}</figcaption>
        </figure>
      </div>

      <ul className="mt-12 grid gap-5 sm:grid-cols-3">
        {about.approach.map((a) => (
          <li key={a.title} className="clay life-card lift p-6">
            <p className="text-[18px] font-semibold tracking-[-0.02em]">{a.title}</p>
            <p className="mt-2 text-[15px] leading-[1.55] text-muted">{a.text}</p>
          </li>
        ))}
      </ul>

      <p className="mt-12 text-[15px] font-semibold">{about.bringsTitle}</p>
      <ul className="lift mt-4 flex flex-wrap gap-2.5">
        {about.brings.map((b) => (
          <li key={b} className="clay inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px]">
            <LuCheck className="size-4 text-accent-ink" aria-hidden="true" />
            {b}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Life() {
  useLift()
  return (
    <div className="life-type">
      <Nav side="life" links={[{ id: 'about', label: 'About' }, { id: 'album', label: 'Album' }]} />
      <main>
        <Cover />

        <About />

        <section id="album" className="mx-auto max-w-[1200px] scroll-mt-16 px-5 py-20 sm:px-8 md:py-28">
          <div className="text-center">
            <div className="inline-flex">
              <Kicker>{album.kicker}</Kicker>
            </div>
            <h2 className="mt-4 text-[clamp(2.2rem,4.6vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
              {album.title}
            </h2>
            <p className="mt-3 text-[17px] text-muted">{album.hint}</p>
          </div>
          <div className="lift mt-14">
            <SwipeDeck cards={cards} />
          </div>

          <div className="mt-20 flex flex-wrap justify-center gap-3">
            {links.map(([label, url]) => (
              <a key={url} href={url} target="_blank" rel="noreferrer" className="btn-clay press">
                {label} <LuArrowUpRight className="size-[18px] text-accent-ink" />
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer note="Life side" />
    </div>
  )
}
