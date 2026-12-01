import { cn } from '../../lib/cn'

const FLAGS = ['bg-flag-blue-bright', 'bg-snow', 'bg-flag-red-bright', 'bg-flag-green-bright', 'bg-flag-yellow']

/** Five tiny prayer flags — the site's recurring signature. */
export function PrayerFlagMark({ className, size = 'sm' }: { className?: string; size?: 'sm' | 'md' }) {
  return (
    <span aria-hidden="true" className={cn('inline-flex gap-[3px]', className)}>
      {FLAGS.map((c) => (
        <span key={c} className={cn(c, size === 'sm' ? 'h-3 w-2' : 'h-4 w-2.5', 'rounded-[1px]')} />
      ))}
    </span>
  )
}
