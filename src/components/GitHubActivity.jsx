import { useEffect, useRef, useState } from 'react'
import { LuArrowUpRight } from 'react-icons/lu'
import { profile } from '../data/profile.js'
import Section from './Section.jsx'
import Icon from './Icon.jsx'

const CACHE_KEY = 'gh-cache-v1'
const okJson = (res) => {
  if (!res.ok) throw new Error(String(res.status))
  return res.json()
}

// Live data straight from GitHub (no key needed). Cached for 30 min per visit.
async function loadGitHub(user) {
  try {
    const c = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null')
    if (c && c.user === user && Date.now() - c.t < 30 * 60 * 1000) return c.data
  } catch {
    /* ignore */
  }
  const [u, r, cal] = await Promise.allSettled([
    fetch(`https://api.github.com/users/${user}`).then(okJson),
    fetch(`https://api.github.com/users/${user}/repos?sort=pushed&per_page=12`).then(okJson),
    fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`).then(okJson),
  ])
  const data = {
    user: u.status === 'fulfilled' ? { repos: u.value.public_repos, url: u.value.html_url } : null,
    repos:
      r.status === 'fulfilled'
        ? r.value
            .filter((x) => !x.fork && x.name.toLowerCase() !== user.toLowerCase())
            .slice(0, 4)
            .map((x) => ({ name: x.name, url: x.html_url, description: x.description, language: x.language }))
        : [],
    calendar:
      cal.status === 'fulfilled' && Array.isArray(cal.value.contributions)
        ? { total: cal.value.total?.lastYear ?? null, days: cal.value.contributions }
        : null,
  }
  if (data.user || data.calendar) {
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ user, t: Date.now(), data }))
    } catch {
      /* ignore */
    }
  }
  return data
}

const LEVEL_OPACITY = [1, 0.35, 0.55, 0.78, 1]
const cellStyle = (level) =>
  level > 0
    ? { background: 'var(--c-accent)', opacity: LEVEL_OPACITY[level] }
    : { background: 'var(--c-line)' }

function Graph({ days }) {
  const ref = useRef(null)
  useEffect(() => {
    if (ref.current) ref.current.scrollLeft = ref.current.scrollWidth // show the latest weeks first on phones
  }, [days])
  const pad = new Date(`${days[0].date}T00:00:00`).getDay()
  const cells = [...Array(pad).fill(null), ...days]
  return (
    <div ref={ref} className="thin-scroll overflow-x-auto pb-2">
      <div className="grid w-max grid-flow-col grid-rows-7 gap-[3px]" role="img" aria-label="GitHub contribution graph for the last year">
        {cells.map((d, i) =>
          d ? (
            <span
              key={d.date}
              title={`${d.count} contribution${d.count === 1 ? '' : 's'} on ${d.date}`}
              className="gh-cell size-[11px] rounded-[3px]"
              style={{ ...cellStyle(d.level), '--d': `${Math.floor(i / 7) * 9 + (i % 7) * 18}ms` }}
            />
          ) : (
            <span key={`pad-${i}`} className="size-[11px]" />
          ),
        )}
      </div>
    </div>
  )
}

export default function GitHubActivity() {
  const user = profile.githubUser
  const [state, setState] = useState({ status: 'loading', data: null })

  useEffect(() => {
    let alive = true
    loadGitHub(user)
      .then((data) => alive && setState({ status: data.user || data.calendar ? 'ready' : 'error', data }))
      .catch(() => alive && setState({ status: 'error', data: null }))
    return () => {
      alive = false
    }
  }, [user])

  const { status, data } = state
  const profileUrl = data?.user?.url || `https://github.com/${user}`

  return (
    <Section id="github" num="07" label="github">
      <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <a
            href={profileUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm hover:text-accent-ink"
          >
            <Icon name="github" className="size-4" />@{user}
          </a>
          <span className="font-mono text-xs text-muted">
            {status === 'loading'
              ? 'loading live data…'
              : [
                  data?.calendar?.total != null && `${data.calendar.total} contributions in the last year`,
                  data?.user && `${data.user.repos} public repos`,
                ]
                  .filter(Boolean)
                  .join(' · ')}
          </span>
          <span className="ml-auto font-mono text-[11px] text-muted">live from GitHub</span>
        </div>

        {status === 'loading' && <div className="h-[101px] animate-pulse rounded-lg bg-line/50" />}
        {status === 'ready' && data.calendar && <Graph days={data.calendar.days} />}
        {status === 'error' && (
          <p className="text-sm text-muted">
            Couldn&apos;t load GitHub right now.{' '}
            <a href={profileUrl} target="_blank" rel="noreferrer" className="text-accent-ink underline-offset-4 hover:underline">
              View my profile ↗
            </a>
          </p>
        )}
        {status === 'ready' && data.calendar && (
          <div className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[11px] text-muted" aria-hidden="true">
            less
            {[0, 1, 2, 3, 4].map((l) => (
              <span key={l} className="size-[11px] rounded-[3px]" style={cellStyle(l)} />
            ))}
            more
          </div>
        )}
      </div>

      {status === 'ready' && data.repos.length > 0 && (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {data.repos.map((r) => (
            <li key={r.name}>
              <a
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col rounded-xl border border-line bg-surface p-4 transition-colors hover:border-accent/60"
              >
                <span className="flex items-center gap-2 font-mono text-sm">
                  {r.name}
                  <LuArrowUpRight className="ml-auto size-4 text-accent-ink" aria-hidden="true" />
                </span>
                {r.description && <span className="mt-1.5 line-clamp-2 text-sm text-muted">{r.description}</span>}
                {r.language && (
                  <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                    <span className="size-2 rounded-full bg-accent" /> {r.language}
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}
