export const CONTACT = {
  phones: [
    { label: '999 529 5925', tel: '+529995295925', wa: '529995295925' },
    { label: '999 128 9567', tel: '+529991289567', wa: '529991289567' },
  ],
  email: 'ventas@ecozindustrial.com',
  city: 'Mérida, Yucatán',
}

/** Construye un enlace de WhatsApp con mensaje prellenado. */
export function waLink(message = '', phone = CONTACT.phones[0].wa) {
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${phone}${text}`
}
