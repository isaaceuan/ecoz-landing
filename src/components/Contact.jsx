import { useRef, useState } from 'react'
import Icon from './Icon'
import { CATEGORIES } from '../data/catalog'
import { CONTACT, waLink } from '../lib/contact'

const field =
  'h-12 w-full rounded-lg border border-white/10 bg-white/5 px-4 text-base text-white outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:bg-white/[0.07] focus:ring-4 focus:ring-brand-500/20'

const emptyForm = { nombre: '', empresa: '', email: '', telefono: '', categoria: '', mensaje: '' }

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [whatsapp, setWhatsapp] = useState(false)
  const [status, setStatus] = useState('idle')
  const sending = useRef(false)
  const busy = status === 'sending'
  const sent = status === 'sent'
  const [error, setError] = useState('')
  const set = (k) => (e) => {
    setError('')
    setStatus('idle')
    setForm({ ...form, [k]: e.target.value })
  }

  const buildMessage = () =>
    [
      `Hola ECOZ, soy ${form.nombre.trim()}${form.empresa.trim() ? ` de ${form.empresa.trim()}` : ''}.`,
      form.email && `Correo: ${form.email.trim()}`,
      form.telefono.trim() && `Teléfono: ${form.telefono.trim()}`,
      form.categoria && `Categoría: ${form.categoria}.`,
      `Requerimiento: ${form.mensaje.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')

  const onSubmit = async (e) => {
    e.preventDefault()
    if (sending.current || sent) return
    if (!form.nombre.trim() || !form.mensaje.trim()) {
      setError('Escriba su nombre y el detalle de su requerimiento.')
      return
    }
    setError('')
    if (whatsapp) {
      window.open(waLink(buildMessage()), '_blank', 'noopener,noreferrer')
      return
    }

    sending.current = true
    setStatus('sending')
    try {
      const response = await fetch('/api/contacto', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, website: e.currentTarget.elements.website.value }),
        signal: AbortSignal.timeout(20000),
      })
      if (response.status === 403 || response.status === 503) {
        setStatus('idle')
        setError('No pudimos verificar el envío. Sus datos siguen aquí. Intente de nuevo o cambie a WhatsApp.')
        return
      }
      if (response.status === 429 || response.status === 409) {
        setStatus('idle')
        setError(response.status === 429 ? 'Espere un minuto antes de volver a intentar.' : 'Ya hubo un intento con estos datos. Espere un minuto antes de repetirlo.')
        return
      }
      if (!response.ok || !(await response.json()).ok) throw new Error('Form submission failed')
      setStatus('sent')
      setForm(emptyForm)
    } catch {
      setStatus('idle')
      setError('No pudimos confirmar el envío. Puede volver a intentarlo o cambiar a WhatsApp.')
    } finally {
      sending.current = false
    }
  }

  return (
    <section id="contacto" className="section-top relative isolate overflow-hidden bg-ink-900 pb-20 text-white sm:pb-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <p className="font-display text-base font-semibold text-brand-300">Contacto</p>
          <h2 className="mt-2 text-section font-bold leading-[1.05] text-white">
            Conversemos sobre sus necesidades
          </h2>
          <p className="mt-4 max-w-md text-lg text-slate-300">
            Comparta marca, número de parte, cantidad y fecha requerida. Le ayudamos a revisar las opciones de suministro.
          </p>

          <ul className="mt-10 space-y-3 font-sans text-[17px]">
            {CONTACT.phones.map((ph) => (
              <li key={ph.tel} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 pr-3">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300">
                  <Icon name="phone-alt" className="text-xl" />
                </span>
                <a href={`tel:${ph.tel}`} className="flex-1 font-semibold tabular-nums hover:text-brand-200">
                  {ph.label}
                </a>
                <a
                  href={waLink('Hola ECOZ, me gustaría solicitar una cotización.', ph.wa)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${ph.label}`}
                  className="inline-flex size-11 items-center justify-center rounded-lg bg-[#25D366] text-white transition hover:brightness-110"
                >
                  <Icon name="whatsapp" className="text-xl" />
                </a>
              </li>
            ))}
            <li className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300">
                <Icon name="envelope" className="text-xl" />
              </span>
              <a href={`mailto:${CONTACT.email}`} className="break-all font-semibold hover:text-brand-200">
                {CONTACT.email}
              </a>
            </li>
            <li className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300">
                <Icon name="map-marker-alt" className="text-xl" />
              </span>
              <span>{CONTACT.city} · Envíos a todo México</span>
            </li>
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          className="min-w-0 rounded-3xl border border-white/10 bg-ink-950/60 p-4 shadow-2xl shadow-black/30 backdrop-blur sm:p-9"
        >
          <h3 className="text-xl font-semibold text-white">Solicitar cotización</h3>
          <p className="mt-1 text-sm text-slate-300" aria-live="polite">
            {whatsapp ? 'Revise el mensaje en WhatsApp y pulse Enviar.' :
              'Recibiremos su solicitud por correo y responderemos a la dirección indicada.'}
          </p>

          <input name="website" type="text" hidden tabIndex={-1} autoComplete="off" />
          <fieldset disabled={busy} className="mt-7 grid min-w-0 gap-4 sm:grid-cols-2">
            <Field label="Nombre" id="nombre">
              <input id="nombre" maxLength={100} autoComplete="name" value={form.nombre} onChange={set('nombre')} className={field} placeholder="Su nombre" required />
            </Field>
            <Field label="Empresa" id="empresa" optional>
              <input id="empresa" maxLength={150} autoComplete="organization" value={form.empresa} onChange={set('empresa')} className={field} placeholder="Nombre de la empresa" />
            </Field>
            <Field label="Correo electrónico" id="email" optional={whatsapp}>
              <input id="email" maxLength={254} type="email" autoComplete="email" value={form.email} onChange={set('email')} className={field} placeholder="nombre@empresa.com" required={!whatsapp} />
            </Field>
            <Field label="Teléfono" id="telefono" optional>
              <input id="telefono" maxLength={32} type="tel" autoComplete="tel" value={form.telefono} onChange={set('telefono')} className={field} placeholder="999 123 4567" />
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
                id="mensaje" maxLength={4000}
                rows={4}
                value={form.mensaje}
                onChange={set('mensaje')}
                className={`${field} h-auto resize-y py-3`}
                placeholder="Ej. Interruptor Square D PJA36120U44A, 2 piezas, para el 15 de enero"
                required
              />
            </Field>
          </fieldset>

          {error && <p role="alert" className="mt-4 text-sm font-normal text-volt-400">{error}</p>}

          <div className="mt-6 flex gap-2">
            <button
              type="submit"
              disabled={busy || sent}
              className={`inline-flex min-h-13 flex-1 items-center justify-center gap-2 rounded-lg px-2 py-3 text-sm font-semibold text-white transition disabled:cursor-default disabled:opacity-70 sm:text-base ${whatsapp ? 'bg-emerald-700 hover:bg-emerald-800' : 'bg-brand-600 hover:bg-brand-700'}`}
            >
              <Icon name={busy ? 'spinner' : sent ? 'check' : whatsapp ? 'whatsapp' : 'envelope'} className={`text-xl ${busy ? 'motion-safe:animate-spin' : ''}`} />
              {busy ? 'Enviando…' : sent ? 'Solicitud enviada' : whatsapp ? 'Enviar por WhatsApp' : 'Enviar por correo'}
            </button>
            <button
              type="button"
              disabled={busy}
              title={whatsapp ? 'Cambiar a correo' : 'Cambiar a WhatsApp'}
              aria-label={whatsapp ? 'Cambiar a correo' : 'Cambiar a WhatsApp'}
              onClick={() => {
                setWhatsapp(!whatsapp)
                setError('')
                setStatus('idle')
              }}
              className="inline-flex w-16 items-center justify-center gap-1 rounded-lg border border-white/20 bg-white/5 transition hover:bg-white/15 disabled:opacity-50"
            >
              <Icon name="exchange-alt" className="text-xs text-slate-300" />
              <Icon name={whatsapp ? 'envelope' : 'whatsapp'} className={whatsapp ? 'text-lg text-brand-300' : 'text-xl text-[#25D366]'} />
            </button>
          </div>
          <div role="status" className="text-sm text-slate-200">
            {sent && <p className="mt-3">Gracias. Recibimos su solicitud de cotización.</p>}
          </div>
          <p className="mt-3 text-center text-xs text-slate-400">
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
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-sm font-normal text-slate-300">
        {label}
        {optional && <span className="text-xs text-slate-400">Opcional</span>}
      </label>
      {children}
    </div>
  )
}
