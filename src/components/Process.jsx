import { ClipboardList, SearchCheck, FileText, Truck, ShieldCheck, Headset, Factory } from 'lucide-react'

const STEPS = [
  { icon: ClipboardList, title: 'Envíe su requerimiento', text: 'Marca, número de parte, cantidad y fecha requerida. Para equipos especiales, incluya la ficha técnica.' },
  { icon: SearchCheck, title: 'Validamos el suministro', text: 'Revisamos disponibilidad, compatibilidad y requisitos NOM, NMX, IEC, UL/ANSI o CFE de cada equipo.' },
  { icon: FileText, title: 'Cotización formal', text: 'Precio, plazo de entrega, flete y condiciones por escrito, sin sorpresas.' },
  { icon: Truck, title: 'Entrega en todo México', text: 'Enviamos desde Mérida a cualquier punto del país, conforme a cotización.' },
]

const VALUES = [
  { icon: Factory, title: 'Enfoque industrial', text: 'Atendemos plantas, integradores y áreas de mantenimiento.' },
  { icon: Headset, title: 'Atención directa', text: 'Habla con quien cotiza, sin conmutadores ni intermediarios.' },
  { icon: ShieldCheck, title: 'Selección cuidadosa', text: 'Le ayudamos a revisar las opciones de suministro antes de ordenar.' },
]

export default function Process() {
  return (
    <section id="proceso" className="py-20 sm:py-28">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <p className="font-display text-base font-semibold text-brand-600">Cómo cotizar</p>
          <h2 className="mt-2 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05]">
            De su lista de materiales a su almacén, en cuatro pasos
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Nos interesa formar parte de su red de proveedores industriales.
          </p>
          <ul className="mt-10 space-y-6">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-brand-300">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold text-ink-900">{title}</p>
                  <p className="text-slate-600">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <ol className="relative grid gap-4 sm:grid-cols-2">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 transition hover:border-brand-300 hover:shadow-md"
            >
              <span className="pointer-events-none absolute -right-2 -top-6 font-display text-[120px] font-bold leading-none text-slate-100" aria-hidden>
                {i + 1}
              </span>
              <span className="relative inline-flex size-12 items-center justify-center rounded-xl bg-brand-600 text-white">
                <Icon className="size-6" aria-hidden />
              </span>
              <h3 className="relative mt-6 text-xl font-semibold">{title}</h3>
              <p className="relative mt-2 leading-relaxed text-slate-600">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
