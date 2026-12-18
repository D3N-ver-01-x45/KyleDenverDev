import '@fontsource-variable/inter'
import { LuArrowDown, LuArrowUpRight, LuMessageCircle } from 'react-icons/lu'
import Nav from '../components/Nav.jsx'
import Decks from '../components/Decks.jsx'
import { Footer } from '../components/Contact.jsx'
import { asset, scrollToId, useReveal } from '../lib/utils.js'
import { cover, album, decks, links } from '../data/life.js'

// Life side: a magazine-style cover, a short overview, then the album as decks of cards.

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
                Chat with AI Kyle <LuMessageCircle className="size-[18px] text-accent-ink" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Life() {
  const albumRef = useReveal()
  return (
    <div className="life-type">
      <Nav side="life" links={[{ id: 'album', label: 'Album' }]} />
      <main>
        <Cover />

        <section id="album" className="mx-auto max-w-[1200px] scroll-mt-16 px-5 py-20 sm:px-8 md:py-28">
          <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-accent-ink">
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            {album.kicker}
          </p>
          <h2 className="mt-4 text-[clamp(2.2rem,4.6vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
            {album.title}
          </h2>
          <p className="mt-3 text-[17px] text-muted">{album.hint}</p>
          <div ref={albumRef} className="reveal mt-12">
            <Decks decks={decks} />
          </div>

          <div className="mt-20 flex flex-wrap gap-3">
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
