import { cn } from '../../lib/cn'

export default function Logo({ className }) {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-flex items-center gap-1', className)}
      style={{ height: '1.5em' }}
    >
      <span className="h-full w-[0.22em] bg-current" />
      <span className="h-full w-[0.22em] bg-current" />
      <span className="mx-[0.1em] h-[0.22em] w-[0.6em] bg-current" />
      <span className="ml-[0.15em] h-[112%] w-[0.22em] rotate-[22deg] bg-current" />
      <span className="ml-[0.15em] h-[112%] w-[0.22em] rotate-[22deg] bg-current" />
    </span>
  )
}
