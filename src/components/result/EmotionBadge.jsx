import { getEmotion } from '../../config/emotions'
import { cn } from '../../lib/cn'

export default function EmotionBadge({ emotionId, confidence = 0 }) {
  const emotion = getEmotion(emotionId)
  if (!emotion) return null

  return (
    <div
      className={cn(
        'flex items-center gap-4 rounded-xl border p-4 animate-rise',
        emotion.borderClass,
        emotion.softBgClass,
      )}
    >
      <span
        aria-hidden="true"
        className="grid size-14 shrink-0 place-items-center rounded-full border border-olive/60 bg-ink/40 text-3xl"
      >
        {emotion.emoji}
      </span>
      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cream/50">
          Emoción detectada
        </p>
        <p className={cn('font-trench text-2xl leading-tight', emotion.textClass)}>
          {emotion.label}
        </p>
        <p className="text-xs text-cream/55">
          Confianza:{' '}
          <span className={cn('font-mono tabular-nums', emotion.textClass)}>
            {Math.round(confidence)}%
          </span>
        </p>
      </div>
    </div>
  )
}
