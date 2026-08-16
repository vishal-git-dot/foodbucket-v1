import { AnimatePresence, motion } from 'framer-motion'
import { X, MapPin, Pencil, Trash2, ImageOff } from 'lucide-react'
import CategoryChip from './CategoryChip'
import StatusStamp from './StatusStamp'
import StatusSwitcher from './StatusSwitcher'
import Avatar from '../common/Avatar'
import { CATEGORIES } from '../../utils/constants'
import { formatRelativeDate, toDate } from '../../utils/formatDate'

export default function FoodDetailModal({ food, canEdit, onClose, onStatusChange, onEdit, onDeleteRequest }) {
  const categoryMeta = food ? CATEGORIES[food.category] : null
  const CategoryIcon = categoryMeta?.icon || ImageOff
  const added = food ? toDate(food.createdAt) : null

  return (
    <AnimatePresence>
      {food && (
        <motion.div
          className="fixed inset-0 z-[105] flex items-end justify-center bg-ink/50 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-card bg-cream shadow-card sm:rounded-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-sunset-gradient-soft">
              {food.imageUrl ? (
                <motion.img
                  layoutId={`food-image-${food.id}`}
                  src={food.imageUrl}
                  alt={food.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <motion.div layoutId={`food-image-${food.id}`} className="flex h-full w-full items-center justify-center">
                  <CategoryIcon size={56} strokeWidth={1.5} className="text-tomato-dark/40" />
                </motion.div>
              )}

              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink/60 text-white backdrop-blur transition hover:bg-ink/80 active:scale-90"
              >
                <X size={18} strokeWidth={2.5} />
              </button>

              <div className="absolute left-3 top-3 flex items-center gap-2">
                <CategoryChip category={food.category} size="md" />
              </div>
              <div className="absolute bottom-3 right-3">
                <StatusStamp status={food.status} size="md" />
              </div>
            </div>

            <div className="space-y-4 p-5">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-ink">{food.name}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-ink-soft">
                  <MapPin size={16} className="shrink-0 text-tomato" />
                  {food.location}
                </p>
              </div>

              {food.notes && (
                <p className="rounded-chip bg-white/70 p-3 text-sm leading-relaxed text-ink-soft">{food.notes}</p>
              )}

              <div className="flex items-center justify-between rounded-chip bg-white/70 p-3">
                <div className="flex items-center gap-2">
                  <Avatar name={food.addedByName} photoURL={food.addedByPhoto} size={30} />
                  <div className="leading-tight">
                    <p className="text-sm font-bold text-ink">{food.addedByName}</p>
                    <p className="font-mono text-[10px] uppercase tracking-wide text-ink-soft">
                      Added {added ? formatRelativeDate(added) : ''}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-widest text-ink-soft">
                  Status
                </p>
                <StatusSwitcher status={food.status} onChange={(s) => onStatusChange(food.id, s)} size="md" />
              </div>

              {canEdit && (
                <div className="flex gap-3 pt-1">
                  <button
                    onClick={() => onEdit(food)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-ink/10 py-3 text-sm font-bold text-ink transition hover:bg-ink/5 active:scale-95"
                  >
                    <Pencil size={16} /> Edit
                  </button>
                  <button
                    onClick={() => onDeleteRequest(food)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-raspberry-light py-3 text-sm font-bold text-raspberry-dark transition hover:bg-raspberry hover:text-white active:scale-95"
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
