import Logo from '../brand/Logo'
import { APP } from '../../config/app'

export default function Footer() {
  return (
    <footer className="border-t border-olive/30">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-8 text-center text-xs text-cream/45 sm:flex-row sm:px-6 sm:text-left">
        <div className="flex items-center gap-2.5">
          <span className="text-tape/80">
            <Logo />
          </span>
          <span>
            {APP.name} · {APP.badge}
          </span>
        </div>
        <p>Análisis impulsado por una red neuronal entrenada con Keras.</p>
      </div>
    </footer>
  )
}
