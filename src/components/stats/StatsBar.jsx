import { Utensils, ListTodo, CheckCircle2, Star } from 'lucide-react'
import StatCard from './StatCard'

export default function StatsBar({ stats }) {
  return (
    <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
      <StatCard label="Foods saved" value={stats.total} icon={Utensils} accent="tomato" highlight />
      <StatCard label="To eat" value={stats.toEat} icon={ListTodo} accent="tomato" />
      <StatCard label="Eaten" value={stats.eaten} icon={CheckCircle2} accent="basil" />
      <StatCard label="Favorites" value={stats.favorite} icon={Star} accent="raspberry" />
    </div>
  )
}
