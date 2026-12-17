import { BRANDS } from '../data/catalog'

const half = Math.ceil(BRANDS.length / 2)
const ROWS = [BRANDS.slice(0, half), BRANDS.slice(half)]

export default function Brands() {
  return (
    <section id="marcas" className="relative overflow-hidden bg-gradient-to-b from-ink-900 to-ink-950 py-20 text-white sm:py-24">
      <div className="container-x relative text-center">
        <p className="font-display text-base font-semibold text-brand-300">Portafolio</p>
        <h2 className="mx-auto mt-2 max-w-3xl text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05] text-white">
          Más de {BRANDS.length - 2} marcas para su proyecto eléctrico y de automatización
        </h2>
      </div>

      <div className="relative mt-12 space-y-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        {ROWS.map((row, r) => (
          <div key={r} className="flex overflow-hidden">
            <ul
              className="flex w-max shrink-0 animate-marquee gap-4 pr-4 hover:[animation-play-state:paused]"
              style={r === 1 ? { animationDirection: 'reverse', animationDuration: '46s' } : undefined}
            >
              {[...row, ...row].map((b, i) => (
                <li
                  key={`${b}-${i}`}
                  aria-hidden={i >= row.length}
                  className="flex h-16 items-center whitespace-nowrap rounded-xl border border-white/10 bg-white/[0.04] px-7 font-display text-xl font-semibold tracking-wide text-slate-200 transition hover:border-brand-400/50 hover:text-white"
                >
                  {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="container-x relative mt-10 text-center text-xs text-slate-500">
        Marcas y modelos sujetos a validación de suministro. Su inclusión no implica distribución autorizada.
        Las marcas pertenecen a sus titulares.
      </p>
    </section>
  )
}
