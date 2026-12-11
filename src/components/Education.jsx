import { education } from '../data/profile.js'
import Section from './Section.jsx'

export default function Education() {
  return (
    <Section id="education" num="06" label="education">
      <ol className="stagger relative grid gap-6 border-l border-line pl-6 sm:border-0 sm:pl-0">
        {education.map((e) => (
          <li key={e.school} className="relative grid gap-1 sm:grid-cols-[150px_1fr] sm:gap-6">
            <span
              className="absolute -left-[29px] top-1.5 size-2.5 rounded-full border-2 border-bg bg-accent sm:hidden"
              aria-hidden="true"
            />
            <span className="font-mono text-[13px] text-muted sm:pt-0.5">{e.years}</span>
            <span>
              <span className="block font-medium">{e.school}</span>
              <span className="mt-0.5 block text-sm text-muted">{e.detail}</span>
            </span>
          </li>
        ))}
      </ol>
    </Section>
  )
}
