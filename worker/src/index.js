// Receives the portfolio contact form and emails it through Resend.
// Secrets, set in Cloudflare and never in this repo: RESEND_API_KEY, CONTACT_TO.
const ORIGIN = 'https://mwanziabri.github.io'
const MAX_BYTES = 10000
const cors = { 'Access-Control-Allow-Origin': ORIGIN, 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', Vary: 'Origin' }
const reply = (status, body) => Response.json(body, { status, headers: { ...cors, 'Cache-Control': 'no-store' } })
const line = value => (typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim() : '')

export default {
  async fetch(request, env) {
    if (request.headers.get('Origin') !== ORIGIN) return reply(403, { error: 'forbidden' })
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors })
    if (request.method !== 'POST') return reply(405, { error: 'method_not_allowed' })
    if (Number(request.headers.get('Content-Length') ?? MAX_BYTES + 1) > MAX_BYTES) return reply(413, { error: 'too_large' })

    const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown'
    const { success } = await env.CONTACT_LIMIT.limit({ key: ip })
    if (!success) return reply(429, { error: 'rate_limited' })

    let data
    try { data = await request.json() } catch { return reply(400, { error: 'invalid' }) }
    if (!data || typeof data !== 'object') return reply(400, { error: 'invalid' })
    if (data.website) return reply(200, { ok: true }) // Hidden field that only bots fill in.

    const name = line(data.name)
    const email = line(data.email)
    const message = typeof data.message === 'string' ? data.message.trim() : ''
    if (!name || name.length > 100 || !message || message.length > 1000 || email.length > 254 || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) return reply(400, { error: 'invalid' })
    if (!env.RESEND_API_KEY || !env.CONTACT_TO) return reply(503, { error: 'not_configured' })

    try {
      const sent = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: env.CONTACT_FROM, to: [env.CONTACT_TO], reply_to: email, subject: `Portfolio message from ${name}`, text: `${message}\n\nFrom: ${name}\nReply to: ${email}` }),
        signal: AbortSignal.timeout(10000),
      })
      if (sent.ok) return reply(200, { ok: true })
      const problem = await sent.json().catch(() => ({}))
      console.error(JSON.stringify({ event: 'resend_failed', status: sent.status, name: problem.name }))
    } catch (error) {
      console.error(JSON.stringify({ event: 'resend_unreachable', name: error?.name }))
    }
    return reply(502, { error: 'send_failed' })
  },
}
