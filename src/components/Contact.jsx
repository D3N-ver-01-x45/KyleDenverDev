import { LuArrowUp, LuDownload, LuMail } from 'react-icons/lu'
import { contact, profile } from '../data/profile.js'
import { asset, email, scrollToId } from '../lib/utils.js'
import Section from './Section.jsx'
import CopyEmail from './CopyEmail.jsx'

const YEAR = new Date().getFullYear()

const ghost =
  'inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 font-medium transition-colors hover:border-accent/60 hover:text-accent-ink'

export default function Contact() {
  return (
    <Section id="contact" num="08" label="contact">
      <h3 className="text-[clamp(2.3rem,7vw,4rem)] font-bold leading-[1.04] tracking-[-0.035em]">{contact.heading}</h3>
      <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-muted">{contact.text}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <CopyEmail variant="button" />
        <a href={`mailto:${email()}`} className={ghost}>
          <LuMail className="size-4" /> Send an email
        </a>
        {profile.links.resume && (
          <a href={asset(profile.links.resume)} target="_blank" rel="noreferrer" className={ghost}>
            <LuDownload className="size-4" /> Resume
          </a>
        )}
      </div>
    </Section>
  )
}

export function Footer({ note = 'built with React + Tailwind' }) {
  return (
    <footer className="mx-auto flex max-w-[1024px] flex-wrap items-center gap-x-4 gap-y-2 px-5 pb-28 pt-10 font-mono text-xs text-muted sm:px-8">
      <span>
        © {YEAR} {profile.shortName} · {note}
      </span>
      <button
        type="button"
        onClick={() => scrollToId('top')}
        className="ml-auto inline-flex items-center gap-1 hover:text-ink"
      >
        back to top <LuArrowUp className="size-3.5" />
      </button>
    </footer>
  )
}
