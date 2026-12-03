import { EMOTION_LIST } from '../../config/emotions'
import { cn } from '../../lib/cn'

function clampPercentage(value) {
  if (!Number.isFinite(value)) return 0
  return Math.min(100, Math.max(0, value))
}

export default function ProbabilityBars({ probabilities = {}, highlight = null, isEmpty = false }) {
  return (
    <div className="space-y-3.5">
      {EMOTION_LIST.map((emotion) => {
        const value = clampPercentage(probabilities?.[emotion.id] ?? 0)
        const isHighlighted = highlight === emotion.id

        return (
          <div key={emotion.id} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 text-cream/70">
                <span aria-hidden="true">{emotion.emoji}</span>
                <span className={cn(isHighlighted && emotion.textClass)}>{emotion.label}</span>
              </span>
              <span
                className={cn(
                  'font-mono tabular-nums',
                  isEmpty ? 'text-cream/30' : isHighlighted ? emotion.textClass : 'text-cream/50',
                )}
              >
                {Math.round(value)}%
              </span>
            </div>

            <div
              role="progressbar"
              aria-label={`Probabilidad de ${emotion.label}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(value)}
              className="h-2 overflow-hidden rounded-full bg-ink/70 ring-1 ring-inset ring-olive/30"
            >
              <div
                className={cn('h-full rounded-full transition-[width] duration-700 ease-out', emotion.barClass)}
                style={{ width: `${value}%`, opacity: isEmpty ? 0.35 : 1 }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
