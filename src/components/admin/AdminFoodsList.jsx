import { useMemo, useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { useFoods } from '../../hooks/useFoods'
import { deleteFood } from '../../firebase/foods'
import { useToast } from '../common/ToastContext'
import SearchBar from '../filters/SearchBar'
import CategoryChip from '../food/CategoryChip'
import StatusStamp from '../food/StatusStamp'
import Avatar from '../common/Avatar'
import IconButton from '../common/IconButton'
import EmptyState from '../common/EmptyState'
import Spinner from '../common/Spinner'
import ConfirmDialog from '../common/ConfirmDialog'
import EditFoodModal from '../food/EditFoodModal'
import { formatRelativeDate } from '../../utils/formatDate'
import { UtensilsCrossed } from 'lucide-react'

export default function AdminFoodsList() {
  const { foods, loading } = useFoods()
  const { showToast } = useToast()
  const [search, setSearch] = useState('')
  const [editingFood, setEditingFood] = useState(null)
  const [deletingFood, setDeletingFood] = useState(null)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return foods
    return foods.filter((f) =>
      `${f.name} ${f.location} ${f.addedByName}`.toLowerCase().includes(q)
    )
  }, [foods, search])

  async function confirmDelete() {
    if (!deletingFood) return
    try {
      await deleteFood(deletingFood.id)
      showToast('Food removed', 'info')
    } catch {
      showToast('Could not delete', 'error')
    } finally {
      setDeletingFood(null)
    }
  }

  if (loading && foods.length === 0) return <Spinner label="Loading every food…" />

  return (
    <div className="space-y-3">
      <SearchBar value={search} onChange={setSearch} placeholder="Search all foods…" />

      {filtered.length === 0 ? (
        <EmptyState icon={UtensilsCrossed} title="No foods found" description="Try a different search." />
      ) : (
        <div className="space-y-2.5">
          {filtered.map((food) => (
            <div key={food.id} className="flex items-center gap-3 rounded-card bg-white p-3 shadow-stamp">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-chip bg-sunset-gradient-soft">
                {food.imageUrl && (
                  <img src={food.imageUrl} alt={food.name} loading="lazy" className="h-full w-full object-cover" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-sm font-bold text-ink">{food.name}</p>
                <p className="truncate text-xs text-ink-soft">{food.location}</p>
                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                  <CategoryChip category={food.category} />
                  <StatusStamp status={food.status} />
                </div>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <Avatar name={food.addedByName} photoURL={food.addedByPhoto} size={16} />
                  <span className="font-mono text-[10px] uppercase tracking-wide text-ink-soft">
                    {food.addedByName} · {formatRelativeDate(food.createdAt)}
                  </span>
                </div>
              </div>
              <div className="flex shrink-0 flex-col gap-1.5">
                <IconButton icon={Pencil} label="Edit" onClick={() => setEditingFood(food)} />
                <IconButton icon={Trash2} label="Delete" variant="danger" onClick={() => setDeletingFood(food)} />
              </div>
            </div>
          ))}
        </div>
      )}

      <EditFoodModal food={editingFood} onClose={() => setEditingFood(null)} />
      <ConfirmDialog
        open={!!deletingFood}
        title={`Delete "${deletingFood?.name}"?`}
        description="This can't be undone."
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeletingFood(null)}
      />
    </div>
  )
}
