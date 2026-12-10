import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { certificates, linuxSkills, neofetch, profile, projects, stack } from '../data/profile.js'
import { email, formatMonth } from '../lib/utils.js'
import Section, { Chip } from './Section.jsx'
import Icon from './Icon.jsx'

const COMMANDS = ['help', 'whoami', 'projects', 'skills', 'certs', 'contact', 'neofetch', 'uname', 'date', 'echo', 'ls', 'cat', 'life', 'clear']

const HELP = [
  'available commands:',
  '  whoami     who I am',
  '  projects   things I built',
  '  skills     my stack',
  '  certs      certificates',
  '  contact    how to reach me',
  '  neofetch   my setup',
  '  ls, cat    look around',
  '  life       flip to the Life side',
  '  clear      clear the screen',
]

// Returns output lines for a command. Strings = normal output, { err } = error line.
function run(input, navigate) {
  const [cmd = '', ...args] = input.trim().split(/\s+/)
  switch (cmd.toLowerCase()) {
    case '':
      return []
    case 'help':
      return HELP
    case 'whoami':
      return [profile.name, '3rd-year BS Computer Science · UST-Legazpi · Albay, PH']
    case 'projects':
      return projects.map((p, i) => `${String(i + 1).padStart(2, '0')}  ${p.title} — ${p.tag}`)
    case 'skills':
      return [stack.map((s) => s.label).join(' · ')]
    case 'certs':
      return certificates.map((c) => `${formatMonth(c.date)}  ${c.title} · ${c.issuer}`)
    case 'contact':
      return [`email   ${email()}`, `github  ${profile.links.github.replace('https://', '')}`]
    case 'neofetch':
      return neofetch.map(([k, v]) => `${k.padEnd(8)}${v}`)
    case 'uname':
      return [args.includes('-o') || args.includes('-a') ? 'GNU/Linux' : 'Linux']
    case 'date':
      return [new Date().toString()]
    case 'echo':
      return [args.join(' ')]
    case 'ls':
      return ['projects/  certificates/  life/  README.md']
    case 'cat':
      if ((args[0] || '').toLowerCase() === 'readme.md') return ["# hi, I'm Kyle", 'type "help" to look around.']
      return [{ err: `cat: ${args[0] || '(missing file)'}: no such file` }]
    case 'sudo':
      return [{ err: 'nice try — permission denied.' }]
    case 'exit':
      return ['there is no exit. try "life" instead.']
    case 'life':
      setTimeout(() => navigate('/life'), 450)
      return ['flipping to the Life side…']
    default:
      return [{ err: `command not found: ${cmd} — type "help"` }]
  }
}

let uid = 0
const toLines = (out) =>
  out.map((o) => (typeof o === 'string' ? { k: ++uid, type: 'out', text: o } : { k: ++uid, type: 'err', text: o.err }))

const INTRO = [
  { k: ++uid, type: 'out', text: 'welcome — this is a real terminal. click and type a command.' },
  { k: ++uid, type: 'cmd', text: 'neofetch' },
  ...toLines(run('neofetch')),
  { k: ++uid, type: 'out', text: 'type "help" to see everything I can do.' },
]

export default function TerminalSection() {
  const navigate = useNavigate()
  const [lines, setLines] = useState(INTRO)
  const [value, setValue] = useState('')
  const [history, setHistory] = useState([])
  const [cursor, setCursor] = useState(-1)
  const inputRef = useRef(null)
  const logRef = useRef(null)

  useEffect(() => {
    const el = logRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lines])

  const submit = (e) => {
    e.preventDefault()
    const input = value
    setValue('')
    setCursor(-1)
    if (input.trim()) setHistory((h) => [input, ...h].slice(0, 30))
    if (input.trim().toLowerCase() === 'clear') {
      setLines([])
      return
    }
    setLines((ls) => [...ls, { k: ++uid, type: 'cmd', text: input }, ...toLines(run(input, navigate))])
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault()
      const next = Math.min(cursor + 1, history.length - 1)
      setCursor(next)
      setValue(history[next])
    } else if (e.key === 'ArrowDown' && cursor >= 0) {
      e.preventDefault()
      const next = cursor - 1
      setCursor(next)
      setValue(next >= 0 ? history[next] : '')
    } else if (e.key === 'Tab' && value.trim()) {
      const match = COMMANDS.find((c) => c.startsWith(value.trim().toLowerCase()))
      if (match) {
        e.preventDefault()
        setValue(match)
      }
    }
  }

  return (
    <Section id="terminal" num="04" label="os & terminal">
      <div
        data-cursor="text"
        onClick={() => inputRef.current?.focus({ preventScroll: true })}
        className="overflow-hidden rounded-2xl border border-line bg-surface transition-colors focus-within:border-accent/60"
      >
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="ml-1.5 truncate font-mono text-xs text-muted">kyle@mint: ~ — interactive</span>
          <span className="ml-auto hidden shrink-0 rounded-full border border-accent px-2.5 py-0.5 font-mono text-[11px] text-accent-ink sm:inline">
            click &amp; type help
          </span>
        </div>

        <div
          ref={logRef}
          role="log"
          aria-live="polite"
          aria-label="Terminal output"
          className="thin-scroll max-h-[340px] min-h-[220px] overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed sm:px-5"
        >
          {lines.map((l) => (
            <div
              key={l.k}
              className={`whitespace-pre-wrap break-words ${
                l.type === 'cmd' ? 'mt-2 text-ink first:mt-0' : l.type === 'err' ? 'text-red-500' : 'text-muted'
              }`}
            >
              {l.type === 'cmd' && <span className="text-accent-ink">$ </span>}
              {l.text}
            </div>
          ))}
          <form onSubmit={submit} className="mt-2 flex items-center gap-2">
            <label htmlFor="terminal-input" className="text-accent-ink">
              $
            </label>
            <input
              id="terminal-input"
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="type a command…"
              aria-label="Terminal command"
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
              className="min-w-0 flex-1 bg-transparent text-base text-ink caret-accent outline-none placeholder:text-muted/70 sm:text-[13px]"
            />
          </form>
        </div>
      </div>

      <ul className="mt-5 flex flex-wrap items-center gap-2.5">
        <li>
          <Chip className="text-ink">
            <span style={{ color: '#86BE43' }}>
              <Icon name="mint" className="size-4" />
            </span>
            Linux Mint (daily driver)
          </Chip>
        </li>
        {linuxSkills.map((s) => (
          <li key={s}>
            <Chip>{s}</Chip>
          </li>
        ))}
      </ul>
    </Section>
  )
}
