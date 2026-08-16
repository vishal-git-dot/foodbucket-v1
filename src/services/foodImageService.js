const PIXABAY_KEY = import.meta.env.VITE_PIXABAY_API_KEY

/**
 * TheMealDB — free, no API key, great photos but only covers meals in its
 * own database (mostly recognizable dish names like "Tacos" or "Tiramisu").
 * https://www.themealdb.com/api.php
 */
async function searchMealDb(name) {
  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(name)}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`TheMealDB responded ${res.status}`)
  const data = await res.json()
  if (!data?.meals) return []

  return data.meals.slice(0, 3).map((meal) => ({
    url: meal.strMealThumb,
    source: 'themealdb',
    label: meal.strMeal,
    meta: { category: meal.strCategory, area: meal.strArea }
  }))
}

/**
 * Pixabay — free-tier fallback for dishes/drinks TheMealDB doesn't know
 * about (regional street food, a specific restaurant's signature dish, a
 * drink, etc). https://pixabay.com/api/docs/
 */
async function searchPixabay(name) {
  if (!PIXABAY_KEY || PIXABAY_KEY === 'YOUR_PIXABAY_API_KEY') return []

  const url =
    `https://pixabay.com/api/?key=${encodeURIComponent(PIXABAY_KEY)}` +
    `&q=${encodeURIComponent(`${name} food`)}` +
    `&image_type=photo&category=food&safesearch=true&per_page=6`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Pixabay responded ${res.status}`)
  const data = await res.json()
  if (!data?.hits?.length) return []

  return data.hits.slice(0, 3).map((hit) => ({
    url: hit.webformatURL,
    source: 'pixabay',
    label: hit.tags,
    meta: { user: hit.user }
  }))
}

/**
 * Returns up to a handful of image candidates for a food name: TheMealDB
 * results first, and only calls Pixabay when TheMealDB has nothing. The
 * caller (AddFoodForm) shows the first candidate and lets the user cycle
 * through the rest with a "try another photo" button.
 */
export async function fetchFoodImageCandidates(name) {
  const trimmed = name.trim()
  if (!trimmed) return []

  let candidates = []
  try {
    candidates = await searchMealDb(trimmed)
  } catch (err) {
    console.warn('[FoodBucket] TheMealDB lookup failed:', err.message)
  }

  if (candidates.length === 0) {
    try {
      candidates = await searchPixabay(trimmed)
    } catch (err) {
      console.warn('[FoodBucket] Pixabay lookup failed:', err.message)
    }
  }

  return candidates
}
