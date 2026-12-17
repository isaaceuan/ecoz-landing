import { useState } from 'react'
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react'
import { CATEGORIES } from '../data/catalog'
import { CONTACT, waLink } from '../lib/contact'

const field =
  'h-12 w-full rounded-lg border border-white/10 bg-white/5 px-4 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-brand-400 focus:bg-white/[0.07] focus:ring-4 focus:ring-brand-500/20'

export default function Contact() {
  const [form, setForm] = useState({ nombre: '', empresa: '', categoria: '', mensaje: '' })
  const [error, setError] = useState('')
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const buildMessage = () =>
    [
      `Hola ECOZ, soy ${form.nombre.trim()}${form.empresa.trim() ? ` de ${form.empresa.trim()}` : ''}.`,
      form.categoria && `Categoría: ${form.categoria}.`,
      `Requerimiento: ${form.mensaje.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.nombre.trim() || !form.mensaje.trim()) {
      setError('Escriba su nombre y el detalle de su requerimiento.')
      return
    }
    setError('')
    window.open(waLink(buildMessage()), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contacto" className="relative isolate overflow-hidden bg-ink-900 py-20 text-white sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <p className="font-display text-base font-semibold text-brand-300">Contacto</p>
          <h2 className="mt-2 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05] text-white">
            Conversemos sobre sus necesidades
          </h2>
          <p className="mt-4 max-w-md text-lg text-slate-300">
            Comparta marca, número de parte, cantidad y fecha requerida. Le ayudamos a revisar las opciones de suministro.
          </p>

          <ul className="mt-10 space-y-3">
            {CONTACT.phones.map((ph) => (
              <li key={ph.tel} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 pr-3">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300">
                  <Phone className="size-5" aria-hidden />
                </span>
                <a href={`tel:${ph.tel}`} className="flex-1 font-display text-xl font-semibold tabular-nums hover:text-brand-200">
                  {ph.label}
                </a>
                <a
                  href={waLink('Hola ECOZ, me gustaría solicitar una cotización.', ph.wa)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${ph.label}`}
                  className="inline-flex size-11 items-center justify-center rounded-lg bg-[#25D366] text-white transition hover:brightness-110"
                >
                  <MessageCircle className="size-5" aria-hidden />
                </a>
              </li>
            ))}
            <li className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300">
                <Mail className="size-5" aria-hidden />
              </span>
              <a href={`mailto:${CONTACT.email}`} className="break-all text-lg font-medium hover:text-brand-200">
                {CONTACT.email}
              </a>
            </li>
            <li className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300">
                <MapPin className="size-5" aria-hidden />
              </span>
              <span className="text-lg font-medium">{CONTACT.city} · Envíos a todo México</span>
            </li>
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="rounded-3xl border border-white/10 bg-ink-950/60 p-6 shadow-2xl shadow-black/30 backdrop-blur sm:p-9"
        >
          <h3 className="text-2xl font-semibold text-white">Solicitar cotización</h3>
          <p className="mt-1 text-sm text-slate-400">Su mensaje se abrirá en WhatsApp listo para enviar.</p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <Field label="Nombre" id="nombre">
              <input id="nombre" autoComplete="name" value={form.nombre} onChange={set('nombre')} className={field} placeholder="Su nombre" required />
            </Field>
            <Field label="Empresa" id="empresa" optional>
              <input id="empresa" autoComplete="organization" value={form.empresa} onChange={set('empresa')} className={field} placeholder="Nombre de la empresa" />
            </Field>
            <Field label="Categoría" id="categoria" optional className="sm:col-span-2">
              <select id="categoria" value={form.categoria} onChange={set('categoria')} className={`${field} appearance-none`}>
                <option value="" className="bg-ink-900">Seleccione una categoría</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.name} className="bg-ink-900">{c.name}</option>
                ))}
              </select>
            </Field>
            <Field label="Requerimiento" id="mensaje" className="sm:col-span-2">
              <textarea
                id="mensaje"
                rows={4}
                value={form.mensaje}
                onChange={set('mensaje')}
                className={`${field} h-auto resize-y py-3`}
                placeholder="Ej. Interruptor Square D PJA36120U44A, 2 piezas, para el 15 de enero"
                required
              />
            </Field>
          </div>

          {error && <p role="alert" className="mt-4 text-sm font-medium text-volt-400">{error}</p>}

          <button
            type="submit"
            className="mt-6 inline-flex h-13 w-full items-center justify-center gap-2 rounded-lg bg-brand-600 py-3.5 font-semibold text-white transition hover:bg-brand-700"
          >
            <Send className="size-5" aria-hidden />
            Enviar por WhatsApp
          </button>
          <p className="mt-3 text-center text-xs text-slate-500">
            Disponibilidad, fabricación, normas y entrega conforme a cotización.
          </p>
        </form>
      </div>
    </section>
  )
}

function Field({ label, id, optional, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-sm font-medium text-slate-300">
        {label}
        {optional && <span className="text-xs font-normal text-slate-500">Opcional</span>}
      </label>
      {children}
    </div>
  )
}
