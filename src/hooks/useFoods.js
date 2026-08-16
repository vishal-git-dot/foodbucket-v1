import { useEffect, useMemo, useState } from 'react'
import { subscribeFoods } from '../firebase/foods'

/**
 * One realtime listener for the whole bucket list (see firebase/foods.js
 * for why this beats manual server-side pagination for a 5-friend group).
 * Search/filter/stats are all derived client-side from this single array.
 */
export function useFoods() {
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const unsub = subscribeFoods(
      (data) => {
        setFoods(data)
        setLoading(false)
        setError(null)
      },
      (err) => {
        console.error('[FoodBucket] Foods listener error:', err)
        setError(err)
        setLoading(false)
      }
    )
    return unsub
  }, [])

  const stats = useMemo(() => {
    let eaten = 0
    let toEat = 0
    let favorite = 0
    for (const food of foods) {
      if (food.status === 'eaten') eaten += 1
      else if (food.status === 'favorite') favorite += 1
      else toEat += 1
    }
    return { total: foods.length, eaten, toEat, favorite }
  }, [foods])

  return { foods, loading, error, stats }
}
