export const CART_KEY = 'ecoz:cart:v1'
export const CART_TTL = 24 * 60 * 60 * 1000

export function cartSnapshot(cart, now = Date.now()) {
  return Object.keys(cart).length ? { cart, expiresAt: now + CART_TTL } : null
}

export function readCart(raw, products, now = Date.now()) {
  try {
    const saved = JSON.parse(raw)
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return null
    // Los carritos anteriores solo guardaban el mapa de productos y cantidades.
    const legacy = !('cart' in saved) && !('expiresAt' in saved)
    const expiresAt = legacy ? now + CART_TTL : saved.expiresAt
    if (!Number.isSafeInteger(expiresAt) || expiresAt <= now) return null
    const ids = new Set(products.map((product) => product.id))
    const cart = Object.fromEntries(Object.entries(legacy ? saved : saved.cart).filter(([id, quantity]) =>
      ids.has(id) && Number.isSafeInteger(quantity) && quantity > 0
    ))
    return Object.keys(cart).length ? { cart, expiresAt } : null
  } catch {
    return null
  }
}

export function setQuantity(cart, id, quantity) {
  if (!Number.isSafeInteger(quantity) || quantity < 0 || cart[id] === quantity) return cart
  const next = { ...cart }
  if (quantity === 0) delete next[id]
  else next[id] = quantity
  return next
}

export function quoteMessage(items, { name, email, phone }) {
  return [
    'Hola ECOZ, me gustaría cotizar los siguientes productos:',
    '',
    ...items.map(({ product, quantity }, i) =>
      `${i + 1}. ${product.brand} · ${product.name} — Cantidad: ${quantity}`
    ),
    '',
    '*Datos de contacto*',
    `Nombre: ${name.trim()}`,
    `Correo: ${email.trim()}`,
    `Teléfono: ${phone.trim()}`,
  ].join('\n')
}
