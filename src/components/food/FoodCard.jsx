import { motion } from 'framer-motion'
import { MapPin, Pencil, Trash2, ImageOff } from 'lucide-react'
import CategoryChip from './CategoryChip'
import StatusStamp from './StatusStamp'
import StatusSwitcher from './StatusSwitcher'
import Avatar from '../common/Avatar'
import IconButton from '../common/IconButton'
import { CATEGORIES } from '../../utils/constants'
import { formatRelativeDate } from '../../utils/formatDate'

export default function FoodCard({ food, canEdit, onOpen, onStatusChange, onEdit, onDeleteRequest }) {
  const categoryMeta = CATEGORIES[food.category]
  const CategoryIcon = categoryMeta?.icon || ImageOff

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      whileTap={{ scale: 0.98 }}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-card bg-white shadow-card ring-1 ring-ink/[0.03] transition-shadow hover:shadow-pop"
      onClick={() => onOpen(food)}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-sunset-gradient-soft">
        {food.imageUrl ? (
          <motion.img
            layoutId={`food-image-${food.id}`}
            src={food.imageUrl}
            alt={food.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <motion.div layoutId={`food-image-${food.id}`} className="flex h-full w-full items-center justify-center">
            <CategoryIcon size={40} strokeWidth={1.6} className="text-tomato-dark/40" />
          </motion.div>
        )}

        <div className="absolute left-2.5 top-2.5">
          <CategoryChip category={food.category} />
        </div>
        <div className="absolute right-2.5 top-2.5">
          <StatusStamp status={food.status} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div>
          <h3 className="line-clamp-1 font-display text-lg font-bold leading-tight text-ink">{food.name}</h3>
          <p className="mt-0.5 flex items-center gap-1 text-sm text-ink-soft">
            <MapPin size={13} className="shrink-0 text-tomato" />
            <span className="line-clamp-1">{food.location}</span>
          </p>
        </div>

        {food.notes && <p className="line-clamp-2 text-sm text-ink-soft/90">{food.notes}</p>}

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <div className="flex min-w-0 items-center gap-1.5">
            <Avatar name={food.addedByName} photoURL={food.addedByPhoto} size={20} />
            <span className="truncate font-mono text-[10px] uppercase tracking-wide text-ink-soft">
              {food.addedByName?.split(' ')[0]} · {formatRelativeDate(food.createdAt)}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-dashed border-ink/10 pt-3">
          <StatusSwitcher status={food.status} onChange={(s) => onStatusChange(food.id, s)} />
          {canEdit && (
            <div className="flex items-center gap-1.5">
              <IconButton
                icon={Pencil}
                label="Edit"
                onClick={(e) => {
                  e.stopPropagation()
                  onEdit(food)
                }}
              />
              <IconButton
                icon={Trash2}
                label="Delete"
                variant="danger"
                onClick={(e) => {
                  e.stopPropagation()
                  onDeleteRequest(food)
                }}
              />
            </div>
          )}
        </div>
      </div>
    </motion.article>
  )
}
