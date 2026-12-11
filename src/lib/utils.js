import { useCallback, useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile.js'

// Path to a file in /public that works on any hosting sub-folder.
export const asset = (p) => (p ? import.meta.env.BASE_URL + p.replace(/^\//, '') : '')

export const email = () => profile.email.join('@')

// 'YYYY-MM' -> 'Jul 2026'
export const formatMonth = (ym) => {
  const [y, m] = ym.split('-').map(Number)
  return new Date(y, m - 1, 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

// Smooth-scroll to a section (anchor links don't mix with the hash router).
export const scrollToId = (id) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// Keeps the mobile browser bar the same color as the page.
export const syncThemeColor = () => {
  const meta = document.querySelector('meta[name="theme-color"]')
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--c-bg').trim()
  if (meta && bg) meta.setAttribute('content', bg)
}

// ---- theme: follows the system, the toggle overrides it and is remembered ----
const readSaved = () => {
  try {
    return localStorage.getItem('theme')
  } catch {
    return null
  }
}
const save = (v) => {
  try {
    localStorage.setItem('theme', v)
  } catch {
    /* private mode — ignore */
  }
}

export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    syncThemeColor()
  }, [dark])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e) => {
      if (!readSaved()) setDark(e.matches)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const toggle = useCallback(() => {
    const next = !document.documentElement.classList.contains('dark')
    save(next ? 'dark' : 'light')
    const apply = () => {
      document.documentElement.classList.toggle('dark', next)
      syncThemeColor()
      setDark(next)
    }
    // Diagonal wipe between themes where the browser supports it
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (document.startViewTransition && !still) document.startViewTransition(apply)
    else apply()
  }, [])

  return { dark, toggle }
}

// ---- fade-up when a section scrolls into view ----
export function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-in')
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-in')
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return ref
}

// ---- copy to clipboard with a fallback for older browsers ----
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    let ok = false
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    }
    ta.remove()
    return ok
  }
}
