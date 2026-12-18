import { waLink } from '../lib/contact'

export default function QuoteAction({ children, className, onClick }) {
  return (
    <a
      href={waLink('Hola ECOZ, me gustaría solicitar una cotización.')}
      onClick={onClick}
      target="_blank" rel="noopener noreferrer" className={className}
    >
      {children}
    </a>
  )
}
