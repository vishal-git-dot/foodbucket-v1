import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { UtensilsCrossed } from 'lucide-react'
import FoodCard from './FoodCard'
import EmptyState from '../common/EmptyState'
import { useAuth } from '../../contexts/AuthContext'

export default function FoodGrid({
  foods,
  visibleCount,
  onLoadMore,
  hasMore,
  onOpen,
  onStatusChange,
  onEdit,
  onDeleteRequest,
  emptyTitle = 'Nothing here yet',
  emptyDescription = 'Add the first dish to get this list started.'
}) {
  const { user, isAdmin } = useAuth()
  const sentinelRef = useRef(null)

  useEffect(() => {
    if (!hasMore) return
    const el = sentinelRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) onLoadMore()
      },
      { rootMargin: '400px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [hasMore, onLoadMore])

  if (foods.length === 0) {
    return <EmptyState icon={UtensilsCrossed} title={emptyTitle} description={emptyDescription} />
  }

  const visible = foods.slice(0, visibleCount)

  return (
    <div>
      <motion.div layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence initial={false}>
          {visible.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              canEdit={isAdmin || food.addedBy === user?.uid}
              onOpen={onOpen}
              onStatusChange={onStatusChange}
              onEdit={onEdit}
              onDeleteRequest={onDeleteRequest}
            />
          ))}
        </AnimatePresence>
      </motion.div>
      {hasMore && <div ref={sentinelRef} className="h-10" />}
    </div>
  )
}
