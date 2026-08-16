import { motion } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'

const FLOATERS = [
  { emoji: '🍕', top: '10%', left: '8%', delay: 0 },
  { emoji: '🍜', top: '18%', left: '82%', delay: 0.4 },
  { emoji: '🌮', top: '70%', left: '85%', delay: 0.8 },
  { emoji: '🍩', top: '78%', left: '10%', delay: 1.2 },
  { emoji: '🍣', top: '45%', left: '92%', delay: 0.2 },
  { emoji: '🥑', top: '50%', left: '4%', delay: 0.6 }
]

export default function LoginPage() {
  const { signInWithGoogle, authError } = useAuth()

  return (
    <div className="relative flex h-dvh flex-col items-center justify-center overflow-hidden bg-sunset-gradient px-6 text-center">
      {FLOATERS.map((f, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute select-none text-4xl opacity-25 sm:text-5xl"
          style={{ top: f.top, left: f.left }}
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 3.4, delay: f.delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          {f.emoji}
        </motion.span>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex w-full max-w-sm flex-col items-center"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl shadow-pop">
          🍅
        </span>
        <h1 className="mt-5 font-display text-4xl font-extrabold text-white drop-shadow-sm">
          FoodBucket
        </h1>
        <p className="mt-3 max-w-xs text-balance font-body text-white/90">
          The shared bucket list for every dish you and your friends want to hunt down together.
        </p>

        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={signInWithGoogle}
          className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-white px-5 py-3.5 text-sm font-bold text-ink shadow-pop transition hover:shadow-lg active:scale-95"
        >
          <GoogleIcon />
          Continue with Google
        </motion.button>

        {authError && (
          <p className="mt-4 rounded-chip bg-white/15 px-3 py-2 text-xs font-semibold text-white">
            {authError}
          </p>
        )}

        <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-white/70">
          Private group · invite only · max 5 friends
        </p>
      </motion.div>
    </div>
  )
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48">
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l6-6C34.6 5.1 29.6 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21 21-9.4 21-21c0-1.4-.1-2.7-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="m6.3 14.7 6.6 4.8C14.6 15.9 18.9 13 24 13c3.1 0 5.8 1.1 8 3l6-6C34.6 6.1 29.6 4 24 4 16.1 4 9.3 8.3 6.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.5 0 10.4-1.9 14.2-5.1l-6.6-5.4C29.6 35.4 27 36.3 24 36.3c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.2 39.6 16 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.2-4.1 5.6l6.6 5.4C41.4 35.9 44 30.3 44 24c0-1.4-.1-2.7-.4-3.5z"
      />
    </svg>
  )
}
