import { Resend } from 'resend'
import { validateInquiry } from '../shared/inquiry.js'

const maxBytes = 24 * 1024
const tooLarge = Symbol('oversized body')

async function readBody(req) {
  if (Number(req.headers['content-length']) > maxBytes) throw tooLarge
  // Vercel can already have parsed application/json. Vite passes a raw stream.
  const body = req.body
  if (body !== undefined && !Buffer.isBuffer(body)) {
    if (Buffer.byteLength(JSON.stringify(body)) > maxBytes) throw tooLarge
    return body
  }
  const chunks = []
  let size = 0
  for await (const chunk of body ? [body] : req.iterator({ destroyOnReturn: false })) {
    size += chunk.length
    if (size > maxBytes) throw tooLarge
    chunks.push(chunk)
  }
  return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks)))
}

function emailFor(data, env) {
  const project = data.type === 'project'
  const text = [
    project ? 'Project or service request' : 'General contact',
    'Submitted: ' + new Date().toISOString(),
    'Name: ' + data.name,
    'Email: ' + data.email,
  ]
  if (data.company) text.push('Company: ' + data.company)
  if (project) {
    if (data.services.length) text.push('Services: ' + data.services.join(', '))
    if (data.budget) text.push('Estimated budget: ' + data.budget)
    if (data.timeline) text.push('Timeline: ' + data.timeline)
  }
  return {
    from: env.CONTACT_FROM_EMAIL,
    to: env.CONTACT_EMAIL,
    replyTo: data.email,
    subject: project ? 'PROJECT KM — New Project Inquiry' : 'PROJECT KM — New General Message',
    text: [...text, '', 'Message:', data.message].join('\n'),
  }
}

// Best effort only. Each warm function instance has its own bounded window.
function throttle() {
  const counts = new Map()
  let reset = 0
  return ip => {
    const now = Date.now()
    if (now >= reset) {
      counts.clear()
      reset = now + 60_000
    }
    if (counts.size >= 4096 && !counts.has(ip)) return true
    const count = (counts.get(ip) || 0) + 1
    counts.set(ip, count)
    return count > 5
  }
}

export function createContactHandler(env, deliver = mail => new Resend(env.RESEND_API_KEY).emails.send(mail)) {
  const limited = throttle()
  return async function contact(req, res) {
    function reply(status) {
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
      res.end(JSON.stringify({ ok: status === 200 }))
    }

    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST')
      return reply(405)
    }
    const { origin, host } = req.headers
    const protocol = env.VERCEL || req.socket.encrypted ? 'https' : 'http'
    if ((origin && origin !== protocol + '://' + host) ||
        (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site'] !== 'same-origin')) return reply(403)
    if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') return reply(415)

    const ip = (env.VERCEL && req.headers['x-vercel-forwarded-for']) || req.socket.remoteAddress
    if (limited(ip)) return reply(429)

    let input
    try {
      input = await readBody(req)
    } catch (error) {
      return reply(error === tooLarge ? 413 : 400)
    }
    if (!input || typeof input !== 'object' || Array.isArray(input) ||
      (input.website !== undefined && input.website !== '')) return reply(400)
    const { data, errors } = validateInquiry(input)
    if (Object.keys(errors).length) return reply(400)
    if (![env.RESEND_API_KEY, env.CONTACT_EMAIL, env.CONTACT_FROM_EMAIL].every(value => value?.trim())) {
      return reply(503)
    }
    try {
      const result = await deliver(emailFor(data, env))
      return reply(result?.data?.id && !result.error ? 200 : 502)
    } catch {
      return reply(502)
    }
  }
}

export default createContactHandler(process.env)
