import { useState } from 'react'
import { quoteMessage } from '../lib/cart'
import { waLink } from '../lib/contact'
import Icon from './Icon'

const primary = 'flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-3 font-semibold text-white transition hover:bg-brand-700'
const field = 'mt-1 block h-12 w-full rounded-lg border border-slate-300 px-3 text-base font-normal focus:border-brand-500'
const stepButton = 'size-10 text-brand-700 hover:bg-brand-50 disabled:text-slate-300'

function CartItem({ product, quantity, onQuantity }) {
  const title = product.brand + ' ' + product.name
  return (
    <li className="flex gap-3 py-3 sm:py-5">
      <img src={product.image} alt="" loading="lazy" width="72" height="72" className="size-16 rounded-lg bg-slate-50 object-contain p-1 sm:size-20" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-brand-700">{product.brand}</p>
        <h3 className="mt-0.5 text-base font-semibold leading-tight">{product.name}</h3>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-1">
          <div className="flex overflow-hidden rounded-lg border border-slate-200">
            <button type="button" className={stepButton} disabled={quantity === 1}
              aria-label={`Restar uno a ${title}`} onClick={() => onQuantity(product.id, quantity - 1)}>
              <Icon name="minus" className="text-xs" />
            </button>
            <input
              key={quantity}
              aria-label={`Cantidad de ${title}`}
              type="text" inputMode="numeric" defaultValue={quantity}
              className="h-10 w-14 text-center font-semibold tabular-nums focus:outline-offset-[-2px]"
              onFocus={(e) => e.target.select()}
              onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }}
              onBlur={(e) => {
                const value = e.target.value.trim()
                const number = Number(value)
                if (/^\d+$/.test(value) && Number.isSafeInteger(number) && number > 0) {
                  onQuantity(product.id, number)
                  e.target.value = String(number)
                } else e.target.value = String(quantity)
              }}
            />
            <button type="button" className={stepButton} aria-label={`Sumar uno a ${title}`}
              onClick={() => onQuantity(product.id, quantity + 1)}>
              <Icon name="plus" className="text-xs" />
            </button>
          </div>
          <button type="button" aria-label={`Quitar ${title}`} title="Quitar producto"
            className="size-10 rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-700"
            onClick={() => onQuantity(product.id, 0)}>
            <Icon name="trash-alt" />
          </button>
        </div>
      </div>
    </li>
  )
}

function Checkout({ items, draft, onBack }) {
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    if (!data.name.trim()) return setError('Escriba su nombre.')
    const digits = data.phone.replace(/\D/g, '')
    if (!/^\+?[\d ().-]+$/.test(data.phone.trim()) || digits.length < 7 || digits.length > 15) {
      return setError('Revise su teléfono. Incluya de 7 a 15 dígitos y la lada.')
    }
    setError('')
    window.open(waLink(quoteMessage(items, data)), '_blank', 'noopener,noreferrer')
  }

  return (
    <form className="flex min-h-0 flex-1 flex-col" onSubmit={submit}>
      <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-7">
        <button type="button" onClick={(e) => onBack(Object.fromEntries(new FormData(e.currentTarget.form)))} className="flex items-center gap-2 text-sm font-semibold text-brand-700">
          <Icon name="arrow-left" /> Volver al carrito
        </button>
        <div className="space-y-4 text-sm font-semibold">
          <label className="block">Nombre
            <input name="name" defaultValue={draft.name} required autoComplete="name" maxLength={100} className={field} placeholder="Nombre completo" />
          </label>
          <label className="block">Correo electrónico
            <input name="email" defaultValue={draft.email} required type="email" autoComplete="email" maxLength={254} className={field} placeholder="nombre@empresa.com" />
          </label>
          <label className="block">Teléfono
            <input name="phone" defaultValue={draft.phone} required type="tel" autoComplete="tel" maxLength={30} className={field} placeholder="Número con lada" />
          </label>
        </div>
        <div className="rounded-xl bg-slate-50 p-4 text-sm">
          <h3 className="font-semibold">Productos a cotizar</h3>
          <ul className="mt-2 space-y-2 text-slate-700">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="flex items-start gap-3">
                <span className="font-semibold text-brand-700">{quantity}×</span>
                <span>{product.brand} · {product.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 px-5 py-3 sm:py-5">
        {error && <p role="alert" className="mb-3 text-sm text-red-700">{error}</p>}
        <p className="mb-3 text-sm text-slate-600">WhatsApp abrirá el mensaje con sus datos y productos. Revíselo y pulse Enviar.</p>
        <button type="submit" className={primary}><Icon name="whatsapp" className="text-xl" /> Cotizar por WhatsApp</button>
      </div>
    </form>
  )
}

