import { useCallback, useEffect, useRef, useState } from 'react'
import { LuSend, LuX } from 'react-icons/lu'
import { chat, profile } from '../data/profile.js'
import { asset, email } from '../lib/utils.js'
import ChatBubble from './ChatBubble.jsx'

// Set in .env.local (dev) or GitHub secrets (deploy): VITE_CHAT_URL=https://your-worker.workers.dev
// The Gemini key lives ONLY in the Cloudflare Worker, never in this site.
const CHAT_URL = import.meta.env.VITE_CHAT_URL || ''
const MAX_QUESTIONS = 20
const IDLE_MS = 4 * 60_000 // a chat quiet this long counts as ended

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
  const [closing, setClosing] = useState(false) // chat box shrinking back into the bubble
  const [returning, setReturning] = useState(false) // bubble popping back in
  const [origin, setOrigin] = useState(null) // where the bubble burst, so the box grows from there
  const [bubblePos, setBubblePos] = useState(null) // null = default spot, bottom right
  const closeRef = useRef(() => {})
  const asked = messages.filter((m) => m.role === 'user').length

  // ---- end of chat: the worker summarizes the thread and emails it to Kyle ----
  const messagesRef = useRef(messages)
  const sentUpTo = useRef(0) // visitor questions already emailed
  useEffect(() => {
    messagesRef.current = messages
  }, [messages])

  const sendSummary = useCallback(() => {
    const msgs = messagesRef.current
    const questions = msgs.filter((m) => m.role === 'user').length
    if (!CHAT_URL || questions === 0 || questions <= sentUpTo.current) return
    const continued = sentUpTo.current > 0
    sentUpTo.current = questions
    const body = JSON.stringify({
      type: 'summary',
      continued,
      page: window.location.hash.startsWith('#/life') ? 'life' : 'dev',
      messages: msgs
        .slice(1)
        .filter((m) => !m.error)
        .slice(-40)
        .map((m) => ({ role: m.role, text: m.text })),
    })
    // text/plain + keepalive: still delivered if the visitor is closing the tab
    try {
      fetch(CHAT_URL, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body }).catch(() => {})
    } catch {
      navigator.sendBeacon?.(CHAT_URL, new Blob([body], { type: 'text/plain' }))
    }
  }, [])

  // leaving the page or switching away ends the chat
  useEffect(() => {
    const onHide = () => document.visibilityState === 'hidden' && sendSummary()
    document.addEventListener('visibilitychange', onHide)
    window.addEventListener('pagehide', sendSummary)
    return () => {
      document.removeEventListener('visibilitychange', onHide)
      window.removeEventListener('pagehide', sendSummary)
    }
  }, [sendSummary])

  // a few quiet minutes also ends it
  useEffect(() => {
    if (busy || !messages.some((m) => m.role === 'user')) return
    const t = setTimeout(sendSummary, IDLE_MS)
    return () => clearTimeout(t)
  }, [messages, busy, sendSummary])

  // Other parts of the site can open the chat: window.dispatchEvent(new Event('kd:open-chat'))
  useEffect(() => {
    const openIt = () => {
      const b = document.getElementById('chat-bubble')?.getBoundingClientRect()
      openChat(b ? { x: b.left + b.width / 2, y: b.top + b.height / 2 } : null)
    }
    window.addEventListener('kd:open-chat', openIt)
    return () => window.removeEventListener('kd:open-chat', openIt)
  }, [])

  // focus, Esc to close, no background scroll on phones
  useEffect(() => {
    if (!open) return
    inputRef.current?.focus({ preventScroll: true })
    const onKey = (e) => {
      if (e.key === 'Escape') closeRef.current()
    }
    window.addEventListener('keydown', onKey)
    const small = window.matchMedia('(max-width: 639px)').matches
    if (small) document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, sendSummary])

  useEffect(() => {
    const el = listRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, busy, open])

  function openChat(o) {
    setOrigin(o)
    setReturning(false)
    setClosing(false)
    setOpen(true)
  }

  // the box shrinks back toward the bubble, then the bubble pops back in
  const close = () => {
    if (closing) return
    sendSummary()
    setClosing(true)
    setTimeout(() => {
      setOpen(false)
      setClosing(false)
      setReturning(true)
      setTimeout(() => document.getElementById('chat-bubble')?.focus({ preventScroll: true }), 60)
    }, 220)
  }
  useEffect(() => {
    closeRef.current = close
  })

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
      <ChatBubble
        pos={bubblePos}
        setPos={setBubblePos}
        onOpen={openChat}
        returning={returning}
        face={<Face className="size-full" />}
      />
    )
  }

  // grow the box out of the spot where the bubble burst
  const small = window.innerWidth < 640
  const wide = window.innerWidth >= 1024
  const boxW = wide ? 460 : 380
  const boxH = Math.min(wide ? 760 : 620, window.innerHeight - 48)
  const originCss = origin
    ? small
      ? `${origin.x}px ${origin.y}px`
      : `${origin.x - (window.innerWidth - 24 - boxW)}px ${origin.y - (window.innerHeight - 24 - boxH)}px`
    : '100% 100%'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Chat with Kyle"
      style={{ transformOrigin: originCss }}
      className={`${closing ? 'chat-out' : 'chat-in'} fixed inset-0 z-50 flex flex-col overflow-hidden bg-surface sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(620px,calc(100dvh-48px))] sm:w-[380px] lg:h-[min(760px,calc(100dvh-48px))] lg:w-[460px] sm:rounded-[20px] sm:border sm:border-line sm:shadow-2xl sm:shadow-black/40`}
    >
      <div className="flex items-center gap-3 border-b border-line px-4 pb-3.5 pt-[max(14px,env(safe-area-inset-top))]">
        <Face className="size-[38px] rounded-full" />
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 font-medium">
            Kyle Denver
            <span className="rounded-full border border-accent px-2 py-px font-mono text-[10px] text-accent-ink">chatbot</span>
          </p>
          <p className="text-xs text-muted">At your service · answers from my portfolio</p>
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
          <p className="typing w-fit rounded-2xl rounded-tl-md bg-surface px-4 py-3 text-lg leading-none text-muted" aria-label="Kyle is typing">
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
        Chatbot can make mistakes · chats are summarized and emailed to me
      </p>
    </div>
  )
}
