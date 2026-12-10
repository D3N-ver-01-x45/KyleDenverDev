import { useReveal } from '../lib/utils.js'

// Numbered section like "01 projects", fades up when scrolled into view.
export default function Section({ id, num, label, children }) {
  const ref = useReveal()
  return (
    <section id={id} ref={ref} aria-labelledby={`${id}-title`} className="reveal scroll-mt-24">
      <h2 id={`${id}-title`} className="mb-6 flex items-baseline gap-2.5 font-mono text-[13px]">
        <span className="text-accent-ink">{num}</span>
        <span className="text-muted">{label}</span>
      </h2>
      {children}
    </section>
  )
}

export function Chip({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-[13px] text-muted ${className}`}
    >
      {children}
    </span>
  )
}
