import { useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import Icon from './Icon'
import { waLink } from '../lib/contact'
import { BRANDS, CATEGORIES } from '../data/catalog'
import tablero from '../assets/hero/tablero.webp'
import electricista from '../assets/hero/electricista.webp'
import salaControl from '../assets/hero/sala-control.webp'
import tableroWide from '../assets/hero/tablero.avif'
import tableroPortrait from '../assets/hero/tablero-portrait.avif'
import electricistaWide from '../assets/hero/electricista.avif'
import electricistaPortrait from '../assets/hero/electricista-portrait.avif'
import salaWide from '../assets/hero/sala-control.avif'
import salaPortrait from '../assets/hero/sala-control-portrait.avif'

/*
  Fotografías de uso libre (Licencia Unsplash: uso comercial sin atribución obligatoria).
  - Tablero de control: unsplash.com/photos/NAchd3UmxXo
  - Electricista con multímetro: unsplash.com/photos/PkHf7BUWbtk
  - Sala de control: unsplash.com/photos/C3DfIgig1j8
  Mantener las versiones AVIF horizontal y vertical junto al WebP de respaldo.
  El primer par de AVIF también se precarga en index.html.
*/
const SLIDES = [
  { src: tablero, wide: tableroWide, portrait: tableroPortrait, caption: 'Tableros de control y automatización' },
  { src: electricista, wide: electricistaWide, portrait: electricistaPortrait, caption: 'Mantenimiento eléctrico industrial' },
  { src: salaControl, wide: salaWide, portrait: salaPortrait, caption: 'Distribución y control de potencia' },
]

const controlClass = 'inline-flex size-11 items-center justify-center rounded-full border border-white/35 bg-ink-950/25 text-white transition hover:bg-white/20'

export default function Hero() {
  const slider = useRef(null)
  const [index, setIndex] = useState(0)
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [playing, setPlaying] = useState(!reducedMotion)

  function togglePlayback() {
    const { autoplay } = slider.current
    if (autoplay.running) autoplay.stop()
    else autoplay.start()
  }

  return (
    <section id="inicio" aria-label="ECOZ Industrial" className="relative isolate overflow-hidden bg-ink-950 text-white">
      <div className="absolute inset-0">
        <Swiper
          modules={[Autoplay, EffectFade]}
          className="size-full"
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={reducedMotion ? 0 : 900}
          rewind
          autoplay={{ enabled: !reducedMotion, delay: 5500, disableOnInteraction: false }}
          onSwiper={(swiper) => { slider.current = swiper }}
          onSlideChange={(swiper) => setIndex(swiper.activeIndex)}
          onAutoplayStart={() => setPlaying(true)}
          onAutoplayStop={() => setPlaying(false)}
        >
          {SLIDES.map(({ src, wide, portrait, caption }, i) => (
            <SwiperSlide key={src}>
              <picture>
                <source type="image/avif" media="(max-aspect-ratio: 3/4)" srcSet={portrait} width="720" height="960" />
                <source type="image/avif" srcSet={wide} />
                <img
                  src={src}
                  width="1280"
                  height="960"
                  alt={caption}
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  className="size-full object-cover"
                />
              </picture>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="hero-shade pointer-events-none absolute inset-0 z-10" />
      </div>

      <div className="container-x pointer-events-none relative z-10 flex min-h-[95svh] flex-col justify-center pt-28 pb-8 sm:pt-32 sm:pb-12 lg:pt-36">
        <div className="max-w-[52rem] animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm font-normal text-slate-200 max-md:mx-auto max-md:flex max-md:w-fit max-md:text-center">
            <span className="size-1.5 rounded-full bg-brand-300" />
            Mérida, Yucatán · Envíos a todo México
          </p>

          <h1 className="mt-6 text-[clamp(1.875rem,8.5vw,3.75rem)] font-bold leading-[1.06] text-white lg:text-[clamp(2.75rem,4.75vw,3.75rem)]">
            Automatización, control y Material eléctrico, para la{' '}
            <span className="text-brand-300">
              industria que no se detiene
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-100 sm:text-lg">
            Suministro industrial, variadores de frecuencia, PLC, HMI’s, motores, sensores, instrumentación, canalización,
            protección eléctrica y mucho más.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row [&>a]:pointer-events-auto">
            <a
              href="#productos"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3.5 font-semibold text-white transition hover:bg-brand-700"
            >
              Ver productos
              <Icon name="arrow-right" className="text-xl transition group-hover:translate-x-1" />
            </a>
            <a
              href={waLink('Hola ECOZ, me gustaría solicitar una cotización.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
            >
              <Icon name="whatsapp" className="text-xl" />
              Cotizar por WhatsApp
            </a>
          </div>

        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-white/25 pt-5 md:flex-row md:items-end md:justify-between lg:mt-12">
          <dl className="grid w-full max-w-md grid-cols-3 gap-3">
            {[
              { icon: 'check-circle', value: BRANDS.length, label: 'Marcas' },
              { icon: 'layer-group', value: CATEGORIES.length, label: 'Categorías' },
              { icon: 'truck', value: 'MX', label: 'Envíos' },
            ].map(({ icon, value, label }) => (
              <div key={label}>
                <dt className="flex items-center gap-1.5 text-sm text-slate-300">
                  <Icon name={icon} className="text-base text-slate-300" />
                  {label}
                </dt>
                <dd className="mt-1 font-display text-[1.6875rem] font-bold text-white">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-col items-start gap-3 md:items-end md:pr-16">
            <p className="hidden text-right text-sm text-slate-200 md:block">{SLIDES[index].caption}</p>
            <div role="group" aria-label="Imágenes destacadas" className="pointer-events-auto flex items-center gap-2">
              <button type="button" className={controlClass} aria-label="Imagen anterior" onClick={() => slider.current.slidePrev()}>
                <Icon name="chevron-left" />
              </button>
              <span className="mx-2 text-sm font-semibold tabular-nums" aria-live={playing ? 'off' : 'polite'}>
                {String(index + 1).padStart(2, '0')} <span className="text-slate-300">/ {String(SLIDES.length).padStart(2, '0')}</span>
              </span>
              <button type="button" className={controlClass} aria-label="Imagen siguiente" onClick={() => slider.current.slideNext()}>
                <Icon name="chevron-right" />
              </button>
              <button type="button" className={`${controlClass} not-focus-visible:sr-only`} aria-label={playing ? 'Pausar carrusel' : 'Reproducir carrusel'} onClick={togglePlayback}>
                <Icon name={playing ? 'pause' : 'play'} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
