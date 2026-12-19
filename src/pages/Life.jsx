import '@fontsource-variable/inter'
import { LuArrowDown, LuArrowUpRight } from 'react-icons/lu'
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
            <h1 className="mt-5 text-[clamp(2.5rem,5.6vw,4.75rem)] font-semibold leading-[1.03] tracking-[-0.045em]">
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
    <section id="about" className="mx-auto max-w-[1200px] scroll-mt-16 px-5 pt-16 sm:px-8 md:pt-28">
      <Kicker>{about.kicker}</Kicker>
      <div className="mt-6 max-w-[46rem]">
        {about.paragraphs.map((t, i) => (
          <p
            key={t}
            className={
              i === 0
                ? 'text-[clamp(1.45rem,2.8vw,2rem)] font-semibold leading-[1.22] tracking-[-0.025em]'
                : 'mt-5 text-[17px] leading-[1.6] text-muted sm:text-[18px]'
            }
          >
            {t}
          </p>
        ))}
      </div>

      <ul className="mt-12 grid gap-5 sm:grid-cols-3">
        {about.approach.map((a, i) => (
          <li key={a.title} className="clay life-card lift p-6">
            <p className="text-[13px] font-semibold tabular-nums text-accent-ink">{String(i + 1).padStart(2, '0')}</p>
            <p className="mt-2 text-[18px] font-semibold tracking-[-0.02em]">{a.title}</p>
            <p className="mt-2 text-[15px] leading-[1.55] text-muted">{a.text}</p>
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

        <section id="album" className="mx-auto max-w-[1200px] scroll-mt-16 px-5 pb-16 pt-10 sm:px-8 md:py-28">
          <div className="text-center">
            <div className="inline-flex">
              <Kicker>{album.kicker}</Kicker>
            </div>
            <h2 className="mt-3 text-[clamp(1.9rem,4.6vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
              {album.title}
            </h2>
            <p className="mt-1.5 text-[15px] text-muted sm:mt-3 sm:text-[17px]">{album.hint}</p>
          </div>
          <div className="lift mt-6 sm:mt-14">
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
