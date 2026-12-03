import { MessageSquareText } from 'lucide-react'

function shorten(text, max = 46) {
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text
}

export default function ExampleChips({ examples, onSelect, disabled }) {
  return (
    <div className="space-y-2">
      <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/40">
        <MessageSquareText className="size-3.5" aria-hidden="true" />
        Prueba con un ejemplo
      </p>
      <div className="flex flex-wrap gap-2">
        {examples.map((phrase) => (
          <button
            key={phrase}
            type="button"
            onClick={() => onSelect(phrase)}
            disabled={disabled}
            className="max-w-full rounded-full border border-olive/50 bg-surface-raised/50 px-3 py-1.5 text-left text-[11px] text-cream/65 transition-colors hover:border-tape/60 hover:text-tape disabled:pointer-events-none disabled:opacity-40"
            title={phrase}
          >
            {shorten(phrase)}
          </button>
        ))}
      </div>
    </div>
  )
}
