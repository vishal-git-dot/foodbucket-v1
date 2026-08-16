import { motion } from 'framer-motion'
import { LogOut, Stamp, XCircle } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import Avatar from '../components/common/Avatar'

export default function PendingApprovalPage() {
  const { profile, user, signOutUser, isRejected } = useAuth()

  return (
    <div className="flex h-dvh flex-col items-center justify-center bg-cream px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex w-full max-w-sm flex-col items-center rounded-card bg-white p-7 shadow-card"
      >
        <Avatar name={profile?.name || user?.displayName} photoURL={profile?.photoURL || user?.photoURL} size={56} />

        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: -8 }}
          transition={{ type: 'spring', stiffness: 260, damping: 12, delay: 0.2 }}
          className={`-mt-4 flex h-11 w-11 items-center justify-center rounded-full border-4 border-white shadow-stamp ${
            isRejected ? 'bg-raspberry' : 'bg-mango'
          }`}
        >
          {isRejected ? (
            <XCircle size={20} className="text-white" strokeWidth={2.5} />
          ) : (
            <Stamp size={20} className="text-white" strokeWidth={2.5} />
          )}
        </motion.div>

        <h1 className="mt-4 font-display text-2xl font-extrabold text-ink">
          {isRejected ? 'Access not approved' : "You're on the list!"}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          {isRejected
            ? 'An admin has closed off access for this account. If that seems wrong, ask a friend who already has access to sort it out.'
            : "Hey " +
              (profile?.name?.split(' ')[0] || 'there') +
              "! Your food passport is waiting on a stamp — an admin in your group needs to approve you before you can see the bucket list. This page will update the moment that happens."}
        </p>

        {!isRejected && (
          <div className="mt-5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-mango-dark">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mango opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mango-dark" />
            </span>
            Waiting for approval
          </div>
        )}

        <button
          onClick={signOutUser}
          className="mt-6 flex items-center gap-2 rounded-full border-2 border-ink/10 px-5 py-2.5 text-sm font-bold text-ink-soft transition hover:bg-ink/5 active:scale-95"
        >
          <LogOut size={15} /> Sign out
        </button>
      </motion.div>
    </div>
  )
}
