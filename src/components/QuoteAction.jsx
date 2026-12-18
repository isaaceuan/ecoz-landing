import { useCart } from '../lib/useCart'
import { waLink } from '../lib/contact'

export default function QuoteAction({ children, className, onOpen }) {
  const { count, openCart } = useCart()
  if (count) {
    return (
      <button type="button" className={className} onClick={() => { onOpen?.(); openCart() }}>
        {children}
      </button>
    )
  }
  return (
    <a
      href={waLink('Hola ECOZ, me gustaría solicitar una cotización.')}
      target="_blank" rel="noopener noreferrer" className={className}
    >
      {children}
    </a>
  )
}
