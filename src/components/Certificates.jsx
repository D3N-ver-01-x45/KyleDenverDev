import { useMemo, useState } from 'react'
import { LuArrowUpRight } from 'react-icons/lu'
import { certificates } from '../data/profile.js'
import { asset, formatMonth } from '../lib/utils.js'
import Section from './Section.jsx'
import Icon from './Icon.jsx'

function Logo({ logo }) {
  // "comptia" etc. = brand icon, a single letter = letter tile
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-bg font-mono text-sm font-semibold text-accent-ink">
      {logo && logo.length > 1 ? <Icon name={logo} className="size-5" /> : logo}
    </span>
  )
}

export default function Certificates() {
  const [filter, setFilter] = useState('All')
  const sorted = useMemo(() => [...certificates].sort((a, b) => b.date.localeCompare(a.date)), [])
  const categories = ['All', ...new Set(sorted.map((c) => c.category))]
  const shown = filter === 'All' ? sorted : sorted.filter((c) => c.category === filter)

  return (
    <Section id="certificates" num="05" label="certifications">
      {categories.length > 2 && (
        <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter certificates">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                filter === c
                  ? 'border-accent bg-accent text-on-accent'
                  : 'border-line text-muted hover:border-accent/60 hover:text-ink'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <ul className="grid gap-2.5">
        {shown.map((c) => (
          <li key={c.title}>
            <a
              href={asset(c.file)}
              target="_blank"
              rel="noreferrer"
              data-cursor="view"
              className="group flex items-center gap-4 rounded-xl border border-line bg-surface px-4 py-3.5 transition-colors hover:border-accent/60"
            >
              <Logo logo={c.logo} />
              <span className="min-w-0 flex-1">
                <span className="block font-medium leading-snug">{c.title}</span>
                <span className="mt-0.5 block text-sm text-muted">
                  {c.issuer} · {formatMonth(c.date)}
                </span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 text-sm text-accent-ink">
                <span className="hidden sm:inline">View</span>
                <LuArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
