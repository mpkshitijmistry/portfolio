import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { createContactHandler } from '../api/contact.js'
import { budgets, services, timelines } from '../shared/inquiry.js'

const env = { CONTACT_EMAIL: 'owner@example.com', CONTACT_FROM_EMAIL: 'sender@example.com', RESEND_API_KEY: 'mock' }
const general = { type: 'general', name: '  Test  ', email: 'test@example.com', message: 'Hello\nsecond line' }
const project = { ...general, type: 'project', company: 'Studio', services: services.slice(0, 2),
  budget: budgets[2], timeline: timelines[1] }

async function setup(t, delivery, config = env, parsed = false) {
  const sent = []
  const handler = createContactHandler(config, mail => {
    sent.push(mail)
    return delivery ? delivery() : { data: { id: 'mock' }, error: null }
  })
  const server = createServer((req, res) => {
    if (parsed) req.body = project
    return handler(req, res)
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(() => server.close())
  const origin = 'http://127.0.0.1:' + server.address().port
  async function post(data, headers = {}, method = 'POST') {
    const response = await fetch(origin + '/api/contact', {
      method, headers: { origin, 'content-type': 'application/json', ...headers },
      body: typeof data === 'string' ? data : JSON.stringify(data),
    })
    assert.deepEqual(await response.json(), { ok: response.status === 200 })
    return response.status
  }
  return { post, sent }
}

test('project uses configured addresses, validated reply-to and complete plain text', async t => {
  const { post, sent } = await setup(t)
  assert.equal(await post({ ...project, to: 'ignored@example.com' }), 200)
  const [mail] = sent
  assert.equal(mail.to, env.CONTACT_EMAIL)
  assert.equal(mail.from, env.CONTACT_FROM_EMAIL)
  assert.equal(mail.replyTo, project.email)
  assert.equal(mail.subject, 'PROJECT KM — New Project Inquiry')
  for (const value of ['Name: Test', 'Company: Studio', ...project.services, project.budget, project.timeline, project.message]) {
    assert.ok(mail.text.includes(value))
  }
  assert.match(mail.text, /Submitted: \d{4}-\d\d-\d\dT/)
})

test('general ignores project fields even when supplied', async t => {
  const { post, sent } = await setup(t)
  assert.equal(await post({ ...project, ...general, company: '' }), 200)
  assert.equal(sent[0].subject, 'PROJECT KM — New General Message')
  assert.doesNotMatch(sent[0].text, /Services:|budget:|Timeline:|Company:/)
})

test('Vercel pre-parsed JSON', async t => {
  const { post } = await setup(t, null, env, true)
  assert.equal(await post(project), 200)
})

for (const [label, fields] of Object.entries({
  'missing name': { name: ' ' }, 'missing message': { message: '' }, 'missing email': { email: '' },
  'invalid email': { email: 'test@invalid' }, 'multiple addresses': { email: 'a@b.com,c@d.com' },
  'header injection': { email: 'test@example.com\r\nBcc: test@example.com' },
  'invalid type': { type: 'unknown' }, 'invalid services': { services: ['invalid'] },
  'invalid budget': { budget: 'invalid' }, 'invalid timeline': { timeline: 12 },
  'long message': { message: 'a'.repeat(3001) }, 'long name': { name: 'a'.repeat(101) },
  'long company': { company: 'a'.repeat(151) }, 'honeypot': { website: 'spam' },
})) {
  test(label, async t => {
    const { post, sent } = await setup(t)
    assert.equal(await post({ ...project, ...fields }), 400)
    assert.equal(sent.length, 0)
  })
}

test('rejects invalid transport before delivery', async t => {
  const { post, sent } = await setup(t)
  assert.equal(await post(undefined, {}, 'GET'), 405)
  assert.equal(await post(project, { origin: 'https://other.example' }), 403)
  assert.equal(await post(project, { 'content-type': 'text/plain' }), 415)
  assert.equal(await post('{'), 400)
  assert.equal(await post('a'.repeat(25000)), 413)
  assert.equal(sent.length, 0)
})

test('throttles repeated requests per instance', async t => {
  const { post, sent } = await setup(t)
  for (let n = 0; n < 5; n++) assert.equal(await post(general), 200)
  assert.equal(await post(general), 429)
  assert.equal(sent.length, 5)
})

test('missing server configuration', async t => {
  const { post, sent } = await setup(t, null, {})
  assert.equal(await post(general), 503)
  assert.equal(sent.length, 0)
})

for (const [name, deliver] of Object.entries({
  rejection: () => ({ error: { message: 'private' } }),
  exception: () => { throw new Error('private') },
  'no acceptance ID': () => ({ data: {} }),
})) {
  test(name, async t => {
    const { post } = await setup(t, deliver)
    assert.equal(await post(general), 502)
  })
}
