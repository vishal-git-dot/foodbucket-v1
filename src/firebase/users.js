import {
  ref,
  get,
  set,
  update,
  remove,
  onValue,
  query,
  orderByChild,
  equalTo,
  runTransaction,
  serverTimestamp
} from 'firebase/database'
import { db } from './config'

export const ROLES = {
  PENDING: 'pending',
  USER: 'user',
  ADMIN: 'admin',
  REJECTED: 'rejected'
}

const usersRef = ref(db, 'users')
const metaRef = ref(db, 'system/meta')

/**
 * Called right after a successful Google sign-in.
 *
 * - If the user's node already exists, this is a no-op (their role/status
 *   is left exactly as an admin last set it).
 * - If this is the very first person to ever sign in to this Firebase
 *   project, they become an admin automatically (no Cloud Function, no
 *   manual console step needed).
 * - Everyone else lands in "pending" until an admin approves them.
 *
 * Realtime Database transactions only operate on a single location (unlike
 * Firestore's multi-document transactions), so the "claim the first-admin
 * slot" step and the "write my profile" step are two separate calls rather
 * than one atomic unit. The claim itself (the `runTransaction` below) is
 * still safe under concurrent sign-ins — only one caller can ever flip
 * system/meta from empty to set. The tiny window between that and writing
 * the profile is a deliberate, low-stakes trade-off for a private
 * friend-group app; see README.md for the manual fallback if it's ever hit.
 */
export async function ensureUserProfile(firebaseUser) {
  const userRef = ref(db, `users/${firebaseUser.uid}`)

  const existing = await get(userRef)
  if (existing.exists()) return existing.val()

  const result = await runTransaction(metaRef, (current) => {
    if (current === null) {
      return { adminExists: true, createdAt: Date.now() }
    }
    return undefined // abort — someone already claimed it, leave it untouched
  })
  const isFirstUserEver = result.committed

  const profile = {
    uid: firebaseUser.uid,
    name: firebaseUser.displayName || 'Unnamed Friend',
    email: firebaseUser.email || '',
    photoURL: firebaseUser.photoURL || '',
    role: isFirstUserEver ? ROLES.ADMIN : ROLES.PENDING,
    createdAt: serverTimestamp()
  }
  await set(userRef, profile)
  return profile
}

export async function getUserProfile(uid) {
  const snap = await get(ref(db, `users/${uid}`))
  return snap.exists() ? snap.val() : null
}

/** Live subscription to the signed-in user's own profile (role/status). */
export function subscribeToOwnProfile(uid, callback) {
  return onValue(ref(db, `users/${uid}`), (snap) => {
    callback(snap.exists() ? snap.val() : null)
  })
}

/** Admin: live list of everyone waiting on approval. */
export function subscribePendingUsers(callback) {
  const q = query(usersRef, orderByChild('role'), equalTo(ROLES.PENDING))
  return onValue(q, (snap) => {
    const list = []
    snap.forEach((child) => {
      list.push({ id: child.key, ...child.val() })
    })
    // RTDB can only order a query by one field at a time, so we sort by
    // request time client-side (the list is small for a 5-person group).
    list.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0))
    callback(list)
  })
}

/** Admin: live list of every member (for the Members tab). */
export function subscribeAllUsers(callback) {
  const q = query(usersRef, orderByChild('createdAt'))
  return onValue(q, (snap) => {
    const list = []
    snap.forEach((child) => {
      list.push({ id: child.key, ...child.val() })
    })
    callback(list)
  })
}

export async function approveUser(uid) {
  await update(ref(db, `users/${uid}`), { role: ROLES.USER })
}

export async function rejectUser(uid) {
  await update(ref(db, `users/${uid}`), { role: ROLES.REJECTED })
}

export async function setUserRole(uid, role) {
  await update(ref(db, `users/${uid}`), { role })
}

export async function removeUser(uid) {
  await remove(ref(db, `users/${uid}`))
}
