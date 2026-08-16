import { useEffect, useState } from 'react'
import { UserRoundCheck, Users, UtensilsCrossed } from 'lucide-react'
import AppShell from '../components/layout/AppShell'
import PendingUsersList from '../components/admin/PendingUsersList'
import AllUsersList from '../components/admin/AllUsersList'
import AdminFoodsList from '../components/admin/AdminFoodsList'
import { subscribePendingUsers } from '../firebase/users'
import { cn } from '../utils/cn'

const TABS = [
  { id: 'pending', label: 'Requests', icon: UserRoundCheck },
  { id: 'members', label: 'Members', icon: Users },
  { id: 'foods', label: 'All Foods', icon: UtensilsCrossed }
]

export default function AdminPage() {
  const [tab, setTab] = useState('pending')
  const [pendingCount, setPendingCount] = useState(0)

  useEffect(() => subscribePendingUsers((list) => setPendingCount(list.length)), [])

  return (
    <AppShell>
      <div className="space-y-5">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-ink">Admin Panel</h1>
          <p className="text-sm text-ink-soft">Approve friends and keep the bucket list tidy.</p>
        </div>

        <div className="flex gap-2 rounded-full bg-white p-1.5 shadow-stamp">
          {TABS.map((t) => {
            const Icon = t.icon
            const active = tab === t.id
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  'relative flex flex-1 items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold transition',
                  active ? 'bg-sunset-gradient text-white shadow-stamp' : 'text-ink-soft hover:bg-ink/5'
                )}
              >
                <Icon size={14} />
                {t.label}
                {t.id === 'pending' && pendingCount > 0 && (
                  <span
                    className={cn(
                      'absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 font-mono text-[9px] font-bold',
                      active ? 'bg-white text-tomato-dark' : 'bg-raspberry text-white'
                    )}
                  >
                    {pendingCount}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {tab === 'pending' && <PendingUsersList />}
        {tab === 'members' && <AllUsersList />}
        {tab === 'foods' && <AdminFoodsList />}
      </div>
    </AppShell>
  )
}
