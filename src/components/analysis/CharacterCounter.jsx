import { cn } from '../../lib/cn'

export default function CharacterCounter({ length, max }) {
  const nearLimit = length >= max * 0.85

  return (
    <span
      aria-live="polite"
      className={cn(
        'font-mono text-xs tabular-nums transition-colors',
        nearLimit ? 'text-tape' : 'text-cream/45',
      )}
    >
      {length}
      <span className="text-cream/30"> / {max}</span>
    </span>
  )
}
