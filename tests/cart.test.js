import assert from 'node:assert/strict'
import test from 'node:test'
import { quoteMessage, readCart, setQuantity } from '../src/lib/cart.js'
import { CONTACT, waLink } from '../src/lib/contact.js'

const products = [
  { id: 'a', brand: 'Siemens', name: 'SENTRON 3WA' },
  { id: 'b', brand: 'Schneider Electric', name: 'Altivar' },
]

test('ignora datos dañados, productos retirados y cantidades inválidas', () => {
  for (const raw of [null, '{', '[]', 'null', '{"a":-1,"b":0}', '{"a":1.5,"b":"3"}']) {
    assert.deepEqual(readCart(raw, products), {})
  }
  assert.deepEqual(readCart('{"a":2,"retirado":4}', products), { a: 2 })
})

test('actualiza y elimina cantidades sin alterar los demás productos', () => {
  const cart = { a: 1, b: 2 }
  const updated = setQuantity(cart, 'a', 12)
  assert.deepEqual(updated, { a: 12, b: 2 })
  assert.deepEqual(setQuantity(updated, 'a', 0), { b: 2 })
  assert.deepEqual(setQuantity(updated, 'a', Infinity), updated)
  assert.equal(cart.a, 1)
})

test('arma un solo enlace con cantidades, marcas y datos de contacto codificados', () => {
  const items = products.map((product, i) => ({ product, quantity: i + 2 }))
  const message = quoteMessage(items, {
    name: ' José & Ana ', email: 'test+compras@example.com', phone: '+52 999 000 0000',
  })
  const url = new URL(waLink(message))
  assert.equal(url.origin + url.pathname, 'https://wa.me/' + CONTACT.phones[0].wa)
  assert.deepEqual(url.searchParams.get('text').split('\n').slice(2), [
    '1. Siemens · SENTRON 3WA — Cantidad: 2',
    '2. Schneider Electric · Altivar — Cantidad: 3',
    '',
    '*Datos de contacto*',
    'Nombre: José & Ana',
    'Correo: test+compras@example.com',
    'Teléfono: +52 999 000 0000',
  ])
})
