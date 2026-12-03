import { Gauge, Loader2 } from 'lucide-react'
import { ANALYSIS_STATUS } from '../../hooks/useSentimentAnalysis'
import { cn } from '../../lib/cn'
import Card from '../ui/Card'
import Alert from '../ui/Alert'
import EmptyState from './EmptyState'
import EmotionBadge from './EmotionBadge'
import ProbabilityBars from './ProbabilityBars'

const STATUS_META = {
  [ANALYSIS_STATUS.IDLE]: { label: 'En espera', tone: 'border-olive/50 text-cream/45' },
  [ANALYSIS_STATUS.ANALYZING]: { label: 'Procesando', tone: 'border-tape/50 text-tape' },
  [ANALYSIS_STATUS.ERROR]: { label: 'Error', tone: 'border-anger/50 text-anger' },
  [ANALYSIS_STATUS.SUCCESS]: { label: 'Completado', tone: 'border-joy/50 text-joy' },
}

function StatusPill({ status }) {
  const meta = STATUS_META[status] ?? STATUS_META[ANALYSIS_STATUS.IDLE]
  return (
    <span
      className={cn(
        'rounded-full border px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em]',
        meta.tone,
      )}
    >
      {meta.label}
    </span>
  )
}

function ResultBody({ status, result, error }) {
  if (status === ANALYSIS_STATUS.ANALYZING) {
    return (
      <div role="status" aria-live="polite" className="flex flex-col items-center gap-3 py-8 text-center">
        <Loader2 className="size-9 animate-spin text-tape" aria-hidden="true" />
        <p className="font-trench text-sm tracking-[0.12em] text-cream/85">Procesando tu frase</p>
        <p className="max-w-[16rem] text-xs leading-relaxed text-cream/45">
          La red neuronal está calculando la emoción predominante.
        </p>
      </div>
    )
  }

  if (status === ANALYSIS_STATUS.ERROR) {
    return (
      <div className="py-2 animate-fade-in">
        <Alert tone="error">
          {error ?? 'No se pudo procesar el análisis. Inténtalo de nuevo.'}
        </Alert>
      </div>
    )
  }

  if (status === ANALYSIS_STATUS.SUCCESS && result) {
    return <EmotionBadge emotionId={result.emotion} confidence={result.confidence} />
  }

  return (
    <EmptyState
      title="Escribe una frase para descubrir su emoción"
      description="Aquí verás la emoción predicha, su nivel de confianza y el desglose de probabilidades."
    />
  )
}

export default function ResultPanel({ status = ANALYSIS_STATUS.IDLE, result = null, error = null }) {
  const hasData = status === ANALYSIS_STATUS.SUCCESS && Boolean(result)

  return (
    <Card id="resultado" aria-labelledby="resultado-title" className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3 border-b border-olive/30 px-5 py-4">
        <h2
          id="resultado-title"
          className="flex items-center gap-2 font-trench text-sm tracking-[0.14em] text-cream/85"
        >
          <Gauge className="size-4 text-tape" aria-hidden="true" />
          Resultado
        </h2>
        <StatusPill status={status} />
      </div>

      <div className="flex flex-1 flex-col gap-5 p-5">
        <div className="flex-1">
          <ResultBody status={status} result={result} error={error} />
        </div>

        <div className="border-t border-olive/25 pt-4">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/40">
            Desglose de probabilidades
          </p>
          <ProbabilityBars
            probabilities={result?.probabilities ?? {}}
            highlight={hasData ? result.emotion : null}
            isEmpty={!hasData}
          />
        </div>
      </div>
    </Card>
  )
}
