import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:net'
import { once } from 'node:events'
import nodemailer from 'nodemailer'
import { createHandler } from '../api/contacto.js'

const origin = 'https://ecozindustrial.com'
const form = { nombre: 'Prueba', email: 'cliente@example.org', mensaje: 'Dos piezas <b>urgente</b>' }
const request = (data = form, source = origin) => new Request(origin + '/api/contacto', {
  method: 'POST', headers: { origin: source, 'content-type': 'application/json' }, body: JSON.stringify(data),
})
process.env.SMTP_USER = 'ventas@ecozindustrial.com'
process.env.SMTP_PASS = 'local-test'
const human = async () => ({ isHuman: true, isBot: false })

test('bloquea bots y verificaciones fallidas antes de contactar al servidor SMTP', async () => {
  const delivered = []
  const checks = [
    { isHuman: false, isBot: true },
    { isHuman: false, isBot: true, isVerifiedBot: true },
    {},
    new Error('BotID unavailable'),
    await human(),
  ]
  const handle = createHandler(mail => delivered.push(mail), async () => {
    const result = checks.shift()
    if (result instanceof Error) throw result
    return result
  })
  for (const status of [403, 403, 403, 503]) {
    assert.equal((await handle(request())).status, status)
    assert.equal(delivered.length, 0)
  }
  assert.equal((await handle(request())).status, 200)
  assert.equal(delivered.length, 1)
})

test('solo admite solicitudes válidas del sitio', async () => {
  const handle = createHandler(() => assert.fail())
  assert.equal((await handle(new Request(origin))).status, 405)
  assert.equal((await handle(request(form, 'https://example.org'))).status, 403)
  for (const invalid of [{ nombre: ' ' }, { email: 'alguien@example.org\nBcc: x@example.org' },
    { website: 'bot' }, { mensaje: 'x'.repeat(4001) }]) {
    assert.equal((await handle(request({ ...form, ...invalid }))).status, 400)
  }
})

test('limita frecuencia, bloquea duplicados y admite reintentos si falla SMTP', async () => {
  let count = 0
  const handle = createHandler(async () => {
    if (++count === 1) throw new Error('SMTP unavailable')
  }, human)
  assert.equal((await handle(request())).status, 502)
  const results = await Promise.all([handle(request()), handle(request())])
  assert.deepEqual(results.map(r => r.status).sort(), [200, 409])
  assert.equal(count, 2)
  for (let i = 4; i <= 6; i++) {
    assert.equal((await handle(request({ ...form, mensaje: String(i) }))).status, i === 6 ? 429 : 200)
  }
})

test('Nodemailer entrega al SMTP local con destinatario fijo y Reply-To del cliente', async t => {
  let wire = ''
  const server = createServer(socket => {
    socket.write('220 local ESMTP\r\n')
    let buffer = ''
    let receiving = false
    socket.on('data', chunk => {
      buffer += chunk
      while (buffer.includes('\r\n')) {
        const index = buffer.indexOf('\r\n')
        const line = buffer.slice(0, index)
        buffer = buffer.slice(index + 2)
        wire += line + '\n'
        if (receiving && line !== '.') continue
        receiving = line === 'DATA'
        socket.write(receiving ? '354 send message\r\n' : '250 OK\r\n')
      }
    })
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => server.close())
  const smtp = nodemailer.createTransport({ host: '127.0.0.1', port: server.address().port, secure: false })
  const handle = createHandler(mail => {
    assert.match(mail.html, /&lt;b&gt;/)
    return smtp.sendMail(mail)
  }, human)
  const result = await handle(request({ ...form, to: 'other@example.org' }))
  assert.equal(result.status, 200)
  assert.match(wire, /RCPT TO:<ventas@ecozindustrial.com>/i)
  assert.match(wire, /Reply-To: cliente@example.org/i)
  assert.doesNotMatch(wire, /other@example.org/)
})
