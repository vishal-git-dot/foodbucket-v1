import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getDatabase } from 'firebase/database'

// ---------------------------------------------------------------------------
// Firebase config — pulled from environment variables.
// Copy .env.example to .env and fill these in from:
//   Firebase Console -> Project settings -> General -> Your apps
// The databaseURL comes from Build -> Realtime Database, once you've
// created a database instance there (shown at the top of that page).
// ---------------------------------------------------------------------------
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'YOUR_FIREBASE_API_KEY',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'YOUR_PROJECT_ID.firebaseapp.com',
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL || 'https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'YOUR_PROJECT_ID',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'YOUR_PROJECT_ID.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || 'YOUR_MESSAGING_SENDER_ID',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || 'YOUR_FIREBASE_APP_ID',
  ...(import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
    ? { measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID }
    : {})
}

const isPlaceholderConfig = firebaseConfig.apiKey === 'YOUR_FIREBASE_API_KEY'

if (isPlaceholderConfig && import.meta.env.DEV) {
  // eslint-disable-next-line no-console
  console.warn(
    '[FoodBucket] Firebase is still using placeholder keys. ' +
      'Copy .env.example to .env and fill in your Firebase project config.'
  )
}

export const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()
// Always show the account chooser instead of silently reusing the last
// Google account — friends often share a laptop.
googleProvider.setCustomParameters({ prompt: 'select_account' })

// Firebase Realtime Database. Note: unlike Firestore, the web SDK doesn't
// persist a disk-backed offline cache between browser sessions — it keeps
// synced data in memory while the tab is open (and queues writes made
// while offline until reconnect), but a fresh page load while offline
// starts empty. See README.md for what this means in practice.
export const db = getDatabase(app)
export const isFirebaseConfigured = !isPlaceholderConfig
