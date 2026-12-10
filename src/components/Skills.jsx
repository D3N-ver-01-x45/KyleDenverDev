import { stack, tools, toolsNote } from '../data/profile.js'
import Section from './Section.jsx'
import Icon from './Icon.jsx'
import { BRAND } from '../lib/brands.js'

export function Stack() {
  return (
    <Section id="stack" num="02" label="stack">
      <ul className="flex flex-wrap gap-2.5">
        {stack.map((s) => (
          <li
            key={s.id}
            style={{ '--brand': BRAND[s.id] }}
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 font-mono text-[13px] text-muted transition-colors hover:border-(--brand) hover:text-ink"
          >
            <span className="text-ink transition-colors group-hover:text-(--brand)">
              <Icon name={s.id} className="size-4" />
            </span>
            {s.label}
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function Tools() {
  return (
    <Section id="tools" num="03" label="tools I use">
      <ul className="flex flex-wrap gap-2.5">
        {tools.map((t) => (
          <li
            key={t.id}
            style={{ '--brand': BRAND[t.id] }}
            className="group inline-flex items-center gap-2.5 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium transition-colors hover:border-(--brand)"
          >
            <span className="text-ink transition-colors group-hover:text-(--brand)">
              <Icon name={t.id} className="size-[18px]" />
            </span>
            {t.label}
          </li>
        ))}
      </ul>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">{toolsNote}</p>
    </Section>
  )
}
