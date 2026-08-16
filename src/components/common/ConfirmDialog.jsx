import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle } from 'lucide-react'

export default function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  danger = true,
  onConfirm,
  onCancel
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[110] flex items-end justify-center bg-ink/40 backdrop-blur-sm sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCancel}
        >
          <motion.div
            role="alertdialog"
            aria-modal="true"
            className="w-full max-w-sm rounded-t-card bg-cream p-6 shadow-card sm:rounded-card"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 340, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`mb-3 flex h-11 w-11 items-center justify-center rounded-full ${
                danger ? 'bg-raspberry-light text-raspberry-dark' : 'bg-mango-light text-mango-dark'
              }`}
            >
              <AlertTriangle size={20} strokeWidth={2.5} />
            </div>
            <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
            {description && <p className="mt-1 text-sm text-ink-soft">{description}</p>}
            <div className="mt-5 flex gap-3">
              <button
                onClick={onCancel}
                className="flex-1 rounded-full border-2 border-ink/10 py-2.5 text-sm font-bold text-ink-soft transition hover:bg-ink/5 active:scale-95"
              >
                {cancelLabel}
              </button>
              <button
                onClick={onConfirm}
                className={`flex-1 rounded-full py-2.5 text-sm font-bold text-white shadow-pop transition active:scale-95 ${
                  danger ? 'bg-raspberry hover:bg-raspberry-dark' : 'bg-tomato hover:bg-tomato-dark'
                }`}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
