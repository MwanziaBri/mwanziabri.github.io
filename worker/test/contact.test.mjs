import test from 'node:test'
import assert from 'node:assert/strict'
import worker from '../src/index.js'

const good = { name: 'Ann', email: 'ann@example.com', message: 'Hello\nthere' }
const call = (body, { env = {}, origin = 'https://mwanziabri.github.io', method = 'POST', raw } = {}) => {
  const text = raw ?? JSON.stringify(body)
  return worker.fetch(new Request('https://x.test/', { method, headers: { Origin: origin, 'Content-Length': String(text.length) }, body: method === 'POST' ? text : undefined }), {
    RESEND_API_KEY: 'k', CONTACT_TO: 'me@example.com', CONTACT_FROM: 'Portfolio <onboarding@resend.dev>', CONTACT_LIMIT: { limit: async () => ({ success: true }) }, ...env })
}
let sent
const resend = status => { sent = []; globalThis.fetch = async (url, init) => { sent.push(JSON.parse(init.body)); return Response.json({}, { status }) } }

test('sends a valid message with the visitor as reply-to', async () => {
  resend(200); assert.equal((await call(good)).status, 200)
  assert.equal(sent[0].reply_to, 'ann@example.com'); assert.deepEqual(sent[0].to, ['me@example.com']); assert.match(sent[0].text, /Hello\nthere/)
})
test('rejects bad input without sending', async () => {
  resend(200)
  for (const bad of [{ ...good, name: '' }, { ...good, email: 'nope' }, { ...good, email: '' }, { ...good, email: 'a@b.co, c@d.co' }, { ...good, message: 'x'.repeat(1001) }, null, []]) assert.equal((await call(bad)).status, 400)
  assert.equal((await call(null, { raw: '{oops' })).status, 400); assert.equal((await call({ ...good, message: 'x'.repeat(20000) })).status, 413); assert.equal(sent.length, 0)
})
test('strips line breaks from the subject', async () => { resend(200); await call({ ...good, name: 'A\r\nBcc: x@y.z' }); assert.doesNotMatch(sent[0].subject, /[\r\n]/) })
test('blocks other sites, bots and floods', async () => {
  resend(200)
  assert.equal((await call(good, { origin: 'https://evil.test' })).status, 403)
  assert.equal((await call({ ...good, website: 'spam' })).status, 200)
  assert.equal((await call(good, { env: { CONTACT_LIMIT: { limit: async () => ({ success: false }) } } })).status, 429)
  assert.equal((await call(null, { method: 'GET' })).status, 405); assert.equal(sent.length, 0)
})
test('reports missing setup and Resend failures', async () => {
  resend(200); assert.equal((await call(good, { env: { RESEND_API_KEY: undefined } })).status, 503)
  resend(403); assert.equal((await call(good)).status, 502)
})
