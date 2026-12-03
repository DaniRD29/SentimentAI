import Logo from '../brand/Logo'
import { APP } from '../../config/app'

const NAV_LINKS = [
  { href: '#analisis', label: 'Analizar' },
  { href: '#resultado', label: 'Resultado' },
  { href: '#historial', label: 'Historial' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-olive/30 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="group flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl border border-olive/60 bg-surface text-tape transition-transform duration-300 group-hover:scale-105">
            <span className="text-base">
              <Logo />
            </span>
          </span>
          <span className="flex flex-col">
            <span className="font-trench text-lg leading-none text-tape">{APP.name}</span>
            <span className="mt-1 text-[9px] uppercase tracking-[0.32em] text-cream/45">
              Emotion Recognition
            </span>
          </span>
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-1 sm:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream/60 transition-colors hover:bg-surface-raised/70 hover:text-tape"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
