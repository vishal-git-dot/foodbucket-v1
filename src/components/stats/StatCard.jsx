import { ACCENT_CLASSES } from '../../utils/constants'
import { cn } from '../../utils/cn'

export default function StatCard({ label, value, icon: Icon, accent = 'tomato', highlight = false }) {
  const a = ACCENT_CLASSES[accent]
  return (
    <div
      className={cn(
        'flex min-w-[8.5rem] shrink-0 flex-col gap-2 rounded-card p-4',
        highlight ? 'bg-sunset-gradient text-white shadow-pop' : 'bg-white shadow-stamp'
      )}
    >
      <div
        className={cn(
          'flex h-8 w-8 items-center justify-center rounded-full',
          highlight ? 'bg-white/25' : cn(a.bgLight, a.textDark)
        )}
      >
        <Icon size={16} strokeWidth={2.4} />
      </div>
      <div>
        <p className={cn('font-mono text-2xl font-bold', highlight ? 'text-white' : 'text-ink')}>{value}</p>
        <p className={cn('text-xs font-semibold', highlight ? 'text-white/85' : 'text-ink-soft')}>{label}</p>
      </div>
    </div>
  )
}
