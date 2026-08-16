import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth'
import { auth, googleProvider } from '../firebase/config'
import { ensureUserProfile, subscribeToOwnProfile, ROLES } from '../firebase/users'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [profileLoading, setProfileLoading] = useState(true)
  const [authError, setAuthError] = useState(null)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setAuthError(null)
      setUser(firebaseUser)
      setAuthLoading(false)

      if (!firebaseUser) {
        setProfile(null)
        setProfileLoading(false)
        return
      }

      setProfileLoading(true)
      try {
        await ensureUserProfile(firebaseUser)
      } catch (err) {
        console.error('[FoodBucket] Failed to create/load profile:', err)
        setAuthError('Something went wrong setting up your account. Please try again.')
      }
    })
    return unsub
  }, [])

  // Live subscription so a pending user sees the "you're in!" transition
  // the moment an admin approves them, with no reload needed.
  useEffect(() => {
    if (!user) return
    const unsub = subscribeToOwnProfile(user.uid, (data) => {
      setProfile(data)
      setProfileLoading(false)
    })
    return unsub
  }, [user])

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null)
    try {
      await signInWithPopup(auth, googleProvider)
    } catch (err) {
      if (err?.code !== 'auth/popup-closed-by-user') {
        console.error('[FoodBucket] Sign-in failed:', err)
        setAuthError('Sign-in didn\u2019t go through. Please try again.')
      }
    }
  }, [])

  const signOutUser = useCallback(async () => {
    await signOut(auth)
  }, [])

  const value = {
    user,
    profile,
    loading: authLoading || (!!user && profileLoading),
    authError,
    signInWithGoogle,
    signOutUser,
    isApproved: profile?.role === ROLES.USER || profile?.role === ROLES.ADMIN,
    isAdmin: profile?.role === ROLES.ADMIN,
    isPending: profile?.role === ROLES.PENDING,
    isRejected: profile?.role === ROLES.REJECTED
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
