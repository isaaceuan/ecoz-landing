import { MessageCircle } from 'lucide-react'
import { waLink } from '../lib/contact'

export default function WhatsAppFab() {
  return (
    <a
      href={waLink('Hola ECOZ, me gustaría solicitar una cotización.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition hover:scale-105"
    >
      <MessageCircle className="relative size-7" aria-hidden />
    </a>
  )
}
