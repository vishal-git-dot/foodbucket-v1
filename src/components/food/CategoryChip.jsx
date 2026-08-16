import { CATEGORIES, ACCENT_CLASSES } from '../../utils/constants'
import { UtensilsCrossed } from 'lucide-react'
import { cn } from '../../utils/cn'

export default function CategoryChip({ category, size = 'sm', className = '' }) {
  const meta = CATEGORIES[category]
  const Icon = meta?.icon || UtensilsCrossed
  const accent = ACCENT_CLASSES[meta?.accent || 'ink']
  const isSm = size === 'sm'

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full font-body font-bold',
        accent.bgLight,
        accent.textDark,
        isSm ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-sm',
        className
      )}
    >
      <Icon size={isSm ? 12 : 15} strokeWidth={2.5} />
      {meta?.label || 'Other'}
    </span>
  )
}
