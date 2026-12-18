import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import logo from '../assets/logo-ecoz.webp'
import QuoteAction from './QuoteAction'
import { useCart } from '../lib/useCart'

const NAV = [
  { href: '#categorias', label: 'Categorías' },
  { href: '#productos', label: 'Productos' },
  { href: '#marcas', label: 'Marcas' },
  { href: '#proceso', label: 'Cómo cotizar' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Header() {
  const { count, openCart, addSequence } = useCart()
  const menu = useRef(null)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    const closeOnDesktop = () => {
      if (desktop.matches) menu.current.close()
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'inset-shadow-[0_-1px_0_rgba(255,255,255,0.1)] bg-ink-950/90 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="container-x site-bar flex items-center justify-between gap-6">
        <a href="#inicio" className="shrink-0" aria-label="ECOZ Industrial, ir al inicio">
          <img src={logo} alt="ECOZ Industrial" width="136" height="48" className="h-8 w-auto sm:h-11" />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-md px-3.5 py-2 text-[15px] font-semibold text-slate-300 transition hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button" onClick={openCart} aria-haspopup="dialog" aria-controls="carrito"
            aria-label={`Abrir carrito, ${count} ${count === 1 ? 'unidad' : 'unidades'}`}
            className="relative inline-flex size-11 items-center justify-center rounded-lg text-white hover:bg-white/10"
          >
            <Icon key={addSequence} name="shopping-cart" className={`text-lg sm:text-xl ${addSequence ? 'motion-safe:animate-cart-pop' : ''}`} />
            {count > 0 && (
              <span className="absolute right-0 top-0 min-w-[18px] rounded-full bg-volt-400 px-1 text-[11px] font-bold leading-[18px] text-ink-950 sm:-right-1 sm:-top-0.5 sm:min-w-5 sm:text-xs sm:leading-5">
                {count > 99 ? '99+' : count}
              </span>
            )}
          </button>
          <span role="status" className="sr-only">
            {addSequence > 0 && `Carrito actualizado. ${count} ${count === 1 ? 'unidad' : 'unidades'}.`}
          </span>
          <QuoteAction
            className="hidden items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 sm:inline-flex"
          >
            <Icon name="whatsapp" className="text-base" />
            Cotizar ahora
          </QuoteAction>
          <button
            type="button"
            onClick={() => {
              menu.current.showModal()
              setOpen(true)
            }}
            className="inline-flex size-11 items-center justify-center rounded-lg text-white hover:bg-white/10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Abrir menú"
          >
            <Icon name="bars" className="text-xl sm:text-2xl" />
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        id="mobile-nav"
        aria-label="Menú principal"
        className="mobile-menu bg-ink-950 text-white"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.clientX < event.currentTarget.getBoundingClientRect().left) menu.current.close()
        }}
      >
        <div className="site-bar flex items-center justify-between px-5">
          <span className="font-display text-lg font-semibold">Menú</span>
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={() => menu.current.close()}
            className="inline-flex size-11 items-center justify-center rounded-lg hover:bg-white/10"
          >
            <Icon name="times" className="text-xl sm:text-2xl" />
          </button>
        </div>
        <nav aria-label="Móvil" className="flex flex-col gap-1 px-5 pb-8 pt-2">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => menu.current.close()}
              className="border-b border-white/10 py-3 text-base font-semibold text-white"
            >
              {item.label}
            </a>
          ))}
          <QuoteAction
            onClick={() => menu.current.close()}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 p-3 text-sm font-semibold text-white"
          >
            <Icon name="whatsapp" className="text-[18px]" />
            Cotizar por WhatsApp
          </QuoteAction>
        </nav>
      </dialog>
    </header>
  )
}
