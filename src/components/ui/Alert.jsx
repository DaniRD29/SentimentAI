import { CircleAlert, Info, TriangleAlert } from 'lucide-react'
import { cn } from '../../lib/cn'

const TONES = {
  error: {
    icon: CircleAlert,
    wrapper: 'border-anger/50 bg-anger/10 text-anger',
  },
  warning: {
    icon: TriangleAlert,
    wrapper: 'border-tape/40 bg-tape/10 text-tape',
  },
  info: {
    icon: Info,
    wrapper: 'border-sadness/40 bg-sadness/10 text-sadness',
  },
}

export default function Alert({ tone = 'error', children, className, ...props }) {
  const { icon: Icon, wrapper } = TONES[tone] ?? TONES.error

  return (
    <div
      role="alert"
      className={cn(
        'flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm leading-relaxed animate-fade-in',
        wrapper,
        className,
      )}
      {...props}
    >
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </div>
  )
}
