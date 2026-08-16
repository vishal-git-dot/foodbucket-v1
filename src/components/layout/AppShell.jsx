import { motion } from 'framer-motion'
import { UtensilsCrossed } from 'lucide-react'
import TopBar from './TopBar'
import BottomNav from './BottomNav'
import { usePullToRefresh } from '../../hooks/usePullToRefresh'

export default function AppShell({ children, onRefresh }) {
  const { containerRef, pullDistance, isRefreshing, handlers, threshold } =
    usePullToRefresh(onRefresh)

  const ready = pullDistance >= threshold
  const showIndicator = !!onRefresh

  return (
    <div className="flex h-dvh flex-col bg-cream">
      <TopBar />

      <main
        ref={containerRef}
        {...(showIndicator ? handlers : {})}
        className="relative flex-1 overflow-y-auto overscroll-y-contain px-4 pb-28 pt-4 sm:px-6 sm:pb-10"
      >
        {showIndicator && (
          <div
            className="pointer-events-none absolute inset-x-0 top-0 flex justify-center overflow-hidden"
            style={{ height: pullDistance, transition: isRefreshing ? 'none' : 'height 0.2s ease-out' }}
          >
            <motion.div
              animate={{
                rotate: isRefreshing ? 360 : ready ? 180 : 0,
                scale: Math.min(0.6 + pullDistance / threshold, 1.1)
              }}
              transition={
                isRefreshing
                  ? { repeat: Infinity, duration: 0.8, ease: 'linear' }
                  : { type: 'spring', stiffness: 300, damping: 20 }
              }
              className={`flex h-9 w-9 items-center justify-center rounded-full shadow-stamp ${
                ready || isRefreshing ? 'bg-sunset-gradient text-white' : 'bg-white text-tomato'
              }`}
            >
              <UtensilsCrossed size={18} strokeWidth={2.4} />
            </motion.div>
          </div>
        )}

        <div>{children}</div>
      </main>

      <BottomNav />
    </div>
  )
}
