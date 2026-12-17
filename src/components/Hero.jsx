import { useEffect, useState } from 'react'
import { ArrowRight, MessageCircle, Truck, Layers, BadgeCheck } from 'lucide-react'
import { waLink } from '../lib/contact'
import { BRANDS, CATEGORIES, PRODUCTS } from '../data/catalog'
import tablero from '../assets/hero/tablero.webp'
import electricista from '../assets/hero/electricista.webp'
import salaControl from '../assets/hero/sala-control.webp'

/*
  Fotografías de uso libre (Licencia Unsplash: uso comercial sin atribución obligatoria).
  - Tablero de control: unsplash.com/photos/NAchd3UmxXo
  - Electricista con multímetro: unsplash.com/photos/PkHf7BUWbtk
  - Sala de control: unsplash.com/photos/C3DfIgig1j8
  Para cambiarlas, reemplace los archivos en src/assets/hero/ (recomendado 1280×960 WebP).
*/
const SLIDES = [
  { src: tablero, caption: 'Tableros de control y automatización' },
  { src: electricista, caption: 'Mantenimiento eléctrico industrial' },
  { src: salaControl, caption: 'Distribución y control de potencia' },
]

const floatA = PRODUCTS.find((p) => p.id === 'siemens-3va')
const floatB = PRODUCTS.find((p) => p.id === 'schneider-altivar')

export default function Hero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 5000)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-gradient-to-b from-ink-950 via-ink-900 to-ink-800 pt-[72px] text-white"
    >

      <div className="container-x grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-28">
        <div className="animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm font-medium text-slate-200">
            <span className="size-1.5 rounded-full bg-brand-300" />
            Mérida, Yucatán · Envíos a todo México
          </p>

          <h1 className="mt-6 text-[clamp(2.4rem,5.4vw,4.25rem)] font-bold leading-[1.02] tracking-tight text-white">
            Material eléctrico y automatización para la{' '}
            <span className="text-brand-300">
              industria que no se detiene
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            Protección, conductores, canalización, transformación, control e instrumentación de las
            marcas líderes. Atención directa para plantas industriales, integradores y áreas de mantenimiento.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#productos"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3.5 font-semibold text-white transition hover:bg-brand-700"
            >
              Ver productos
              <ArrowRight className="size-5 transition group-hover:translate-x-1" aria-hidden />
            </a>
            <a
              href={waLink('Hola ECOZ, me gustaría solicitar una cotización.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
            >
              <MessageCircle className="size-5" aria-hidden />
              Cotizar por WhatsApp
            </a>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-8">
            {[
              { icon: BadgeCheck, value: `${BRANDS.length - 2}+`, label: 'Marcas' },
              { icon: Layers, value: CATEGORIES.length, label: 'Categorías' },
              { icon: Truck, value: 'MX', label: 'Envíos' },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label}>
                <dt className="flex items-center gap-1.5 text-sm text-slate-400">
                  <Icon className="size-4 text-slate-500" aria-hidden />
                  {label}
                </dt>
                <dd className="mt-1 font-display text-3xl font-bold text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual: slideshow + tarjetas flotantes de producto */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative aspect-[4/3.4] overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-xl shadow-black/30 sm:aspect-[4/3]">
            {SLIDES.map((s, i) => (
              <img
                key={s.caption}
                src={s.src}
                alt={s.caption}
                loading={i === 0 ? 'eager' : 'lazy'}
                fetchPriority={i === 0 ? 'high' : 'auto'}
                className={`absolute inset-0 size-full object-cover transition-all duration-[1400ms] ease-out ${
                  i === index ? 'scale-105 opacity-100' : 'scale-100 opacity-0'
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
              <p className="font-display text-lg font-semibold text-white sm:text-xl">{SLIDES[index].caption}</p>
              <div className="flex gap-1.5" role="tablist" aria-label="Imágenes destacadas">
                {SLIDES.map((s, i) => (
                  <button
                    key={s.caption}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={s.caption}
                    onClick={() => setIndex(i)}
                    className="flex h-11 items-center"
                  >
                    <span className={`block h-1.5 rounded-full transition-all ${i === index ? 'w-7 bg-white' : 'w-3 bg-white/40'}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <FloatCard product={floatA} className="-left-4 bottom-24 hidden sm:flex lg:-left-10" />
          <FloatCard product={floatB} className="-right-4 -top-6 hidden sm:flex lg:-right-6" delay />
        </div>
      </div>
    </section>
  )
}

function FloatCard({ product, className = '', delay = false }) {
  if (!product) return null
  return (
    <div
      className={`absolute w-44 flex-col rounded-xl border border-white/10 bg-white p-3 shadow-2xl shadow-black/40 animate-float ${className}`}
      style={delay ? { animationDelay: '-3s' } : undefined}
    >
      <img src={product.image} alt="" className="h-24 w-full object-contain" />
      <p className="mt-2 text-xs font-medium text-brand-600">{product.brand}</p>
      <p className="font-display text-[15px] font-semibold leading-tight text-ink-900">{product.name}</p>
    </div>
  )
}
