import { getEmotion } from '../../config/emotions'
import { cn } from '../../lib/cn'

function formatDate(timestamp) {
  const date = new Date(timestamp)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleString('es-MX', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function HistoryItem({ entry }) {
  const emotion = getEmotion(entry.emotion)
  if (!emotion) return null

  return (
    <li className="flex items-start gap-3 rounded-xl border border-olive/35 bg-surface-raised/40 p-3 transition-colors hover:border-olive/70">
      <span
        aria-hidden="true"
        className={cn(
          'grid size-10 shrink-0 place-items-center rounded-lg border text-xl',
          emotion.borderClass,
          emotion.softBgClass,
        )}
      >
        {emotion.emoji}
      </span>

      <div className="min-w-0 flex-1">
        <p className="line-clamp-2 text-xs leading-relaxed text-cream/75">{entry.phrase}</p>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] uppercase tracking-[0.12em]">
          <span className={cn('font-semibold', emotion.textClass)}>{emotion.label}</span>
          <span className="text-cream/25">•</span>
          <span className="font-mono text-cream/45">{Math.round(entry.confidence)}%</span>
          <span className="text-cream/25">•</span>
          <span className="text-cream/40">{formatDate(entry.timestamp)}</span>
        </div>
      </div>
    </li>
  )
}
