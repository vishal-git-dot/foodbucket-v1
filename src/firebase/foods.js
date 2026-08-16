import {
  ref,
  push,
  set,
  update,
  remove,
  get,
  onValue,
  query,
  orderByChild,
  limitToLast,
  serverTimestamp
} from 'firebase/database'
import { db } from './config'
import { LIVE_FEED_CAP } from '../utils/constants'

const foodsRef = ref(db, 'foods')

function buildFoodsQuery() {
  return query(foodsRef, orderByChild('createdAt'), limitToLast(LIVE_FEED_CAP))
}

function snapshotToNewestFirstList(snap) {
  const list = []
  snap.forEach((child) => {
    list.push({ id: child.key, ...child.val() })
  })
  // orderByChild + limitToLast comes back oldest-first; flip it so the UI
  // (and the "most recently added" stats) see newest-first, like before.
  return list.reverse()
}

/**
 * One realtime listener backs the entire app. For a private group of up to
 * 5 friends the whole bucket list comfortably fits in memory, so we sync
 * it once and derive search, filters, stats, and "load more" pagination
 * from that local array — no repeated round trips as people filter or
 * search. The `limitToLast` below is just a generous safety cap.
 */
export function subscribeFoods(onData, onError) {
  const q = buildFoodsQuery()
  return onValue(
    q,
    (snap) => onData(snapshotToNewestFirstList(snap)),
    (err) => onError?.(err)
  )
}

/**
 * The live listener already keeps everyone in sync automatically, but
 * "pull to refresh" is a familiar mobile gesture people expect to work —
 * this does one genuine fetch so it's not just for show.
 */
export async function forceRefreshFoods() {
  await get(buildFoodsQuery())
}

export async function addFood({ name, location, category, notes, imageUrl, imageSource, user }) {
  const newFoodRef = push(foodsRef)
  const now = serverTimestamp()
  await set(newFoodRef, {
    name: name.trim(),
    nameLower: name.trim().toLowerCase(),
    location: location.trim(),
    category,
    notes: notes?.trim() || '',
    imageUrl: imageUrl || '',
    imageSource: imageSource || 'none',
    status: 'to_eat',
    addedBy: user.uid,
    addedByName: user.displayName || 'A friend',
    addedByPhoto: user.photoURL || '',
    createdAt: now,
    updatedAt: now
  })
  return newFoodRef
}

export async function updateFood(id, patch) {
  const clean = { ...patch, updatedAt: serverTimestamp() }
  if (typeof clean.name === 'string') {
    clean.nameLower = clean.name.trim().toLowerCase()
  }
  await update(ref(db, `foods/${id}`), clean)
}

export async function updateFoodStatus(id, status) {
  await update(ref(db, `foods/${id}`), { status, updatedAt: serverTimestamp() })
}

export async function deleteFood(id) {
  await remove(ref(db, `foods/${id}`))
}
