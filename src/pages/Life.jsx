import '@fontsource-variable/inter'
import { LuArrowDown, LuArrowUpRight, LuCheck, LuMessageCircle } from 'react-icons/lu'
import Nav from '../components/Nav.jsx'
import SwipeDeck from '../components/SwipeDeck.jsx'
import { Footer } from '../components/Contact.jsx'
import { asset, scrollToId, useReveal } from '../lib/utils.js'
import { cover, about, album, cards, links } from '../data/life.js'

// Life side: a magazine-style cover, About me, then the album as one swipeable deck of cards.

const openChat = () => window.dispatchEvent(new Event('kd:open-chat'))

function Cover() {
  const [l1, l2, l3] = cover.headline
  return (
    <section id="top" className="border-b border-line">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex items-center justify-between border-b border-line py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
          <span>{cover.issue[0]}</span>
          <span className="text-accent-ink">{cover.issue[1]}</span>
          <span className="hidden sm:inline">{cover.issue[2]}</span>
        </div>

        <div className="grid md:min-h-[min(760px,calc(100svh-120px))] md:grid-cols-[1fr_1.1fr]">
          {/* masthead + halo + cutout photo */}
          <div className="cover-art relative h-[430px] overflow-hidden select-none sm:h-[540px] md:order-2 md:h-auto">
            <span aria-hidden="true" className="cover-halo" />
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
          <div className="cover-copy relative z-10 -mt-20 self-center md:order-1 md:mt-0 md:py-16">
            <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-accent-ink">
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
              {cover.kicker}
            </p>
            <h1 className="mt-5 text-[clamp(2.6rem,5.4vw,4.75rem)] font-semibold leading-[1.03] tracking-[-0.04em]">
              {l1}
              <br />
              {l2}
              <br />
              <span className="text-accent-ink">{l3}</span>
            </h1>
            <p className="mt-6 max-w-[30rem] text-[17px] leading-[1.55] tracking-[-0.01em] text-muted sm:text-[19px]">
              {cover.overview}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => scrollToId('album')} className="btn-clay btn-primary press">
                Open the album <LuArrowDown className="size-[18px]" />
              </button>
              <button type="button" onClick={openChat} className="btn-clay press">
                Chat with me <LuMessageCircle className="size-[18px] text-accent-ink" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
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
  const ref = useReveal()
  return (
    <section id="about" ref={ref} className="reveal mx-auto max-w-[1200px] scroll-mt-16 px-5 pt-20 sm:px-8 md:pt-28">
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
        <figure className="clay life-card self-start p-7 sm:p-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-accent-ink">My tagline</p>
          <blockquote className="mt-4 text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
            “{about.tagline}”
          </blockquote>
          <figcaption className="mt-4 text-[16px] leading-[1.55] text-muted">{about.taglineNote}</figcaption>
        </figure>
      </div>

      <ul className="stagger mt-12 grid gap-5 sm:grid-cols-3">
        {about.approach.map((a) => (
          <li key={a.title} className="clay life-card p-6">
            <p className="text-[18px] font-semibold tracking-[-0.02em]">{a.title}</p>
            <p className="mt-2 text-[15px] leading-[1.55] text-muted">{a.text}</p>
          </li>
        ))}
      </ul>

      <p className="mt-12 text-[15px] font-semibold">{about.bringsTitle}</p>
      <ul className="mt-4 flex flex-wrap gap-2.5">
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
  const albumRef = useReveal()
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
          <div ref={albumRef} className="reveal mt-14">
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
