import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import AddFoodForm from './AddFoodForm'

export default function EditFoodModal({ food, onClose }) {
  return (
    <AnimatePresence>
      {food && (
        <motion.div
          className="fixed inset-0 z-[108] flex items-end justify-center bg-ink/50 backdrop-blur-sm sm:items-center sm:p-6"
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
            className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-card bg-cream p-5 shadow-card sm:rounded-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-extrabold text-ink">Edit food</h2>
              <button
                onClick={onClose}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-ink/5 text-ink-soft transition hover:bg-ink/10 active:scale-90"
              >
                <X size={18} />
              </button>
            </div>
            <AddFoodForm initialFood={food} onCancel={onClose} onSuccess={onClose} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
