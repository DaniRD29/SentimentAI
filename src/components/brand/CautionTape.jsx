import { cn } from '../../lib/cn'

export default function CautionTape({ className }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'tape-stripes animate-tape pointer-events-none absolute -left-12 -right-12 top-0 h-3',
        className,
      )}
    />
  )
}
