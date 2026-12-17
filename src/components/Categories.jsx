import { ArrowUpRight } from 'lucide-react'
import { CATEGORIES, PRODUCTS } from '../data/catalog'

const counts = PRODUCTS.reduce((acc, p) => ({ ...acc, [p.category]: (acc[p.category] ?? 0) + 1 }), {})

export default function Categories({ onSelect }) {
  return (
    <section id="categorias" className="bg-slate-50 py-20 sm:py-28">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="font-display text-base font-semibold text-brand-600">Un solo proveedor</p>
          <h2 className="mt-2 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05]">
            Todo lo que su instalación necesita, de la acometida al sensor
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Integramos requerimientos de equipos, materiales y refacciones en una sola cotización.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {CATEGORIES.map(({ id, name, blurb, icon: Icon }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => onSelect(id)}
                className="group relative flex h-full w-full flex-col rounded-2xl border border-slate-200 bg-white p-4 text-left sm:p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-md"
              >
                <span className="flex items-start justify-between">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-50 sm:size-12 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <ArrowUpRight className="size-5 text-slate-300 transition group-hover:text-brand-500" aria-hidden />
                </span>
                <span className="mt-4 font-display text-[17px] font-semibold sm:mt-5 sm:text-xl leading-tight text-ink-900">{name}</span>
                <span className="mt-2 hidden text-[15px] leading-relaxed text-slate-600 sm:block">{blurb}</span>
                <span className="mt-auto pt-3 text-[13px] font-medium text-brand-600 sm:pt-5 sm:text-sm">
                  {counts[id] ?? 0} líneas
                </span>
              </button>
            </li>
          ))}
          <li>
            <div className="flex h-full flex-col justify-between rounded-2xl bg-ink-900 p-4 text-white sm:p-6">
              <p className="font-display text-[17px] font-semibold sm:text-xl">¿No encuentra su equipo?</p>
              <p className="mt-2 hidden text-[15px] text-slate-300 sm:block">
                Trabajamos con muchas más marcas y familias. Envíenos el número de parte y lo buscamos por usted.
              </p>
              <a href="#contacto" className="mt-3 inline-flex text-[15px] font-semibold text-brand-300 sm:mt-5 hover:text-brand-200">
                Enviar requerimiento →
              </a>
            </div>
          </li>
        </ul>
      </div>
    </section>
  )
}
