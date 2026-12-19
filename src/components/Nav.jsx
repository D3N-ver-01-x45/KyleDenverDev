import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { LuMoon, LuSun } from 'react-icons/lu'
import { scrollToId, useTheme } from '../lib/utils.js'

export default function Nav({ side = 'dev', links = [] }) {
  const { dark, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const bar = useRef(null) // Life side: reading progress line under the header

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      if (bar.current) {
        const max = document.documentElement.scrollHeight - window.innerHeight
        bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isDev = side === 'dev'

  return (
    <header
      className={
        isDev
          ? `sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
              scrolled ? 'border-line bg-bg/80' : 'border-transparent bg-bg/0'
            }`
          : 'life-nav sticky top-0 z-40 border-b border-line'
      }
    >
      <div className="mx-auto flex h-16 max-w-[1024px] items-center gap-2 px-5 sm:px-8">
        <button
          type="button"
          onClick={() => scrollToId('top')}
          className="font-mono text-[15px] tracking-tight"
          aria-label="Back to top"
        >
          ~/kyle<span className="text-accent-ink">.{isDev ? 'dev' : 'life'}</span>
        </button>

        <nav aria-label="Sections" className="ml-auto hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => scrollToId(l.id)}
              className="rounded-full px-3 py-2 text-sm text-muted transition-colors hover:text-ink"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={toggle}
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={dark ? 'Light mode' : 'Dark mode'}
          className={`grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink ${
            links.length ? 'ml-auto md:ml-1' : 'ml-auto'
          }`}
        >
          {dark ? <LuSun className="size-[18px]" /> : <LuMoon className="size-[18px]" />}
        </button>

        <Link
          to={isDev ? '/life' : '/'}
          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-accent px-4 text-sm font-medium text-on-accent press"
        >
          <span className="pill-slide inline-flex items-center gap-1.5">
            {isDev ? 'Dev' : 'Life'} <span aria-hidden="true">⇄</span> {isDev ? 'Life' : 'Dev'}
          </span>
        </Link>
      </div>
      {!isDev && <span ref={bar} className="read-progress" aria-hidden="true" />}
    </header>
  )
}
