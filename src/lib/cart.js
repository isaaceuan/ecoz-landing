export const CART_KEY = 'ecoz:cart:v1'

export function readCart(raw, products) {
  try {
    const saved = JSON.parse(raw)
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {}
    const ids = new Set(products.map((product) => product.id))
    return Object.fromEntries(Object.entries(saved).filter(([id, quantity]) =>
      ids.has(id) && Number.isSafeInteger(quantity) && quantity > 0
    ))
  } catch {
    return {}
  }
}

export function setQuantity(cart, id, quantity) {
  if (!Number.isSafeInteger(quantity) || quantity < 0) return cart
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
