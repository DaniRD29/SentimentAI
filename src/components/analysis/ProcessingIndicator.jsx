import { Loader2 } from 'lucide-react'
import { cn } from '../../lib/cn'

export default function ProcessingIndicator({ label = 'Analizando sentimiento…', className }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn('flex items-center gap-2 text-xs text-cream/60', className)}
    >
      <Loader2 className="size-4 animate-spin text-tape" aria-hidden="true" />
      <span className="uppercase tracking-[0.16em]">{label}</span>
    </div>
  )
}
