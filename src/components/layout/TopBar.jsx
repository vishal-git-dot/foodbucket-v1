import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LogOut, ShieldCheck } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import Avatar from '../common/Avatar'
import DesktopNav from './DesktopNav'

export default function TopBar() {
  const { profile, user, signOutUser, isAdmin } = useAuth()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between border-b border-ink/5 bg-cream/90 px-4 py-3 backdrop-blur-md sm:px-6">
      <div className="flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sunset-gradient text-lg shadow-stamp">
          🍅
        </span>
        <div className="leading-tight">
          <p className="font-display text-lg font-extrabold text-ink">FoodBucket</p>
          <p className="hidden font-mono text-[10px] uppercase tracking-widest text-ink-soft sm:block">
            the friend group edition
          </p>
        </div>
      </div>

      <DesktopNav />

      <div className="relative" ref={ref}>
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 transition hover:bg-ink/5 active:scale-95"
          aria-label="Open profile menu"
        >
          <Avatar name={profile?.name || user?.displayName} photoURL={profile?.photoURL || user?.photoURL} size={34} />
          {isAdmin && (
            <ShieldCheck size={16} className="text-basil" strokeWidth={2.5} aria-label="Admin" />
          )}
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-12 w-60 rounded-card bg-white p-4 shadow-card ring-1 ring-ink/5"
            >
              <div className="flex items-center gap-3">
                <Avatar name={profile?.name || user?.displayName} photoURL={profile?.photoURL || user?.photoURL} size={40} />
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-ink">
                    {profile?.name || user?.displayName}
                  </p>
                  <p className="truncate text-xs text-ink-soft">{profile?.email || user?.email}</p>
                </div>
              </div>
              {isAdmin && (
                <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-basil-light px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wide text-basil-dark">
                  <ShieldCheck size={12} /> Admin
                </span>
              )}
              <button
                onClick={signOutUser}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink/10 py-2 text-sm font-bold text-ink transition hover:bg-ink/5 active:scale-95"
              >
                <LogOut size={16} /> Sign out
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
