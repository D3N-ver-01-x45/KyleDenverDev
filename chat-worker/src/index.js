// Kyle's portfolio chat — a tiny proxy between the website and Gemini.
// The Gemini key is a Cloudflare secret (GEMINI_API_KEY); it never reaches the browser.
import { SYSTEM_PROMPT } from './knowledge.js'

const MAX_TURNS = 12 // conversation turns sent to Gemini
const MAX_CHARS = 600 // per message
const RATE = { max: 8, windowMs: 60_000 } // per visitor IP, best effort

const hits = new Map()
function rateLimited(ip) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE.windowMs)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear() // keep memory small
  return recent.length > RATE.max
}

// Clean the chat history into Gemini's format: user/model turns, alternating, ending with the user.
function toContents(messages) {
  if (!Array.isArray(messages)) return []
  const turns = []
  for (const m of messages.slice(-MAX_TURNS)) {
    const role = m && m.role === 'model' ? 'model' : m && m.role === 'user' ? 'user' : null
    const text = m && typeof m.text === 'string' ? m.text.trim().slice(0, MAX_CHARS) : ''
    if (!role || !text) continue
    const last = turns[turns.length - 1]
    if (last && last.role === role) last.parts[0].text += `\n${text}`
    else turns.push({ role, parts: [{ text }] })
  }
  while (turns.length && turns[0].role !== 'user') turns.shift()
  while (turns.length && turns[turns.length - 1].role !== 'user') turns.pop()
  return turns
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || ''
    const allowed = (env.ALLOWED_ORIGINS || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    const originOk = allowed.includes(origin)
    const cors = {
      'Access-Control-Allow-Origin': originOk ? origin : allowed[0] || 'null',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
      Vary: 'Origin',
    }
    const json = (body, status = 200) =>
      new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })

    if (request.method === 'OPTIONS') return new Response(null, { status: originOk ? 204 : 403, headers: cors })
    if (request.method !== 'POST') return json({ error: 'Use POST' }, 405)
    if (!originOk) return json({ error: 'This chat only works on Kyle’s website.' }, 403)

    const ip = request.headers.get('CF-Connecting-IP') || 'local'
    if (rateLimited(ip)) return json({ error: 'Too many questions — try again in a minute.' }, 429)

    let body
    try {
      body = await request.json()
    } catch {
      return json({ error: 'Bad request' }, 400)
    }
    const contents = toContents(body && body.messages)
    if (!contents.length) return json({ error: 'Ask me something first.' }, 400)
    if (!env.GEMINI_API_KEY) return json({ error: 'Chat is not configured yet.' }, 500)

    const model = env.GEMINI_MODEL || 'gemini-3.1-flash-lite'
    const base = env.GEMINI_API_BASE || 'https://generativelanguage.googleapis.com'
    let res
    try {
      res = await fetch(`${base}/v1beta/models/${model}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents,
          generationConfig: { temperature: 0.8, maxOutputTokens: 800 },
        }),
      })
    } catch (err) {
      console.log('Gemini unreachable', String(err))
      return json({ error: 'AI is unavailable right now.' }, 502)
    }

    if (res.status === 429) return json({ error: 'Busy right now — try again in a minute.' }, 429)
    if (!res.ok) {
      console.log('Gemini error', res.status, (await res.text()).slice(0, 500))
      return json({ error: 'AI is unavailable right now.' }, 502)
    }

    const data = await res.json()
    const parts = (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) || []
    const reply = parts
      .filter((p) => p.text && !p.thought)
      .map((p) => p.text)
      .join('')
      .trim()
    if (!reply) return json({ error: 'I could not come up with an answer — try asking another way.' }, 502)
    return json({ reply: reply.slice(0, 2000) })
  },
}
