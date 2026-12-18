import Icon from './Icon'
import { CATEGORIES, PRODUCTS } from '../data/catalog'

const counts = PRODUCTS.reduce((acc, p) => ({ ...acc, [p.category]: (acc[p.category] ?? 0) + 1 }), {})

export default function Categories({ onSelect }) {
  return (
    <section id="categorias" className="section-top bg-slate-50 pb-20 sm:pb-28">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-display text-base font-semibold text-brand-600">Un solo proveedor</p>
          <h2 className="mt-2 text-section font-bold leading-[1.05]">
            Todo para sus proyectos de automatización e instalaciones eléctricas.
          </h2>
          <p className="mt-4 text-lg text-balance text-slate-600">
            Integramos requerimientos de equipos, materiales y refacciones en una sola cotización.
          </p>
        </div>

        <ul className="mt-12 grid min-[360px]:grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {CATEGORIES.map(({ id, name, blurb, icon }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => onSelect(id)}
                className="group relative flex h-full w-full flex-col rounded-2xl border border-slate-200 bg-white px-3 py-4 text-left sm:p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-md"
              >
                <span className="flex items-start justify-between">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-50 sm:size-12 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                    <Icon name={icon} className="text-2xl" />
                  </span>
                  <Icon name="external-link-alt" className="text-xl text-slate-300 transition group-hover:text-brand-500" />
                </span>
                <span className="mt-4 font-display text-[clamp(0.875rem,3.8vw,1rem)] font-semibold sm:mt-5 sm:text-lg leading-tight text-ink-900">{name}</span>
                <span className="mt-2 hidden text-[15px] leading-relaxed text-slate-600 sm:block">{blurb}</span>
                <span className="mt-auto pt-3 text-[13px] font-normal text-brand-600 sm:pt-5 sm:text-sm">
                  {counts[id] ?? 0} líneas
                </span>
              </button>
            </li>
          ))}
          <li>
            <div className="flex h-full flex-col justify-between rounded-2xl bg-ink-900 p-4 text-white sm:p-6">
              <p className="font-display text-base font-semibold sm:text-lg">¿No encuentra su equipo?</p>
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
