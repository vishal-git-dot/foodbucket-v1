import { NavLink, useNavigate } from 'react-router-dom'
import { Home, PieChart, Plus, ShieldCheck } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { cn } from '../../utils/cn'

const linkBase =
  'flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-bold transition-colors'

export default function BottomNav() {
  const { isAdmin } = useAuth()
  const navigate = useNavigate()

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/5 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md sm:hidden">
      <div className="relative mx-auto flex max-w-lg items-center">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            cn(linkBase, isActive ? 'text-tomato' : 'text-ink-soft')
          }
        >
          <Home size={22} strokeWidth={2.3} />
          Bucket List
        </NavLink>

        <NavLink
          to="/stats"
          className={({ isActive }) =>
            cn(linkBase, isActive ? 'text-tomato' : 'text-ink-soft')
          }
        >
          <PieChart size={22} strokeWidth={2.3} />
          Stats
        </NavLink>

        <div className="flex flex-1 flex-col items-center justify-center">
          <button
            onClick={() => navigate('/add')}
            aria-label="Add a food"
            className="-mt-7 flex h-14 w-14 items-center justify-center rounded-full bg-sunset-gradient text-white shadow-pop ring-4 ring-cream transition active:scale-90"
          >
            <Plus size={26} strokeWidth={2.75} />
          </button>
        </div>

        {isAdmin ? (
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              cn(linkBase, isActive ? 'text-tomato' : 'text-ink-soft')
            }
          >
            <ShieldCheck size={22} strokeWidth={2.3} />
            Admin
          </NavLink>
        ) : (
          <div className="flex-1" />
        )}
      </div>
    </nav>
  )
}
