import { useState } from 'react'
import { LuArrowUpRight } from 'react-icons/lu'
import { projects } from '../data/profile.js'
import { asset } from '../lib/utils.js'
import Section from './Section.jsx'

function Shot({ src, title }) {
  const [failed, setFailed] = useState(!src)
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-bg">
      {failed ? (
        <div className="placeholder-lines grid h-full place-items-center">
          <span className="rounded-full bg-bg px-3 py-1 font-mono text-xs text-muted">screenshot soon</span>
        </div>
      ) : (
        <img
          src={asset(src)}
          alt={`Screenshot of ${title}`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      )}
    </div>
  )
}

export default function Projects() {
  return (
    <Section id="projects" num="01" label="projects">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article
            key={p.title}
            className="group flex flex-col rounded-2xl border border-line bg-surface p-4 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60"
          >
            <Shot src={p.image} title={p.title} />
            <p className="mt-4 font-mono text-xs text-accent-ink">{p.tag}</p>
            <h3 className="mt-1.5 text-lg font-semibold leading-snug tracking-tight">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>
            <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 pt-4 text-sm">
              {p.links.length ? (
                p.links.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-accent-ink underline-offset-4 hover:underline"
                  >
                    {l.label} <LuArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                ))
              ) : (
                <span className="font-mono text-xs text-muted">links coming soon</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
