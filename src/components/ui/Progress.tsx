import { cn } from '@/lib/utils/cn'

export function ProgressBar({
  percent,
  color = 'var(--color-primary)',
  className,
}: {
  percent: number
  color?: string
  className?: string
}) {
  return (
    <div className={cn('h-2 w-full rounded-full bg-(--color-surface-muted) overflow-hidden', className)}>
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${Math.min(100, Math.max(0, percent))}%`, backgroundColor: color }}
      />
    </div>
  )
}

export function Chip({
  active,
  onClick,
  children,
  className,
}: {
  active?: boolean
  onClick?: () => void
  children: React.ReactNode
  className?: string
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors',
        active
          ? 'bg-(--color-primary) text-white'
          : 'bg-(--color-surface-muted) text-(--color-ink-muted) hover:text-(--color-ink)',
        className
      )}
    >
      {children}
    </button>
  )
}

export function StatPill({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div className="card px-3 py-2.5 flex flex-col gap-0.5 min-w-0">
      <span className="text-[11px] font-medium text-(--color-ink-muted) truncate">{label}</span>
      <span className="text-sm font-bold truncate" style={{ color: color ?? 'var(--color-ink)' }}>
        {value}
      </span>
    </div>
  )
}
