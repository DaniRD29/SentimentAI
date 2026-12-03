import { cn } from '../../lib/cn'

export default function Card({ as: Tag = 'section', className, children, ...props }) {
  return (
    <Tag
      className={cn(
        'relative overflow-hidden rounded-2xl border border-olive/50 bg-surface/85 shadow-[0_24px_70px_-40px_rgba(0,0,0,0.9)] backdrop-blur-sm',
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}
