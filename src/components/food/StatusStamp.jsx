import { motion } from 'framer-motion'
import { STATUSES } from '../../utils/constants'
import { cn } from '../../utils/cn'

const STYLES = {
  to_eat: 'border-2 border-dashed border-tomato text-tomato-dark bg-white/70',
  eaten: 'bg-basil text-white shadow-stamp',
  favorite: 'bg-raspberry text-white shadow-stamp'
}

const ROTATION = {
  to_eat: 0,
  eaten: -6,
  favorite: 5
}

/**
 * The app's signature element: a food-passport-style stamp. "To Eat" reads
 * as an un-stamped, dashed placeholder; marking something Eaten or
 * Favorite slams a solid ink stamp down with a little punchy animation.
 */
export default function StatusStamp({ status, size = 'sm' }) {
  const meta = STATUSES[status] || STATUSES.to_eat
  const Icon = meta.icon
  const isSm = size === 'sm'

  return (
    <motion.span
      key={status}
      initial={{ scale: 1.8, opacity: 0, rotate: ROTATION[status] - 20 }}
      animate={{ scale: 1, opacity: 1, rotate: ROTATION[status] }}
      transition={{ type: 'spring', stiffness: 320, damping: 14 }}
      className={cn(
        'inline-flex select-none items-center gap-1 rounded-chip font-display font-extrabold uppercase tracking-wide',
        isSm ? 'px-2.5 py-1 text-[10px]' : 'px-3.5 py-1.5 text-xs',
        STYLES[status] || STYLES.to_eat
      )}
    >
      <Icon size={isSm ? 12 : 14} strokeWidth={3} />
      {meta.label}
    </motion.span>
  )
}
