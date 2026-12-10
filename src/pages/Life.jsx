import { Link } from 'react-router'
import Nav from '../components/Nav.jsx'
import { Footer } from '../components/Contact.jsx'

// Placeholder — the real Life side (photocards, moments feed, writing) is the next brick.
const COMING = [
  ['01', 'photocards', 'ten moments from this year, each with a story on the back'],
  ['02', 'moments', 'a scrollable feed of short clips and photos'],
  ['03', 'writing', 'a few lines of my own'],
]

export default function Life() {
  return (
    <>
      <Nav side="life" />
      <main id="top" className="mx-auto w-full max-w-[1024px] px-5 sm:px-8">
        <section className="flex min-h-[calc(100dvh-10rem)] flex-col justify-center py-16">
          <p className="font-mono text-[13px] text-muted">off the keyboard</p>
          <h1 className="mt-4 text-[clamp(2.6rem,8.5vw,5.4rem)] font-bold leading-[1.02] tracking-[-0.04em]">
            The Life side
            <br />
            <span className="text-accent-ink">is being built.</span>
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted sm:text-lg">
            This is where the non-code part of me will live. Coming soon, brick by brick.
          </p>

          <ul className="mt-10 grid gap-3 sm:grid-cols-3">
            {COMING.map(([n, title, text]) => (
              <li key={n} className="rounded-2xl border border-line bg-surface p-5">
                <p className="font-mono text-[13px]">
                  <span className="text-accent-ink">{n}</span> <span className="text-muted">{title}</span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                <span className="mt-4 inline-block rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-muted">
                  soon
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Link
              to="/"
              className="inline-flex h-12 items-center rounded-full bg-accent px-6 font-medium text-on-accent transition-transform hover:scale-[1.03]"
            >
              ← Back to the Dev side
            </Link>
          </div>
        </section>
      </main>
      <Footer note="Life side" />
    </>
  )
}
