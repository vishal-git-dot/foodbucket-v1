import { NavLink } from 'react-router-dom'
import { Home, PieChart, Plus, ShieldCheck } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { cn } from '../../utils/cn'

const link =
  'flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-bold transition-colors'

export default function DesktopNav() {
  const { isAdmin } = useAuth()

  return (
    <nav className="hidden items-center gap-1 sm:flex">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          cn(link, isActive ? 'bg-tomato-light text-tomato-dark' : 'text-ink-soft hover:bg-ink/5')
        }
      >
        <Home size={17} strokeWidth={2.3} /> Bucket List
      </NavLink>
      <NavLink
        to="/stats"
        className={({ isActive }) =>
          cn(link, isActive ? 'bg-tomato-light text-tomato-dark' : 'text-ink-soft hover:bg-ink/5')
        }
      >
        <PieChart size={17} strokeWidth={2.3} /> Stats
      </NavLink>
      {isAdmin && (
        <NavLink
          to="/admin"
          className={({ isActive }) =>
            cn(link, isActive ? 'bg-tomato-light text-tomato-dark' : 'text-ink-soft hover:bg-ink/5')
          }
        >
          <ShieldCheck size={17} strokeWidth={2.3} /> Admin
        </NavLink>
      )}
      <NavLink
        to="/add"
        className="ml-1 flex items-center gap-1.5 rounded-full bg-sunset-gradient px-4 py-2 text-sm font-bold text-white shadow-pop transition active:scale-95"
      >
        <Plus size={17} strokeWidth={2.6} /> Add food
      </NavLink>
    </nav>
  )
}
