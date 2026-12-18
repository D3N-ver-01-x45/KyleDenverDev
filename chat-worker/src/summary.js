// When a visitor ends a chat, this writes a short summary with Gemini and emails it to Kyle.
// Email goes through Resend (resend.com). Secret needed: RESEND_API_KEY.
// Vars (wrangler.jsonc): SUMMARY_TO = where the email goes, SUMMARY_FROM = sender (optional).

const MAX_MESSAGES = 40
const MAX_CHARS = 600

const SUMMARY_PROMPT = `You summarize a chat between a visitor and Kyle's portfolio chatbot for Kyle to read in an email.
Write plain text, no markdown symbols. Use exactly these parts:
Summary: 2 to 4 sentences on what the visitor wanted and how the chat went.
Visitor: who they seem to be (recruiter, classmate, client, runner, unknown) and any name, company or contact they shared. Say "not shared" if none.
Follow up: what Kyle should do next, or "Nothing needed".
Flags: anything the bot could not answer, got wrong, or that needs the real Kyle. Say "None" if nothing.
Be factual. Use only what is in the chat.`

function cleanThread(messages) {
  if (!Array.isArray(messages)) return []
  return messages
    .slice(-MAX_MESSAGES)
    .map((m) => ({
      role: m && m.role === 'user' ? 'Visitor' : 'Bot',
      text: m && typeof m.text === 'string' ? m.text.trim().slice(0, MAX_CHARS) : '',
    }))
    .filter((m) => m.text)
}

async function summarize(transcript, env) {
  const models = [
    env.GEMINI_MODEL || 'gemini-3.1-flash-lite',
    ...(env.GEMINI_FALLBACKS || 'gemini-3.5-flash-lite,gemini-2.5-flash-lite').split(','),
  ]
    .map((m) => m.trim())
    .filter((m, i, all) => m && all.indexOf(m) === i)
  const base = env.GEMINI_API_BASE || 'https://generativelanguage.googleapis.com'
  const payload = JSON.stringify({
    systemInstruction: { parts: [{ text: SUMMARY_PROMPT }] },
    contents: [{ role: 'user', parts: [{ text: transcript }] }],
    generationConfig: { temperature: 0.2, maxOutputTokens: 500 },
  })
  for (const model of models) {
    try {
      const res = await fetch(`${base}/v1beta/models/${model}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
        body: payload,
      })
      if (!res.ok) {
        console.log('summary model error', model, res.status)
        if ([400, 401, 403].includes(res.status)) break
        continue
      }
      const data = await res.json()
      const parts = data?.candidates?.[0]?.content?.parts || []
      const text = parts
        .filter((p) => p.text && !p.thought)
        .map((p) => p.text)
        .join('')
        .replace(/\*\*(.+?)\*\*/g, '$1')
        .trim()
      if (text) return text
    } catch (err) {
      console.log('summary model unreachable', model, String(err))
    }
  }
  return 'Summary: (the AI summary could not be written this time; the full chat is below)'
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export async function sendSummary(body, env, request) {
  const thread = cleanThread(body.messages)
  const asked = thread.filter((m) => m.role === 'Visitor')
  if (!asked.length) return // nothing worth emailing
  if (!env.RESEND_API_KEY || !env.SUMMARY_TO) {
    console.log('summary skipped: RESEND_API_KEY or SUMMARY_TO missing')
    return
  }

  const transcript = thread.map((m) => `${m.role}: ${m.text}`).join('\n')
  const summary = await summarize(transcript, env)

  const when = new Date().toLocaleString('en-PH', { timeZone: 'Asia/Manila', dateStyle: 'medium', timeStyle: 'short' })
  const country = (request.cf && request.cf.country) || 'unknown'
  const page = typeof body.page === 'string' ? body.page.slice(0, 40) : 'unknown'
  const first = asked[0].text.replace(/\s+/g, ' ')
  const subject = `Portfolio chat: ${first.length > 60 ? `${first.slice(0, 57)}…` : first}`
  const meta = `${when} (Manila) · ${asked.length} question${asked.length === 1 ? '' : 's'} · from ${country} · ${page} side${body.continued ? ' · continued chat' : ''}`

  const text = `${summary}\n\n${meta}\n\n--- Full chat ---\n${transcript}\n`
  const html = `<div style="font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;font-size:15px;line-height:1.55;color:#14233d;max-width:620px">
  <p style="white-space:pre-wrap;margin:0 0 16px">${esc(summary)}</p>
  <p style="color:#6b6458;font-size:13px;margin:0 0 20px">${esc(meta)}</p>
  <p style="font-weight:600;margin:0 0 8px">Full chat</p>
  ${thread
    .map(
      (m) =>
        `<p style="margin:0 0 8px;padding:10px 12px;border-radius:12px;background:${m.role === 'Visitor' ? '#f3ede2' : '#fbf7f0'};border:1px solid #e2d8c6"><b>${m.role}</b><br>${esc(m.text).replace(/\n/g, '<br>')}</p>`,
    )
    .join('\n  ')}
</div>`

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.SUMMARY_FROM || 'Portfolio chat <onboarding@resend.dev>',
      to: [env.SUMMARY_TO],
      subject,
      text,
      html,
    }),
  })
  if (!res.ok) console.log('resend error', res.status, (await res.text()).slice(0, 300))
}
