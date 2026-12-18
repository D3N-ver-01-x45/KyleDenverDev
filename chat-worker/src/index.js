// Kyle's portfolio chat — a tiny proxy between the website and Gemini.
// The Gemini key is a Cloudflare secret (GEMINI_API_KEY); it never reaches the browser.
import { SYSTEM_PROMPT } from './knowledge.js'
import { sendSummary } from './summary.js'

const MAX_TURNS = 12 // conversation turns sent to Gemini
const MAX_CHARS = 600 // per message
const RATE = { max: 8, windowMs: 60_000 } // per visitor IP, best effort

const hits = new Map()
const sums = new Map()
// at most 4 summary emails per visitor IP per 10 minutes
function summaryLimited(ip) {
  const now = Date.now()
  const recent = (sums.get(ip) || []).filter((t) => now - t < 600_000)
  recent.push(now)
  sums.set(ip, recent)
  if (sums.size > 5000) sums.clear()
  return recent.length > 4
}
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
  async fetch(request, env, ctx) {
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
      body = JSON.parse(await request.text())
    } catch {
      return json({ error: 'Bad request' }, 400)
    }

    // End of a conversation: summarize it and email it to Kyle (runs after we reply).
    if (body && body.type === 'summary') {
      if (summaryLimited(ip)) return json({ ok: false, error: 'Too many summaries' }, 429)
      ctx.waitUntil(sendSummary(body, env, request).catch((err) => console.log('summary failed', String(err))))
      return json({ ok: true }, 202)
    }
    const contents = toContents(body && body.messages)
    if (!contents.length) return json({ error: 'Ask me something first.' }, 400)
    if (!env.GEMINI_API_KEY) return json({ error: 'Chat is not configured yet.' }, 500)

    // Try the main model; if Google says it's overloaded, retry once, then fall back to other models.
    const models = [
      env.GEMINI_MODEL || 'gemini-3.1-flash-lite',
      ...(env.GEMINI_FALLBACKS || 'gemini-3.5-flash-lite,gemini-2.5-flash-lite').split(','),
    ]
      .map((m) => m.trim())
      .filter((m, i, all) => m && all.indexOf(m) === i)
    const base = env.GEMINI_API_BASE || 'https://generativelanguage.googleapis.com'
    const payload = JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents,
      generationConfig: { temperature: 0.8, maxOutputTokens: 800 },
    })
    const callModel = (model) =>
      fetch(`${base}/v1beta/models/${model}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
        body: payload,
      })
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

    let res = null
    let lastStatus = 0
    for (const [i, model] of models.entries()) {
      for (let attempt = 0; attempt < (i === 0 ? 2 : 1); attempt++) {
        try {
          res = await callModel(model)
        } catch (err) {
          console.log('Gemini unreachable', model, String(err))
          res = null
          continue
        }
        if (res.ok) break
        lastStatus = res.status
        console.log('Gemini error', model, res.status, (await res.text()).slice(0, 300))
        // only overload/server errors are worth retrying the same model
        if (![500, 503].includes(res.status)) break
        await sleep(700)
      }
      if (res && res.ok) break
      // a bad key won't work on any model, so stop early
      if ([400, 401, 403].includes(lastStatus)) break
    }

    if (!res || !res.ok) {
      if (lastStatus === 429) return json({ error: 'Busy right now — try again in a minute.' }, 429)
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
