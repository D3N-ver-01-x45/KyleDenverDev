import { Fragment } from 'react'
import Nav from '../components/Nav.jsx'
import { Footer } from '../components/Contact.jsx'
import { asset, useReveal } from '../lib/utils.js'
import { article, infobox, sections, gallery, references, externalLinks } from '../data/life.js'

const LINK = 'text-[#1d6fb8] hover:underline underline-offset-2 dark:text-[#8fd0ff]'
const SERIF = 'font-serif'
const refNum = Object.fromEntries(references.map((r, i) => [r.id, i + 1]))
const isLocal = (url) => !/^https?:/.test(url) && !url.startsWith('#')
const href = (url) => (isLocal(url) ? asset(url) : url)

// Turns the mini markup from life.js into links, citations and bold text.
const TOKEN_SRC = /'''(.+?)'''|\[\[([^\]|]+)(?:\|([^\]]+))?\]\]|\[((?:https?:\/\/|#)[^\s\]]+) ([^\]]+)\]|\{\{ref:(\w+)\}\}/
function Wiki({ text }) {
  const out = []
  let last = 0
  let m
  const TOKEN = new RegExp(TOKEN_SRC.source, 'g')
  while ((m = TOKEN.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const k = m.index
    if (m[1]) out.push(<b key={k}>{m[1]}</b>)
    else if (m[2])
      out.push(
        <a key={k} className={LINK} target="_blank" rel="noreferrer" href={`https://en.wikipedia.org/wiki/${m[2].replace(/ /g, '_')}`}>
          {m[3] || m[2]}
        </a>,
      )
    else if (m[4])
      out.push(
        <a key={k} className={LINK} href={m[4]} {...(m[4].startsWith('#') ? {} : { target: '_blank', rel: 'noreferrer' })}>
          {m[5]}
        </a>,
      )
    else if (m[6] && refNum[m[6]])
      out.push(
        <sup key={k} className="ml-px text-[0.7em]">
          <a className={LINK} href={`#cite-${m[6]}`} onClick={jump(`cite-${m[6]}`)}>
            [{refNum[m[6]]}]
          </a>
        </sup>,
      )
    last = TOKEN.lastIndex
  }
  if (last < text.length) out.push(text.slice(last))
  return <>{out}</>
}

// HashRouter owns the # in the URL, so in-page jumps scroll with JS instead.
const jump = (id) => (e) => {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function H2({ id, children }) {
  return (
    <h2 id={id} className={`${SERIF} mt-10 scroll-mt-24 border-b border-line pb-1 text-[1.6rem] leading-tight`}>
      {children}
    </h2>
  )
}
function H3({ id, children }) {
  return (
    <h3 id={id} className="mt-6 scroll-mt-24 text-lg font-semibold">
      {children}
    </h3>
  )
}
function P({ text }) {
  return (
    <p className="mt-3 leading-[1.7]">
      <Wiki text={text} />
    </p>
  )
}

function Figure({ src, alt, caption, className = '' }) {
  return (
    <figure className={`card rounded-lg border border-line bg-surface p-1.5 ${className}`}>
      <a href={asset(src)} target="_blank" rel="noreferrer">
        <img src={asset(src)} alt={alt} loading="lazy" className="w-full rounded-md object-cover" />
      </a>
      <figcaption className="px-1 pb-0.5 pt-1.5 text-[13px] leading-snug text-muted">{caption}</figcaption>
    </figure>
  )
}

function Infobox() {
  return (
    <aside className="mb-6 w-full rounded-lg border border-line bg-surface p-3 text-[14px] md:float-right md:mb-4 md:ml-6 md:w-[300px]">
      <p className={`${SERIF} pb-2 text-center text-lg font-semibold`}>{article.title}</p>
      <img
        src={asset(infobox.image)}
        alt={infobox.imageAlt}
        className="aspect-[4/5] w-full rounded-md object-cover object-[center_40%]"
      />
      <p className="pt-1.5 text-center text-[13px] text-muted">{infobox.caption}</p>
      <table className="mt-3 w-full border-collapse">
        <tbody>
          {infobox.rows.map(([k, v]) => (
            <tr key={k} className="border-t border-line align-top">
              <th scope="row" className="w-[38%] py-1.5 pr-2 text-left font-semibold">
                {k}
              </th>
              <td className="py-1.5">
                <Wiki text={v} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </aside>
  )
}

function Contents() {
  const items = sections.flatMap((s, i) => {
    const top = { id: s.id, label: s.title, num: `${i + 1}` }
    const subs = [...(s.sub || []), ...(s.table ? [s.table] : [])].map((x, j) => ({
      id: x.id,
      label: x.title,
      num: `${i + 1}.${j + 1}`,
      sub: true,
    }))
    return [top, ...subs]
  })
  const n = sections.length
  const extra = [
    { id: 'gallery', label: 'Gallery', num: `${n + 1}` },
    { id: 'references', label: 'References', num: `${n + 2}` },
    { id: 'external-links', label: 'External links', num: `${n + 3}` },
  ]
  return (
    <details open className="my-5 inline-block min-w-[220px] rounded-lg border border-line bg-surface px-4 py-3 text-[14px]">
      <summary className="cursor-pointer font-semibold">Contents</summary>
      <ol className="mt-2 space-y-1">
        {[...items, ...extra].map((it) => (
          <li key={it.id} className={it.sub ? 'pl-5' : ''}>
            <a href={`#${it.id}`} onClick={jump(it.id)} className={LINK}>
              <span className="mr-1.5 text-muted">{it.num}</span>
              {it.label}
            </a>
          </li>
        ))}
      </ol>
    </details>
  )
}

function EventsTable({ table }) {
  return (
    <>
      <H3 id={table.id}>{table.title}</H3>
      <div className="thin-scroll mt-3 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-[14px]">
          <thead>
            <tr className="bg-surface">
              {table.columns.map((c) => (
                <th key={c} className="border border-line px-3 py-2 text-left font-semibold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, i) => (
                  <td key={i} className="border border-line px-3 py-2 align-top">
                    <Wiki text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default function Life() {
  const galleryRef = useReveal()
  return (
    <>
      <Nav side="life" />
      <main id="top" className="mx-auto w-full max-w-[1024px] px-5 pb-16 pt-8 sm:px-8">
        <div className="flex items-end justify-between gap-4 border-b border-line text-[13px]">
          <div className="flex">
            <span className="-mb-px rounded-t-md border border-b-surface border-line bg-surface px-3 py-1.5 font-medium">
              Article
            </span>
          </div>
          <a
            href="https://github.com/D3N-ver-01-x45/KyleDenverDev/commits/main"
            target="_blank"
            rel="noreferrer"
            className={`${LINK} pb-1.5`}
          >
            View history
          </a>
        </div>

        <article className="pt-5 text-[16px]">
          <h1 className={`${SERIF} border-b border-line pb-1 text-[clamp(1.9rem,5vw,2.4rem)] leading-tight`}>
            {article.title}
          </h1>
          <p className="mt-1.5 text-[13px] text-muted">From the Life side of ~/kyle · {article.shortDescription}</p>

          <div className="mt-5">
            <Infobox />
            {article.lead.map((t) => (
              <P key={t} text={t} />
            ))}
            <Contents />

            {sections.map((s) => (
              <section key={s.id}>
                <H2 id={s.id}>{s.title}</H2>
                {s.paragraphs.map((t) => (
                  <P key={t} text={t} />
                ))}
                {s.sub?.map((x) => (
                  <Fragment key={x.id}>
                    <H3 id={x.id}>{x.title}</H3>
                    {x.paragraphs.map((t) => (
                      <P key={t} text={t} />
                    ))}
                    {x.video && (
                      <figure className="mt-4 w-full max-w-[280px] rounded-lg border border-line bg-surface p-1.5">
                        <video
                          src={asset(x.video.src)}
                          poster={asset(x.video.poster)}
                          controls
                          muted
                          playsInline
                          preload="none"
                          className="w-full rounded-md"
                        />
                        <figcaption className="px-1 pb-0.5 pt-1.5 text-[13px] leading-snug text-muted">
                          {x.video.caption}
                        </figcaption>
                      </figure>
                    )}
                    {x.figure && <Figure {...x.figure} className="mt-4 max-w-[280px]" />}
                  </Fragment>
                ))}
                {s.table && <EventsTable table={s.table} />}
              </section>
            ))}

            <H2 id="gallery">Gallery</H2>
            <div ref={galleryRef} className="reveal stagger mt-4 grid grid-cols-2 items-start gap-3 md:grid-cols-4">
              {gallery.map((g) => (
                <Figure key={g.src} {...g} />
              ))}
            </div>

            <H2 id="references">References</H2>
            <ol className="mt-3 list-decimal space-y-1.5 pl-6 text-[14px]">
              {references.map((r) => (
                <li key={r.id} id={`cite-${r.id}`} className="scroll-mt-24 pl-1">
                  {r.text}{' '}
                  <a href={href(r.url)} target="_blank" rel="noreferrer" className={LINK}>
                    {r.source}
                  </a>
                </li>
              ))}
            </ol>

            <H2 id="external-links">External links</H2>
            <ul className="mt-3 list-disc space-y-1 pl-6 text-[14px]">
              {externalLinks.map(([label, url]) => (
                <li key={url}>
                  <a href={url} target="_blank" rel="noreferrer" className={LINK}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </main>
      <Footer note="Life side" />
    </>
  )
}
