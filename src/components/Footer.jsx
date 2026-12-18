import logo from '../assets/logo-ecoz.webp'
import { CATEGORIES } from '../data/catalog'
import { CONTACT } from '../lib/contact'

export default function Footer({ onSelect }) {
  return (
    <footer className="bg-ink-950 text-slate-300">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <img src={logo} alt="ECOZ Industrial" width="150" height="53" className="h-12 w-auto" loading="lazy" />
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed">
            Suministro eléctrico y automatización industrial desde Mérida, Yucatán. Equipos y refacciones para
            la operación de su industria.
          </p>
        </div>
        <nav aria-label="Categorías">
          <p className="font-display text-base font-semibold text-white">Categorías</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm lg:grid-cols-1">
            {CATEGORIES.slice(0, 8).map((c) => (
              <li key={c.id}>
                <a href="#productos" onClick={() => onSelect(c.id)} className="hover:text-white">{c.short}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-display text-base font-semibold text-white">Contacto</p>
          <ul className="mt-4 space-y-2 text-sm">
            {CONTACT.phones.map((p) => (
              <li key={p.tel}><a href={`tel:${p.tel}`} className="tabular-nums hover:text-white">{p.label}</a></li>
            ))}
            <li><a href={`mailto:${CONTACT.email}`} className="hover:text-white">{CONTACT.email}</a></li>
            <li>{CONTACT.city}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x grid items-center gap-2 py-6 text-xs text-slate-400 sm:grid-cols-[1fr_auto_1fr] sm:gap-5">
          <p>© {new Date().getFullYear()} ECOZ Industrial. Todos los derechos reservados.</p>
          <p>
            Desarrollado por{' '}
            <a
              href="https://clirox.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand-300 transition-colors hover:text-white hover:underline"
            >
              Clirox
            </a>
          </p>
          <p className="pr-16 sm:pr-14 sm:text-right min-[90rem]:pr-0">Imágenes de referencia. Las marcas pertenecen a sus titulares.</p>
        </div>
      </div>
    </footer>
  )
}
