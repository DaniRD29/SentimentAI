import { History } from 'lucide-react'
import Card from '../ui/Card'
import EmptyState from '../result/EmptyState'
import HistoryItem from './HistoryItem'

export default function HistoryPanel({ history = [] }) {
  return (
    <Card id="historial" aria-labelledby="historial-title">
      <div className="flex items-center justify-between gap-3 border-b border-olive/30 px-5 py-4">
        <h2
          id="historial-title"
          className="flex items-center gap-2 font-trench text-sm tracking-[0.14em] text-cream/85"
        >
          <History className="size-4 text-tape" aria-hidden="true" />
          Análisis recientes
        </h2>
        <span className="rounded-full border border-olive/50 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-cream/45">
          {history.length} {history.length === 1 ? 'registro' : 'registros'}
        </span>
      </div>

      <div className="p-5">
        {history.length === 0 ? (
          <EmptyState
            icon={History}
            title="Aún no hay análisis recientes"
            description="Cada análisis que realices aparecerá aquí con su emoción, nivel de confianza y hora. Se completará al conectar el modelo."
          />
        ) : (
          <ul className="space-y-2">
            {history.map((entry) => (
              <HistoryItem key={entry.id} entry={entry} />
            ))}
          </ul>
        )}
      </div>
    </Card>
  )
}
