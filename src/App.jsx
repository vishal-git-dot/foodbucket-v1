import { Suspense, lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from './contexts/AuthContext'
import LoginPage from './pages/LoginPage'
import PendingApprovalPage from './pages/PendingApprovalPage'
import HomePage from './pages/HomePage'

// Code-split the less-visited screens so the first load (the bucket list
// itself) stays small on slow connections.
const AddFoodPage = lazy(() => import('./pages/AddFoodPage'))
const StatsPage = lazy(() => import('./pages/StatsPage'))
const AdminPage = lazy(() => import('./pages/AdminPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function SplashScreen() {
  return (
    <div className="flex h-dvh flex-col items-center justify-center gap-3 bg-cream">
      <motion.span
        className="text-5xl"
        animate={{ rotate: [0, -8, 8, 0] }}
        transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
      >
        🍅
      </motion.span>
      <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">Setting the table…</p>
    </div>
  )
}

export default function App() {
  const { user, loading, isApproved, isAdmin, isPending, isRejected } = useAuth()

  if (loading) return <SplashScreen />
  if (!user) return <LoginPage />
  if (isPending || isRejected) return <PendingApprovalPage />
  if (!isApproved) return <SplashScreen />

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/add"
        element={
          <Suspense fallback={<SplashScreen />}>
            <AddFoodPage />
          </Suspense>
        }
      />
      <Route
        path="/stats"
        element={
          <Suspense fallback={<SplashScreen />}>
            <StatsPage />
          </Suspense>
        }
      />
      <Route
        path="/admin"
        element={
          isAdmin ? (
            <Suspense fallback={<SplashScreen />}>
              <AdminPage />
            </Suspense>
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route
        path="*"
        element={
          <Suspense fallback={<SplashScreen />}>
            <NotFoundPage />
          </Suspense>
        }
      />
    </Routes>
  )
}
