import { useEffect, useRef } from 'react'
import Icon from './Icon'
import { useCart } from '../lib/useCart'

export default function ProductModal({ product, category, position, onClose, onPrev, onNext }) {
  const { add } = useCart()
  const dialog = useRef(null)
  // Guardamos los handlers en una ref para no re-ejecutar el efecto en cada render
  const handlers = useRef({ onClose, onPrev, onNext })
  useEffect(() => {
    handlers.current = { onClose, onPrev, onNext }
  }, [onClose, onPrev, onNext])

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const lastFocus = document.activeElement
    dialog.current?.focus()
    const onKey = (e) => {
      const h = handlers.current
      if (e.key === 'Escape') h.onClose()
      if (e.key === 'ArrowRight') h.onNext()
      if (e.key === 'ArrowLeft') h.onPrev()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      lastFocus?.focus?.()
    }
  }, [])

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6">
      <div className="absolute inset-0 bg-ink-950/75 backdrop-blur-sm" onClick={onClose} aria-hidden />

      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-title"
        tabIndex={-1}
        className="relative grid max-h-[92dvh] w-full max-w-4xl animate-fade-up overflow-y-auto rounded-t-3xl bg-white shadow-2xl outline-none sm:rounded-3xl md:grid-cols-[1.1fr_1fr]"
      >
        <div className="relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-8 md:aspect-auto md:min-h-[440px] md:p-12">
          <img src={product.image} alt={`${product.brand} ${product.name}`} className="max-h-[320px] w-auto object-contain mix-blend-multiply" />
          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
            <NavBtn label="Producto anterior" onClick={onPrev}><Icon name="chevron-left" className="text-xl" /></NavBtn>
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold tabular-nums text-slate-600 shadow-sm">{position}</span>
            <NavBtn label="Producto siguiente" onClick={onNext}><Icon name="chevron-right" className="text-xl" /></NavBtn>
          </div>
        </div>

        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">{category}</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              className="-mr-2 -mt-2 inline-flex size-11 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-ink-900"
            >
              <Icon name="times" className="text-xl" />
            </button>
          </div>

          <p className="mt-4 font-semibold text-brand-600">{product.brand}</p>
          <h3 id="product-title" className="mt-1 text-[1.6875rem] font-bold leading-tight">{product.name}</h3>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">{product.desc}</p>
          {product.extra && <p className="mt-2 text-slate-600">{product.extra}</p>}

          <div className="mt-6 flex gap-3 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">
            <Icon name="info-circle" className="mt-0.5 text-base shrink-0 text-brand-500" />
            <p>
              Para cotizar comparta marca, número de parte, cantidad y fecha requerida. Disponibilidad y
              especificaciones se confirman por escrito.
            </p>
          </div>

          <div className="mt-auto pt-8">
            <button
              type="button"
              onClick={() => { onClose(); add(product.id) }}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-600 font-semibold text-white transition hover:bg-brand-700"
            >
              <Icon name="cart-plus" className="text-xl" />
              Agregar al carrito
            </button>
            <p className="mt-3 text-center text-xs text-slate-600">Imagen de referencia.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function NavBtn({ label, children, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="inline-flex size-11 items-center justify-center rounded-full bg-white text-ink-900 shadow-md ring-1 ring-slate-200 transition hover:text-brand-600"
      {...props}
    >
      {children}
    </button>
  )
}
