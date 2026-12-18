import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Icon from './Icon'
import { CATEGORIES, PRODUCTS } from '../data/catalog'
import { waLink } from '../lib/contact'
import ProductModal from './ProductModal'
import { useNearViewport } from '../lib/useNearViewport'
import { useCart } from '../lib/useCart'

const catName = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.short]))

export default function ProductShowcase({ category, onCategoryChange }) {
  const [section, loadImages] = useNearViewport()
  const [view, setView] = useState('carousel') // 'carousel' | 'grid'
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(null) // índice en `items` para el modal

  const items = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PRODUCTS.filter((p) => (category === 'all' || p.category === category))
      .filter((p) => !q || `${p.brand} ${p.name} ${p.desc}`.toLowerCase().includes(q))
  }, [category, query])

  return (
    <section ref={section} id="productos" className="section-top pb-20 sm:pb-28">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl max-md:mx-auto">
            <p className="font-display text-base font-semibold text-brand-600">Catálogo 2026</p>
            <h2 className="mt-2 text-section font-bold leading-[1.05]">Productos destacados</h2>
            <p className="mt-4 text-lg text-slate-600">
              Una muestra de las familias que suministramos. Toque cualquier producto para ver detalles y cotizarlo.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="relative flex-1 sm:flex-none">
              <span className="sr-only">Buscar producto o marca</span>
              <Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 text-base -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar marca o producto"
                className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3 text-base outline-none transition placeholder:text-slate-500 focus:border-brand-400 focus:ring-4 focus:ring-brand-100 sm:w-64"
              />
            </label>
            <div className="flex rounded-lg border border-slate-200 p-1" role="group" aria-label="Vista">
              {[
                { id: 'carousel', icon: 'images', label: 'Carrusel' },
                { id: 'grid', icon: 'th-large', label: 'Cuadrícula' },
              ].map(({ id, icon, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setView(id)}
                  aria-pressed={view === id}
                  aria-label={label}
                  title={label}
                  className={`inline-flex size-9 items-center justify-center rounded-md transition ${
                    view === id ? 'bg-ink-900 text-white' : 'text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  <Icon name={icon} className="text-[18px]" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Filtros por categoría */}
        <div className="no-scrollbar -mx-5 mt-8 overflow-x-auto px-5 sm:-mx-8 sm:px-8" role="tablist" aria-label="Categorías">
          <div className="flex w-max gap-2">
            {[{ id: 'all', short: 'Todos' }, ...CATEGORIES].map((c) => {
              const selected = category === c.id
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onCategoryChange(c.id)}
                  className={`h-10 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition ${
                    selected
                      ? 'bg-brand-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {c.short}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mt-8">
        {items.length === 0 ? (
          <div className="container-x">
            <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center">
              <p className="font-display text-lg font-semibold text-ink-900">Sin resultados para “{query}”</p>
              <p className="mt-2 text-slate-600">Es probable que también lo manejemos. Pregúntenos por WhatsApp.</p>
              <a
                href={waLink(`Hola ECOZ, ¿manejan ${query}?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white hover:bg-brand-700"
              >
                <Icon name="whatsapp" className="text-xl" /> Preguntar disponibilidad
              </a>
            </div>
          </div>
        ) : view === 'carousel' ? (
          <Carousel key={`${category}-${query}`} items={items} onOpen={setActive} loadImages={loadImages} />
        ) : (
          <div className="container-x">
            <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
              {items.map((p, i) => (
                <li key={p.id}>
                  <ProductCard product={p} onOpen={() => setActive(i)} compact loadImages={loadImages} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {active !== null && items[active] && (
        <ProductModal
          product={items[active]}
          category={catName[items[active].category]}
          position={`${active + 1} / ${items.length}`}
          onClose={() => setActive(null)}
          onPrev={() => setActive((i) => (i - 1 + items.length) % items.length)}
          onNext={() => setActive((i) => (i + 1) % items.length)}
        />
      )}
    </section>
  )
}

function Carousel({ items, onOpen, loadImages }) {
  const track = useRef(null)
  const [progress, setProgress] = useState(0)
  const [edges, setEdges] = useState({ start: true, end: false })

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setProgress(max > 0 ? el.scrollLeft / max : 1)
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 })
  }, [])

  useEffect(() => {
    update()
    const ro = new ResizeObserver(update)
    if (track.current) ro.observe(track.current)
    return () => ro.disconnect()
  }, [update])

  const scrollByPage = (dir) => {
    const el = track.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' })
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); scrollByPage(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); scrollByPage(-1) }
  }

  return (
    <div className="relative">
      <div
        ref={track}
        onScroll={update}
        onKeyDown={onKeyDown}
        tabIndex={0}
        role="region"
        aria-roledescription="carrusel"
        aria-label="Productos"
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-4 pt-1 scroll-px-5 outline-none sm:gap-6 sm:px-8 sm:scroll-px-8 xl:px-[max(2rem,calc((100vw-80rem)/2+2rem))] xl:scroll-px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
      >
        {items.map((p, i) => (
          <div
            key={p.id}
            className="w-[78%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2.3)] lg:w-[calc((100%-4.5rem)/3.4)] xl:w-[300px]"
          >
            <ProductCard product={p} onOpen={() => onOpen(i)} loadImages={loadImages} />
          </div>
        ))}
      </div>

      <div className="container-x mt-6 flex items-center gap-6">
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200" aria-hidden>
          <div
            className="h-full rounded-full bg-brand-600 transition-[width] duration-200"
            style={{ width: `${Math.max(8, progress * 100)}%` }}
          />
        </div>
        <span className="text-sm tabular-nums text-slate-600">{items.length} productos</span>
        <div className="flex gap-2">
          <ArrowButton dir="prev" disabled={edges.start} onClick={() => scrollByPage(-1)} />
          <ArrowButton dir="next" disabled={edges.end} onClick={() => scrollByPage(1)} />
        </div>
      </div>
    </div>
  )
}

function ArrowButton({ dir, ...props }) {
  const icon = dir === 'prev' ? 'chevron-left' : 'chevron-right'
  return (
    <button
      type="button"
      aria-label={dir === 'prev' ? 'Anterior' : 'Siguiente'}
      className="inline-flex size-11 items-center justify-center rounded-full border border-slate-200 bg-white text-ink-900 transition hover:border-brand-400 hover:text-brand-600 disabled:pointer-events-none disabled:opacity-35"
      {...props}
    >
      <Icon name={icon} className="text-xl" />
    </button>
  )
}

function ProductCard({ product, onOpen, compact = false, loadImages }) {
  const { add } = useCart()
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-md">
      <button type="button" onClick={onOpen} className="flex flex-1 flex-col text-left" aria-label={`Ver ${product.brand} ${product.name}`}>
        <div className={`relative overflow-hidden bg-gradient-to-b from-slate-50 to-white ${compact ? 'aspect-square' : 'aspect-[4/3.4]'}`}>
          <img
            src={loadImages ? product.image : undefined}
            alt={`${product.brand} ${product.name}`}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 size-full object-contain mix-blend-multiply transition duration-500 group-hover:scale-105 ${compact ? 'p-4 sm:p-6' : 'p-8'}`}
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200">
            {catName[product.category]}
          </span>
        </div>
        <div className={`flex flex-1 flex-col border-t border-slate-100 ${compact ? 'p-3.5 sm:p-5' : 'p-5'}`}>
          <p className="text-sm font-semibold text-brand-600">{product.brand}</p>
          <h3 className={`mt-0.5 font-semibold leading-tight text-ink-900 ${compact ? 'text-[15px] sm:text-base' : 'text-lg'}`}>
            {product.name}
          </h3>
          {!compact && <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-slate-600">{product.desc}</p>}
        </div>
      </button>
      <div className={compact ? 'px-3 pb-3 sm:px-5 sm:pb-5' : 'px-5 pb-5'}>
        <button
          type="button"
          onClick={() => add(product.id)}
          aria-label={`Agregar al carrito: ${product.brand} ${product.name}`}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-brand-50 text-sm font-semibold text-brand-700 transition hover:bg-brand-600 hover:text-white"
        >
          <Icon name="cart-plus" className="text-base" />
          <span>Agregar<span className={compact ? 'hidden sm:inline' : ''}> al carrito</span></span>
        </button>
      </div>
    </article>
  )
}

