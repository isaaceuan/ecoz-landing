import nodemailer from 'nodemailer'
import { checkBotId } from 'botid/server'
import { createHash } from 'node:crypto'
import { CONTACT } from '../src/lib/contact.js'

const limits = { nombre: 100, empresa: 150, email: 254, telefono: 32, categoria: 150, mensaje: 4000 }
const escapeHTML = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const reply = (status) => Response.json({ ok: status === 200 }, { status, headers: { 'Cache-Control': 'no-store' } })

function parseForm(body) {
  if (!body || typeof body !== 'object' || body.website) return null
  const data = {}
  for (const [key, limit] of Object.entries(limits)) {
    const value = body[key] ?? ''
    if (typeof value !== 'string' || value.length > limit || value.includes('\0')) return null
    if (key !== 'mensaje' && /[\r\n]/.test(value)) return null
    data[key] = value.trim()
  }
  if (!data.nombre || !data.mensaje || !/^[^\s@<>,;:"\\]+@(?:[a-z0-9-]+\.)+[a-z]{2,}$/i.test(data.email)) return null
  return data
}

function message(data, user) {
  const rows = [
    ['Nombre', data.nombre], ['Empresa', data.empresa], ['Correo', data.email],
    ['Teléfono', data.telefono], ['Categoría', data.categoria], ['Requerimiento', data.mensaje],
  ].filter(([, value]) => value)
  return {
    from: { name: 'ECOZ Industrial', address: user },
    to: CONTACT.email,
    replyTo: { address: data.email },
    subject: 'Nueva solicitud de cotización | ECOZ Industrial',
    text: rows.map(([label, value]) => label + ': ' + value).join('\n\n'),
    html: '<div style="font:16px Arial;color:#132439;max-width:600px"><h2 style="background:#10243b;color:white;padding:20px">ECOZ</h2><h3>Solicitud de cotización</h3>' +
      rows.map(([label, value]) => '<p><strong>' + label + '</strong><br>' + escapeHTML(value).replaceAll('\n', '<br>') + '</p>').join('') + '</div>',
  }
}

async function sendMail(mail) {
  const transport = nodemailer.createTransport({
    host: 'smtp.hostinger.com', port: 465, secure: true,
    auth: { user: mail.from.address, pass: process.env.SMTP_PASS },
    connectionTimeout: 5000, greetingTimeout: 5000, socketTimeout: 10000,
    disableFileAccess: true, disableUrlAccess: true,
  })
  await transport.sendMail(mail)
}

async function verifyVisitor() {
  return checkBotId({
    developmentOptions: { isDevelopment: process.env.VERCEL_ENV === 'development' },
    advancedOptions: { checkLevel: 'basic' },
  })
}

export function createHandler(send = sendMail, verify = verifyVisitor) {
  // Per-instance protection. Separate serverless instances do not share memory.
  const requests = new Map()
  const recent = new Map()
  return async (request) => {
    if (request.method !== 'POST') return reply(405)
    if (request.headers.get('origin') !== new URL(request.url).origin) return reply(403)
    if (!/^application\/json(?:;|$)/i.test(request.headers.get('content-type') || '')) return reply(415)
    if (Number(request.headers.get('content-length')) > 24000) return reply(413)
    const raw = await request.text()
    if (Buffer.byteLength(raw) > 24000) return reply(413)
    let data
    try {
      data = parseForm(JSON.parse(raw))
    } catch {
      return reply(400)
    }
    if (!data) return reply(400)
    if (!process.env.SMTP_PASS) return reply(503)

    const now = Date.now()
    for (const [key, entry] of requests) if (entry.until <= now) requests.delete(key)
    for (const [key, until] of recent) if (until <= now) recent.delete(key)
    const ip = request.headers.get('x-vercel-forwarded-for') || request.headers.get('x-real-ip') || 'local'
    const rate = requests.get(ip) || { count: 0, until: now + 60000 }
    if (++rate.count > 5 || requests.size >= 5000) return reply(429)
    requests.set(ip, rate)
    try {
      const visitor = await verify()
      if (!visitor.isHuman || visitor.isBot) return reply(403)
    } catch {
      return reply(503)
    }
    const key = createHash('sha256').update(JSON.stringify(data)).digest('hex')
    if (recent.has(key)) return reply(409)
    recent.set(key, now + 60000)
    try {
      await send(message(data, process.env.SMTP_USER || CONTACT.email))
      return reply(200)
    } catch {
      recent.delete(key)
      return reply(502)
    }
  }
}

export default { fetch: createHandler() }
