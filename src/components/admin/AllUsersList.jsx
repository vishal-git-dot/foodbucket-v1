import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, ShieldOff, Trash2, RotateCcw, Users } from 'lucide-react'
import { subscribeAllUsers, setUserRole, removeUser, ROLES } from '../../firebase/users'
import { useAuth } from '../../contexts/AuthContext'
import { useToast } from '../common/ToastContext'
import Avatar from '../common/Avatar'
import EmptyState from '../common/EmptyState'
import Spinner from '../common/Spinner'
import ConfirmDialog from '../common/ConfirmDialog'
import { cn } from '../../utils/cn'

const ROLE_LABEL = {
  [ROLES.ADMIN]: { label: 'Admin', className: 'bg-basil-light text-basil-dark' },
  [ROLES.USER]: { label: 'Member', className: 'bg-tomato-light text-tomato-dark' },
  [ROLES.PENDING]: { label: 'Pending', className: 'bg-mango-light text-mango-dark' },
  [ROLES.REJECTED]: { label: 'Declined', className: 'bg-raspberry-light text-raspberry-dark' }
}

export default function AllUsersList() {
  const [users, setUsers] = useState(null)
  const [removing, setRemoving] = useState(null)
  const { user: currentUser } = useAuth()
  const { showToast } = useToast()

  useEffect(() => subscribeAllUsers(setUsers), [])

  async function toggleAdmin(u) {
    try {
      await setUserRole(u.id, u.role === ROLES.ADMIN ? ROLES.USER : ROLES.ADMIN)
      showToast(u.role === ROLES.ADMIN ? `${firstName(u)} is now a member` : `${firstName(u)} is now an admin`, 'success')
    } catch {
      showToast('Could not update role', 'error')
    }
  }

  async function restore(u) {
    try {
      await setUserRole(u.id, ROLES.USER)
      showToast(`${firstName(u)} was restored as a member`, 'success')
    } catch {
      showToast('Could not restore', 'error')
    }
  }

  async function confirmRemove() {
    if (!removing) return
    try {
      await removeUser(removing.id)
      showToast(`${firstName(removing)} was removed`, 'info')
    } catch {
      showToast('Could not remove', 'error')
    } finally {
      setRemoving(null)
    }
  }

  if (users === null) return <Spinner label="Loading members…" />
  if (users.length === 0) {
    return <EmptyState icon={Users} title="No members yet" description="Approved friends will show up here." />
  }

  return (
    <div className="space-y-3">
      {users.map((u) => {
        const isSelf = u.id === currentUser?.uid
        const roleMeta = ROLE_LABEL[u.role] || ROLE_LABEL[ROLES.PENDING]
        return (
          <motion.div
            key={u.id}
            layout
            className="flex flex-wrap items-center gap-3 rounded-card bg-white p-3.5 shadow-stamp"
          >
            <Avatar name={u.name} photoURL={u.photoURL} size={40} />
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 truncate font-display text-sm font-bold text-ink">
                {u.name} {isSelf && <span className="text-xs font-normal text-ink-soft">(you)</span>}
              </p>
              <p className="truncate text-xs text-ink-soft">{u.email}</p>
            </div>
            <span className={cn('rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wide', roleMeta.className)}>
              {roleMeta.label}
            </span>

            {(u.role === ROLES.USER || u.role === ROLES.ADMIN) && !isSelf && (
              <button
                onClick={() => toggleAdmin(u)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-ink/5 text-ink-soft transition hover:bg-ink/10 active:scale-90"
                aria-label={u.role === ROLES.ADMIN ? 'Remove admin' : 'Make admin'}
                title={u.role === ROLES.ADMIN ? 'Remove admin' : 'Make admin'}
              >
                {u.role === ROLES.ADMIN ? <ShieldOff size={15} /> : <ShieldCheck size={15} />}
              </button>
            )}

            {u.role === ROLES.REJECTED && (
              <button
                onClick={() => restore(u)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-basil-light text-basil-dark transition hover:bg-basil hover:text-white active:scale-90"
                aria-label="Restore"
                title="Restore access"
              >
                <RotateCcw size={15} />
              </button>
            )}

            {!isSelf && (
              <button
                onClick={() => setRemoving(u)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-raspberry-light text-raspberry-dark transition hover:bg-raspberry hover:text-white active:scale-90"
                aria-label="Remove"
                title="Remove member"
              >
                <Trash2 size={15} />
              </button>
            )}
          </motion.div>
        )
      })}

      <ConfirmDialog
        open={!!removing}
        title={`Remove ${removing ? firstName(removing) : ''}?`}
        description="They'll need to sign in and be re-approved to get back in."
        confirmLabel="Remove"
        onConfirm={confirmRemove}
        onCancel={() => setRemoving(null)}
      />
    </div>
  )
}

function firstName(u) {
  return u.name?.split(' ')[0] || 'This person'
}
