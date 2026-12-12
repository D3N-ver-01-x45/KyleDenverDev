import { useState } from 'react'
import { LuArrowUpRight } from 'react-icons/lu'
import { certificates, languages, profile, projects } from '../data/profile.js'
import { asset } from '../lib/utils.js'
import Icon from './Icon.jsx'
import { BRAND } from '../lib/brands.js'
import CopyEmail from './CopyEmail.jsx'
import PixelAvatar from './PixelAvatar.jsx'
import { TypedLabel, TypedHeadline } from './TypedHero.jsx'

function Avatar() {
  const [failed, setFailed] = useState(false)
  const ring = 'size-28 sm:size-44 shrink-0 rounded-full ring-2 ring-accent ring-offset-4 ring-offset-bg'
  if (failed || !profile.photo) {
    return (
      <div className={`${ring} grid place-items-center bg-surface text-2xl font-bold text-accent-ink`} aria-hidden="true">
        KD
      </div>
    )
  }
  return (
    <PixelAvatar
      src={asset(profile.photo)}
      art={profile.avatarArt ? asset(profile.avatarArt) : undefined}
      alt={profile.name}
      onError={() => setFailed(true)}
      className={`${ring} block`}
    />
  )
}

function ExtLink({ href, icon, children }) {
  if (!href) return null
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 text-[15px] text-accent-ink underline-offset-4 hover:underline"
    >
      {icon && <Icon name={icon} className="size-4" />}
      {children}
      <LuArrowUpRight className="size-4" aria-hidden="true" />
    </a>
  )
}

export default function Hero() {
  const stats = [
    { value: certificates.length, label: 'certificates' },
    { value: profile.codingSince, label: 'learning since' },
    { value: projects.length, label: 'featured projects' },
  ]

  return (
    <section id="top" className="scroll-mt-24 pb-20 pt-10 sm:pb-28 sm:pt-16">
      <div className="flex items-center gap-5 sm:gap-8">
        <Avatar />
        <div>
          <ul className="flex items-center" aria-label="Languages I write">
            {languages.map((l, i) => (
              <li
                key={l.id}
                title={l.label}
                style={{ '--brand': BRAND[l.id], zIndex: i }}
                className="-ml-3 grid size-12 place-items-center rounded-xl border-[3px] border-bg bg-surface text-ink transition-all duration-200 first:ml-0 hover:z-10 hover:-translate-y-1.5 hover:text-(--brand) sm:size-14"
              >
                <Icon name={l.id} className="size-6 sm:size-7" />
                <span className="sr-only">{l.label}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2.5 font-mono text-xs text-muted">
            {languages.map((l) => l.label.toLowerCase()).join(' · ')}
          </p>
        </div>
      </div>

      <TypedLabel text={profile.label} className="mt-9 font-mono text-[13px] text-muted" />

      <TypedHeadline
        lines={profile.headline}
        rotate={profile.headlineRotate ?? ['build it.', 'debug it.', 'learn it.']}
        accentClass="text-accent-ink"
        className="mt-4 text-[clamp(2.6rem,8.5vw,5.4rem)] font-bold leading-[1.02] tracking-[-0.04em]"
      />

      <p className="mt-6 max-w-[40rem] text-[17px] leading-relaxed text-muted sm:text-lg">{profile.bio}</p>

      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
        <ExtLink href={profile.links.github} icon="github">
          GitHub
        </ExtLink>
        <ExtLink href={profile.links.linkedin} icon="linkedin">
          LinkedIn
        </ExtLink>
        <CopyEmail />
      </div>

      <dl className="mt-11 flex flex-wrap gap-x-12 gap-y-6">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse">
            <dt className="mt-1 font-mono text-xs text-muted">{s.label}</dt>
            <dd className="text-4xl font-bold tracking-tight">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
