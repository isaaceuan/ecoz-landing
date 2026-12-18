import { BRANDS } from '../data/catalog'
import { useNearViewport } from '../lib/useNearViewport'

const rowSize = Math.ceil(BRANDS.length / 3)
const ROWS = [BRANDS.slice(0, rowSize), BRANDS.slice(rowSize, 2 * rowSize), BRANDS.slice(2 * rowSize)]

export default function Brands() {
  const [section, loadImages] = useNearViewport()
  return (
    <section ref={section} id="marcas" className="section-top relative overflow-hidden bg-gradient-to-b from-ink-900 to-ink-950 pb-20 text-white sm:pb-24">
      <div className="container-x relative text-center">
        <p className="font-display text-base font-semibold text-brand-300">Portafolio</p>
        <h2 className="mx-auto mt-2 max-w-3xl text-section font-bold leading-[1.05] text-white">
          {BRANDS.length} marcas para su proyecto eléctrico y de automatización
        </h2>
      </div>

      <div className="relative mt-12 space-y-4 motion-safe:[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        {ROWS.map((row, r) => (
          <div key={r} className="flex overflow-hidden motion-reduce:overflow-x-auto">
            <ul
              className="flex w-max shrink-0 animate-marquee gap-4 pr-4 hover:[animation-play-state:paused]"
              style={r === 1 ? { animationDirection: 'reverse', animationDuration: '46s' } : undefined}
            >
              {[...row, ...row].map(({ name, logo }, i) => (
                <li
                  key={`${name}-${i}`}
                  aria-hidden={i >= row.length}
                  className="flex h-20 w-40 items-center justify-center rounded-xl bg-white px-5 py-4 opacity-80 grayscale-75 transition-[opacity,filter] duration-300 ease-out hover:opacity-100 hover:grayscale-0 active:opacity-100 active:grayscale-0 sm:h-24 sm:w-48 sm:px-6 sm:py-5 motion-reduce:aria-hidden:hidden"
                >
                  <img src={loadImages ? logo : undefined} alt={name} title={name} width="144" height="56" loading="lazy" decoding="async" className="max-h-full max-w-full object-contain" />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="container-x relative mt-10 text-center text-xs text-slate-400">
        Marcas y modelos sujetos a validación de suministro. Su inclusión no implica distribución autorizada.
        Las marcas pertenecen a sus titulares.
      </p>
    </section>
  )
}
