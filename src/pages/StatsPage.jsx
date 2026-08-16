import { useMemo } from 'react'
import { Trophy, ListTodo } from 'lucide-react'
import { useFoods } from '../hooks/useFoods'
import AppShell from '../components/layout/AppShell'
import StatCard from '../components/stats/StatCard'
import Avatar from '../components/common/Avatar'
import Spinner from '../components/common/Spinner'
import EmptyState from '../components/common/EmptyState'
import { CATEGORIES } from '../utils/constants'
import { Utensils, CheckCircle2, Star } from 'lucide-react'
import { toDate } from '../utils/formatDate'

export default function StatsPage() {
  const { foods, loading, stats } = useFoods()

  const byCategory = useMemo(() => {
    const counts = {}
    for (const f of foods) counts[f.category] = (counts[f.category] || 0) + 1
    return Object.entries(counts)
      .map(([category, count]) => ({ category, count, meta: CATEGORIES[category] }))
      .sort((a, b) => b.count - a.count)
  }, [foods])

  const mostWanted = useMemo(() => {
    return foods
      .filter((f) => f.status === 'to_eat')
      .sort((a, b) => (toDate(a.createdAt)?.getTime() || 0) - (toDate(b.createdAt)?.getTime() || 0))
      .slice(0, 6)
  }, [foods])

  const topContributors = useMemo(() => {
    const map = new Map()
    for (const f of foods) {
      const key = f.addedBy
      if (!key) continue
      const entry = map.get(key) || { name: f.addedByName, photo: f.addedByPhoto, count: 0 }
      entry.count += 1
      map.set(key, entry)
    }
    return [...map.values()].sort((a, b) => b.count - a.count).slice(0, 5)
  }, [foods])

  const maxCategoryCount = byCategory[0]?.count || 1

  if (loading && foods.length === 0) {
    return (
      <AppShell>
        <Spinner label="Crunching the numbers…" />
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="space-y-7">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-ink">Stats</h1>
          <p className="text-sm text-ink-soft">How your group’s bucket list is shaping up.</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatCard label="Foods saved" value={stats.total} icon={Utensils} accent="tomato" highlight />
          <StatCard label="To eat" value={stats.toEat} icon={ListTodo} accent="tomato" />
          <StatCard label="Eaten" value={stats.eaten} icon={CheckCircle2} accent="basil" />
          <StatCard label="Favorites" value={stats.favorite} icon={Star} accent="raspberry" />
        </div>

        <section>
          <SectionHeader icon={ListTodo} title="Most wanted" subtitle="Been on the list the longest" />
          {mostWanted.length === 0 ? (
            <EmptyState icon={ListTodo} title="Nothing pending" description="Everything on the list has been eaten or favorited!" />
          ) : (
            <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
              {mostWanted.map((food) => (
                <div key={food.id} className="w-40 shrink-0 rounded-card bg-white p-3 shadow-stamp">
                  <div className="mb-2 aspect-square w-full overflow-hidden rounded-chip bg-sunset-gradient-soft">
                    {food.imageUrl && (
                      <img src={food.imageUrl} alt={food.name} loading="lazy" className="h-full w-full object-cover" />
                    )}
                  </div>
                  <p className="line-clamp-1 font-display text-sm font-bold text-ink">{food.name}</p>
                  <p className="line-clamp-1 text-xs text-ink-soft">{food.location}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        <section>
          <SectionHeader title="By category" />
          <div className="space-y-2 rounded-card bg-white p-4 shadow-stamp">
            {byCategory.length === 0 && <p className="text-sm text-ink-soft">No foods yet.</p>}
            {byCategory.map(({ category, count, meta }) => {
              const Icon = meta?.icon
              return (
                <div key={category} className="flex items-center gap-3">
                  <div className="flex w-28 shrink-0 items-center gap-1.5 text-xs font-bold text-ink-soft">
                    {Icon && <Icon size={13} />}
                    <span className="truncate">{meta?.label || category}</span>
                  </div>
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-ink/5">
                    <div
                      className="h-full rounded-full bg-sunset-gradient"
                      style={{ width: `${Math.max((count / maxCategoryCount) * 100, 6)}%` }}
                    />
                  </div>
                  <span className="w-6 shrink-0 text-right font-mono text-xs font-bold text-ink">{count}</span>
                </div>
              )
            })}
          </div>
        </section>

        <section>
          <SectionHeader icon={Trophy} title="Top contributors" />
          <div className="space-y-2 rounded-card bg-white p-4 shadow-stamp">
            {topContributors.length === 0 && <p className="text-sm text-ink-soft">No foods yet.</p>}
            {topContributors.map((c, i) => (
              <div key={c.name + i} className="flex items-center gap-3">
                <span className="w-5 font-mono text-xs font-bold text-ink-soft">#{i + 1}</span>
                <Avatar name={c.name} photoURL={c.photo} size={28} />
                <span className="flex-1 truncate text-sm font-bold text-ink">{c.name}</span>
                <span className="font-mono text-xs font-bold text-tomato-dark">{c.count}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  )
}

function SectionHeader({ icon: Icon, title, subtitle }) {
  return (
    <div className="mb-2.5 flex items-baseline gap-2">
      <h2 className="flex items-center gap-1.5 font-display text-lg font-bold text-ink">
        {Icon && <Icon size={17} className="text-tomato" />}
        {title}
      </h2>
      {subtitle && <span className="text-xs text-ink-soft">— {subtitle}</span>}
    </div>
  )
}
