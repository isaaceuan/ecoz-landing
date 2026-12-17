import { useEffect, useState } from 'react'
import { Menu, X, MessageCircle } from 'lucide-react'
import logo from '../assets/logo-ecoz.png'
import { waLink } from '../lib/contact'

const NAV = [
  { href: '#categorias', label: 'Categorías' },
  { href: '#productos', label: 'Productos' },
  { href: '#marcas', label: 'Marcas' },
  { href: '#proceso', label: 'Cómo cotizar' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-white/10 bg-ink-950/90 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <a href="#inicio" className="shrink-0" aria-label="ECOZ Industrial, ir al inicio">
          <img src={logo} alt="ECOZ Industrial" width="136" height="48" className="h-10 w-auto sm:h-11" />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-md px-3.5 py-2 text-[15px] font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink('Hola ECOZ, me gustaría solicitar una cotización.')}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 sm:inline-flex"
          >
            <MessageCircle className="size-4" aria-hidden />
            Cotizar ahora
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-lg text-white hover:bg-white/10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      <div
        id="mobile-nav"
        className={`overflow-hidden transition-[max-height] duration-300 lg:hidden ${open ? 'max-h-[100dvh]' : 'max-h-0'}`}
      >
        <nav aria-label="Móvil" className="container-x flex h-[calc(100dvh-72px)] flex-col gap-1 pb-8 pt-2">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/10 py-4 font-display text-2xl font-semibold text-white"
            >
              {item.label}
            </a>
          ))}
          <a
            href={waLink('Hola ECOZ, me gustaría solicitar una cotización.')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-5 py-4 font-semibold text-white"
          >
            <MessageCircle className="size-5" aria-hidden />
            Cotizar por WhatsApp
          </a>
        </nav>
      </div>
    </header>
  )
}
