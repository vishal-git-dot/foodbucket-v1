import { STATUS_OPTIONS, ACCENT_CLASSES } from '../../utils/constants'
import { cn } from '../../utils/cn'

/** Tri-state status control: tap an icon to set To Eat / Eaten / Favorite. */
export default function StatusSwitcher({ status, onChange, size = 'sm' }) {
  const isSm = size === 'sm'
  const dim = isSm ? 30 : 38
  const iconSize = isSm ? 14 : 17

  return (
    <div className="flex items-center gap-1.5 rounded-full bg-ink/5 p-1">
      {STATUS_OPTIONS.map(({ value, icon: Icon, label, accent }) => {
        const active = status === value
        const accentClasses = ACCENT_CLASSES[accent]
        return (
          <button
            key={value}
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onChange(value)
            }}
            aria-label={`Mark as ${label}`}
            aria-pressed={active}
            title={label}
            className={cn(
              'flex items-center justify-center rounded-full transition-all active:scale-90',
              active ? cn(accentClasses.bg, 'text-white shadow-stamp') : 'text-ink-soft hover:bg-white'
            )}
            style={{ width: dim, height: dim }}
          >
            <Icon size={iconSize} strokeWidth={2.6} />
          </button>
        )
      })}
    </div>
  )
}
