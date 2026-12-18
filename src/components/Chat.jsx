import { useEffect, useRef, useState } from 'react'
import { LuSend, LuX } from 'react-icons/lu'
import { chat, profile } from '../data/profile.js'
import { asset, email } from '../lib/utils.js'

// Set in .env.local (dev) or GitHub secrets (deploy): VITE_CHAT_URL=https://your-worker.workers.dev
// The Gemini key lives ONLY in the Cloudflare Worker, never in this site.
const CHAT_URL = import.meta.env.VITE_CHAT_URL || ''
const MAX_QUESTIONS = 20

// Plain text only: strip markdown the model might add.
const clean = (t = '') =>
  t
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/^\s*[*-]\s+/gm, '• ')
    .trim()

function Face({ className }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <span className={`${className} grid place-items-center bg-bg text-xs font-bold text-accent-ink`} aria-hidden="true">
        KD
      </span>
    )
  }
  return <img src={asset(profile.photo)} alt="" onError={() => setFailed(true)} className={`${className} object-cover`} />
}

export default function Chat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([{ role: 'model', text: chat.greeting }])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const listRef = useRef(null)
  const inputRef = useRef(null)
  const launcherRef = useRef(null)
  const asked = messages.filter((m) => m.role === 'user').length

  // Other parts of the site can open the chat: window.dispatchEvent(new Event('kd:open-chat'))
  useEffect(() => {
    const openIt = () => setOpen(true)
    window.addEventListener('kd:open-chat', openIt)
    return () => window.removeEventListener('kd:open-chat', openIt)
  }, [])

  // focus, Esc to close, no background scroll on phones
  useEffect(() => {
    if (!open) return
    inputRef.current?.focus({ preventScroll: true })
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    const small = window.matchMedia('(max-width: 639px)').matches
    if (small) document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const el = listRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, busy, open])

  const close = () => {
    setOpen(false)
    setTimeout(() => launcherRef.current?.focus({ preventScroll: true }), 0)
  }

  const reply = (text, error = false) => setMessages((m) => [...m, { role: 'model', text, error }])

  async function send(raw) {
    const q = raw.trim().slice(0, 500)
    if (!q || busy) return
    const next = [...messages, { role: 'user', text: q }]
    setMessages(next)
    setInput('')

    if (!CHAT_URL) {
      reply(`My AI chat is still being set up. For now, email me at ${email()} — the real me will answer.`)
      return
    }
    if (asked >= MAX_QUESTIONS) {
      reply(`That's a lot of questions for one visit! Let's continue by email: ${email()}`)
      return
    }

    setBusy(true)
    try {
      const history = next
        .slice(1) // skip the greeting
        .filter((m) => !m.error)
        .slice(-12)
        .map((m) => ({ role: m.role, text: m.text }))
      const res = await fetch(CHAT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.reply) throw Object.assign(new Error(data.error || 'failed'), { status: res.status })
      reply(clean(data.reply))
    } catch (err) {
      reply(
        err.status === 429
          ? "I'm getting a lot of questions right now — try again in a minute, or email me."
          : `Sorry, I couldn't answer that right now. You can email the real me at ${email()}.`,
        true,
      )
    } finally {
      setBusy(false)
    }
  }

  if (!open) {
    return (
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Kyle Denver at your service — chat with the AI version of Kyle"
        className="group fixed bottom-5 right-4 z-50 flex items-center gap-3 rounded-full transition-transform hover:-translate-y-0.5 sm:bottom-6 sm:right-6 sm:border sm:border-line sm:bg-surface sm:py-1.5 sm:pl-1.5 sm:pr-5 sm:shadow-xl sm:shadow-black/25"
      >
        <span className="relative">
          <Face className="size-14 rounded-full shadow-lg shadow-black/30 ring-2 ring-accent sm:size-10 sm:shadow-none sm:ring-0" />
          <span className="absolute -bottom-0.5 -right-1 rounded-full bg-accent px-1.5 font-mono text-[10px] leading-4 text-on-accent sm:hidden">
            AI
          </span>
        </span>
        <span className="hidden flex-col items-start leading-tight sm:flex">
          <span className="flex items-center gap-1.5 text-sm font-medium">
            <span className="size-2 rounded-full bg-accent" /> Kyle Denver at your service
          </span>
          <span className="text-[11px] text-muted">AI version · ask about my work</span>
        </span>
      </button>
    )
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Chat with the AI version of Kyle"
      className="page-in fixed inset-0 z-50 flex flex-col overflow-hidden bg-surface sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(620px,calc(100dvh-48px))] sm:w-[380px] sm:rounded-[20px] sm:border sm:border-line sm:shadow-2xl sm:shadow-black/40"
    >
      <div className="flex items-center gap-3 border-b border-line px-4 pb-3.5 pt-[max(14px,env(safe-area-inset-top))]">
        <Face className="size-[38px] rounded-full" />
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 font-medium">
            Kyle Denver
            <span className="rounded-full border border-accent px-2 py-px font-mono text-[10px] text-accent-ink">AI version</span>
          </p>
          <p className="text-xs text-muted">Answers from my portfolio</p>
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Close chat"
          className="grid size-9 place-items-center rounded-full bg-bg text-muted transition-colors hover:text-ink"
        >
          <LuX className="size-4" />
        </button>
      </div>

      <div ref={listRef} aria-live="polite" className="thin-scroll flex-1 space-y-2.5 overflow-y-auto bg-bg px-4 py-4">
        {messages.map((m, i) =>
          m.role === 'user' ? (
            <p key={i} className="ml-auto w-fit max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-tr-md bg-accent px-3.5 py-2.5 text-[14px] leading-relaxed text-on-accent">
              {m.text}
            </p>
          ) : (
            <p
              key={i}
              className={`w-fit max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-tl-md bg-surface px-3.5 py-2.5 text-[14px] leading-relaxed ${
                m.error ? 'text-muted' : ''
              }`}
            >
              {m.text}
            </p>
          ),
        )}
        {busy && (
          <p className="typing w-fit rounded-2xl rounded-tl-md bg-surface px-4 py-3 text-lg leading-none text-muted" aria-label="Kyle's AI is typing">
            <span>•</span>
            <span>•</span>
            <span>•</span>
          </p>
        )}
      </div>

      {asked === 0 && (
        <div className="flex flex-wrap gap-2 px-4 pt-3">
          {chat.suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => send(s)}
              className="rounded-full border border-line px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent/60 hover:text-ink"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault()
          send(input)
        }}
        className="flex gap-2 px-3 pb-2 pt-2.5"
      >
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={500}
          placeholder="Ask me anything…"
          aria-label="Your question"
          enterKeyHint="send"
          className="h-11 min-w-0 flex-1 rounded-xl border border-line bg-bg px-3.5 text-base outline-none transition-colors placeholder:text-muted focus:border-accent/60 sm:text-sm"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          aria-label="Send"
          className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-on-accent transition-opacity disabled:opacity-40"
        >
          <LuSend className="size-[18px]" />
        </button>
      </form>
      <p className="px-4 pb-[max(12px,env(safe-area-inset-bottom))] text-center font-mono text-[10px] leading-relaxed text-muted">
        AI can make mistakes · for offers or decisions, email the real me
      </p>
    </div>
  )
}
