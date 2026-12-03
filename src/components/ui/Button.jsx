import { cn } from '../../lib/cn'

const VARIANTS = {
  primary:
    'bg-tape text-ink hover:bg-tape/90 shadow-[0_10px_30px_-12px_rgba(252,227,0,0.7)]',
  secondary:
    'border border-olive/70 bg-surface-raised/60 text-cream hover:border-tape/60 hover:text-tape',
  ghost: 'text-cream/70 hover:text-tape hover:bg-surface-raised/60',
}

const SIZES = {
  sm: 'h-9 px-3 text-xs',
  md: 'h-12 px-5 text-sm',
}

export default function Button({
  type = 'button',
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg font-semibold uppercase tracking-[0.12em] transition-all duration-200',
        'disabled:pointer-events-none disabled:opacity-45',
        'active:translate-y-px',
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
