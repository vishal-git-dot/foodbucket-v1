import { useCallback, useRef, useState } from 'react'

const THRESHOLD = 72
const MAX_PULL = 120

/**
 * Lightweight pull-to-refresh for a scrollable container. Attach
 * `handlers` to the scroll container and read `pullDistance` /
 * `isRefreshing` to render the food-themed indicator above the list.
 */
export function usePullToRefresh(onRefresh) {
  const [pullDistance, setPullDistance] = useState(0)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const startY = useRef(null)
  const pulling = useRef(false)
  const distanceRef = useRef(0)
  const containerRef = useRef(null)

  const setDistance = (v) => {
    distanceRef.current = v
    setPullDistance(v)
  }

  const handleStart = useCallback(
    (clientY) => {
      if (isRefreshing) return
      const el = containerRef.current
      if (!el || el.scrollTop > 0) return
      startY.current = clientY
      pulling.current = true
    },
    [isRefreshing]
  )

  const handleMove = useCallback((clientY) => {
    if (!pulling.current || startY.current == null) return
    const delta = clientY - startY.current
    const el = containerRef.current
    if (delta <= 0 || (el && el.scrollTop > 0)) {
      pulling.current = delta <= 0 ? pulling.current : false
      setDistance(0)
      return
    }
    setDistance(Math.min(delta * 0.5, MAX_PULL))
  }, [])

  const handleEnd = useCallback(async () => {
    if (!pulling.current) return
    pulling.current = false
    startY.current = null

    if (distanceRef.current >= THRESHOLD) {
      setIsRefreshing(true)
      setDistance(48)
      try {
        await onRefresh?.()
      } finally {
        setIsRefreshing(false)
        setDistance(0)
      }
    } else {
      setDistance(0)
    }
  }, [onRefresh])

  const handlers = {
    onTouchStart: (e) => handleStart(e.touches[0].clientY),
    onTouchMove: (e) => handleMove(e.touches[0].clientY),
    onTouchEnd: handleEnd
  }

  return { containerRef, pullDistance, isRefreshing, handlers, threshold: THRESHOLD }
}
