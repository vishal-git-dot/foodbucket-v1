import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="flex h-dvh flex-col items-center justify-center gap-3 bg-cream px-6 text-center">
      <span className="text-5xl">🍽️</span>
      <h1 className="font-display text-2xl font-extrabold text-ink">Nothing on this plate</h1>
      <p className="text-sm text-ink-soft">That page doesn’t exist.</p>
      <Link
        to="/"
        className="mt-3 flex items-center gap-2 rounded-full bg-sunset-gradient px-5 py-2.5 text-sm font-bold text-white shadow-pop active:scale-95"
      >
        <Home size={16} /> Back to the bucket list
      </Link>
    </div>
  )
}
