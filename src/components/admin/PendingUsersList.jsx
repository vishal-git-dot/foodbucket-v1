import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, UserRoundCheck } from 'lucide-react'
import { subscribePendingUsers, approveUser, rejectUser } from '../../firebase/users'
import { useToast } from '../common/ToastContext'
import Avatar from '../common/Avatar'
import EmptyState from '../common/EmptyState'
import Spinner from '../common/Spinner'
import { formatRelativeDate } from '../../utils/formatDate'

export default function PendingUsersList() {
  const [pending, setPending] = useState(null)
  const { showToast } = useToast()

  useEffect(() => subscribePendingUsers(setPending), [])

  async function handleApprove(u) {
    try {
      await approveUser(u.id)
      showToast(`${u.name.split(' ')[0]} is in! 🎉`, 'success')
    } catch {
      showToast('Could not approve — please try again', 'error')
    }
  }

  async function handleReject(u) {
    try {
      await rejectUser(u.id)
      showToast(`${u.name.split(' ')[0]} was declined`, 'info')
    } catch {
      showToast('Could not decline — please try again', 'error')
    }
  }

  if (pending === null) return <Spinner label="Checking for requests…" />

  if (pending.length === 0) {
    return (
      <EmptyState
        icon={UserRoundCheck}
        title="All caught up"
        description="No one is waiting on approval right now."
      />
    )
  }

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {pending.map((u) => (
          <motion.div
            key={u.id}
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex items-center gap-3 rounded-card bg-white p-3.5 shadow-stamp"
          >
            <Avatar name={u.name} photoURL={u.photoURL} size={40} />
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-sm font-bold text-ink">{u.name}</p>
              <p className="truncate text-xs text-ink-soft">{u.email}</p>
              <p className="font-mono text-[10px] uppercase tracking-wide text-mango-dark">
                Requested {formatRelativeDate(u.createdAt)}
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                onClick={() => handleReject(u)}
                aria-label="Decline"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-raspberry-light text-raspberry-dark transition hover:bg-raspberry hover:text-white active:scale-90"
              >
                <X size={16} strokeWidth={2.6} />
              </button>
              <button
                onClick={() => handleApprove(u)}
                aria-label="Approve"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-basil text-white shadow-stamp transition hover:bg-basil-dark active:scale-90"
              >
                <Check size={16} strokeWidth={2.6} />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