export default function CartDrawer({ dialog, items, storageError, onQuantity, onClear }) {
  const [checkout, setCheckout] = useState(false)
  const [draft, setDraft] = useState({})
  const [confirmClear, setConfirmClear] = useState(false)
  const close = () => dialog.current.close()
  const showCheckout = checkout && items.length > 0

  return (
    <dialog
      id="carrito" ref={dialog} aria-labelledby="cart-title"
      className="mobile-menu cart-panel bg-white text-ink-900"
      onClose={() => { setCheckout(false); setConfirmClear(false); setDraft({}) }}
      onClick={(event) => {
        if (event.clientX < event.currentTarget.getBoundingClientRect().left) close()
      }}
    >
      <div className="flex h-full flex-col">
        <div className="flex min-h-14 shrink-0 items-center justify-between gap-3 bg-ink-950 px-5 text-white sm:py-4">
          <div className="flex items-center gap-3">
            <Icon name="shopping-cart" className="text-brand-300" />
            <h2 id="cart-title" className="text-base font-semibold text-white sm:text-xl" aria-live="polite">
              {showCheckout ? 'Datos de contacto' : 'Carrito de cotización'}
            </h2>
          </div>
          <button type="button" aria-label="Cerrar carrito" className="size-11 shrink-0 rounded-lg hover:bg-white/10" onClick={close}>
            <Icon name="times" className="text-xl" />
          </button>
        </div>
        {storageError && <p role="status" className="bg-amber-50 px-5 py-2 text-sm">Este navegador no permite guardar el carrito. Podría perderlo al recargar.</p>}
        {!items.length ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 overflow-auto px-6 text-center">
            <Icon name="shopping-cart" className="text-4xl text-brand-600" />
            <h3 className="text-xl font-semibold">Su carrito está vacío</h3>
            <p className="mb-2 text-slate-600">Agregue productos del catálogo para solicitar una cotización.</p>
            <a href="#productos" onClick={close} className={primary}>Ver productos <Icon name="arrow-right" /></a>
          </div>
        ) : showCheckout ? (
          <Checkout items={items} draft={draft} onBack={(data) => { setDraft(data); setCheckout(false) }} />
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 sm:px-7">
              <div className="flex items-center justify-between gap-2 border-b border-slate-200 py-3 text-sm sm:py-4">
                <span className="font-semibold">{items.length} {items.length === 1 ? 'producto' : 'productos'}</span>
                {confirmClear ? (
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setConfirmClear(false)}>Cancelar</button>
                    <button type="button" className="font-semibold text-red-700" onClick={() => { onClear(); setConfirmClear(false) }}>Sí, vaciar</button>
                  </div>
                ) : (
                  <button type="button" className="font-semibold text-slate-600 hover:text-red-700" onClick={() => setConfirmClear(true)}>Vaciar carrito</button>
                )}
              </div>
              <ul className="divide-y divide-slate-200">
                {items.map(({ product, quantity }) => (
                  <CartItem key={product.id} product={product} quantity={quantity} onQuantity={onQuantity} />
                ))}
              </ul>
            </div>
            <div className="space-y-1 border-t border-slate-200 px-5 py-3 sm:space-y-2 sm:py-5">
              <button type="button" className={primary} onClick={() => { setCheckout(true); setConfirmClear(false) }}>
                Cotizar <Icon name="arrow-right" />
              </button>
              <button type="button" className="h-11 w-full font-semibold text-brand-700 hover:underline" onClick={close}>Seguir agregando</button>
            </div>
          </>
        )}
      </div>
    </dialog>
  )
}
