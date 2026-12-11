import { LuArrowUpRight } from 'react-icons/lu'
import { projects } from '../data/profile.js'
import Section from './Section.jsx'

// Compact list. When screenshots exist, this can become a swipe row
// that reads the same `projects` data from profile.js.
export default function Projects() {
  return (
    <Section id="projects" num="01" label="projects">
      <ol className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
        {projects.map((p, i) => (
          <li
            key={p.title}
            className="group grid gap-x-5 gap-y-2 p-4 transition-colors duration-200 hover:bg-bg/60 sm:grid-cols-[2.5rem_1fr_auto] sm:items-start sm:p-5"
          >
            <span className="font-mono text-xs text-muted sm:pt-1">
              {String(i + 1).padStart(2, '0')}
            </span>

            <div className="min-w-0">
              <h3 className="text-base font-semibold leading-snug tracking-tight transition-colors group-hover:text-accent-ink sm:text-lg">
                {p.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-accent-ink">{p.tag}</p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{p.description}</p>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm sm:justify-end sm:pt-1">
              {p.links.length ? (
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
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
