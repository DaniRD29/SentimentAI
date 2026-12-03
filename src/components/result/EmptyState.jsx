import { BrainCircuit } from 'lucide-react'

export default function EmptyState({ icon: Icon = BrainCircuit, title, description }) {
  return (
    <div className="flex flex-col items-center gap-3 py-8 text-center animate-fade-in">
      <span className="grid size-16 place-items-center rounded-full border border-olive/60 bg-surface-raised/60 text-tape">
        <Icon className="size-7" aria-hidden="true" />
      </span>
      <h3 className="font-trench text-sm leading-relaxed tracking-[0.1em] text-cream/85">{title}</h3>
      <p className="max-w-xs text-xs leading-relaxed text-cream/45">{description}</p>
    </div>
  )
}
