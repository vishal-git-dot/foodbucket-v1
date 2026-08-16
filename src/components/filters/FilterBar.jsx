import { LayoutGrid } from 'lucide-react'
import { CATEGORY_OPTIONS, STATUS_OPTIONS, ACCENT_CLASSES } from '../../utils/constants'
import { cn } from '../../utils/cn'

export default function FilterBar({ status, onStatusChange, category, onCategoryChange }) {
  return (
    <div className="space-y-2.5">
      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5">
        <StatusPill
          active={status === 'all'}
          onClick={() => onStatusChange('all')}
          label="All"
          accentClasses={ACCENT_CLASSES.ink}
        />
        {STATUS_OPTIONS.map((opt) => (
          <StatusPill
            key={opt.value}
            active={status === opt.value}
            onClick={() => onStatusChange(opt.value)}
            label={opt.label}
            icon={opt.icon}
            accentClasses={ACCENT_CLASSES[opt.accent]}
          />
        ))}
      </div>

      <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5">
        <CategoryPill
          active={category === 'all'}
          onClick={() => onCategoryChange('all')}
          label="All foods"
          icon={LayoutGrid}
          accentClasses={ACCENT_CLASSES.ink}
        />
        {CATEGORY_OPTIONS.map((opt) => (
          <CategoryPill
            key={opt.value}
            active={category === opt.value}
            onClick={() => onCategoryChange(opt.value)}
            label={opt.label}
            icon={opt.icon}
            accentClasses={ACCENT_CLASSES[opt.accent]}
          />
        ))}
      </div>
    </div>
  )
}

function StatusPill({ active, onClick, label, icon: Icon, accentClasses }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition active:scale-95',
        active ? cn(accentClasses.bg, 'text-white shadow-stamp') : 'bg-white text-ink-soft hover:bg-ink/5'
      )}
    >
      {Icon && <Icon size={13} strokeWidth={2.6} />}
      {label}
    </button>
  )
}

function CategoryPill({ active, onClick, label, icon: Icon, accentClasses }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex shrink-0 items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-bold transition active:scale-95',
        active
          ? cn(accentClasses.border, accentClasses.bgLight, accentClasses.textDark)
          : 'border-transparent bg-white/70 text-ink-soft hover:bg-white'
      )}
    >
      {Icon && <Icon size={13} strokeWidth={2.4} />}
      {label}
    </button>
  )
}
