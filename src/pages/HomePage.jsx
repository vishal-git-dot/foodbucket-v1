import { useMemo, useState } from 'react'
import { useFoods } from '../hooks/useFoods'
import { forceRefreshFoods, updateFoodStatus, deleteFood } from '../firebase/foods'
import { useToast } from '../components/common/ToastContext'
import { useAuth } from '../contexts/AuthContext'
import AppShell from '../components/layout/AppShell'
import StatsBar from '../components/stats/StatsBar'
import SearchBar from '../components/filters/SearchBar'
import FilterBar from '../components/filters/FilterBar'
import FoodGrid from '../components/food/FoodGrid'
import FoodDetailModal from '../components/food/FoodDetailModal'
import EditFoodModal from '../components/food/EditFoodModal'
import ConfirmDialog from '../components/common/ConfirmDialog'
import Spinner from '../components/common/Spinner'
import { FOODS_PAGE_SIZE } from '../utils/constants'

export default function HomePage() {
  const { foods, loading, stats } = useFoods()
  const { showToast } = useToast()
  const { user, isAdmin } = useAuth()

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [category, setCategory] = useState('all')
  const [visibleCount, setVisibleCount] = useState(FOODS_PAGE_SIZE)

  const [selectedFood, setSelectedFood] = useState(null)
  const [editingFood, setEditingFood] = useState(null)
  const [deletingFood, setDeletingFood] = useState(null)

  // Reset pagination the moment filters change. Adjusting this during
  // render (rather than in a useEffect) avoids an extra render pass.
  const [appliedFilters, setAppliedFilters] = useState({ search, status, category })
  if (
    appliedFilters.search !== search ||
    appliedFilters.status !== status ||
    appliedFilters.category !== category
  ) {
    setAppliedFilters({ search, status, category })
    setVisibleCount(FOODS_PAGE_SIZE)
  }

  const filteredFoods = useMemo(() => {
    const q = search.trim().toLowerCase()
    return foods.filter((food) => {
      if (status !== 'all' && food.status !== status) return false
      if (category !== 'all' && food.category !== category) return false
      if (q) {
        const haystack = `${food.nameLower || food.name?.toLowerCase() || ''} ${food.location?.toLowerCase() || ''}`
        if (!haystack.includes(q)) return false
      }
      return true
    })
  }, [foods, search, status, category])

  function handleStatusChange(id, newStatus) {
    updateFoodStatus(id, newStatus).catch(() => showToast('Could not update status', 'error'))
    setSelectedFood((f) => (f && f.id === id ? { ...f, status: newStatus } : f))
  }

  function handleEdit(food) {
    setSelectedFood(null)
    setEditingFood(food)
  }

  function handleDeleteRequest(food) {
    setSelectedFood(null)
    setDeletingFood(food)
  }

  async function confirmDelete() {
    if (!deletingFood) return
    try {
      await deleteFood(deletingFood.id)
      showToast('Removed from the bucket list', 'info')
    } catch {
      showToast('Could not delete — please try again', 'error')
    } finally {
      setDeletingFood(null)
    }
  }

  return (
    <AppShell onRefresh={forceRefreshFoods}>
      <div className="space-y-5">
        <StatsBar stats={stats} />

        <div className="space-y-3">
          <SearchBar value={search} onChange={setSearch} />
          <FilterBar status={status} onStatusChange={setStatus} category={category} onCategoryChange={setCategory} />
        </div>

        {loading && foods.length === 0 ? (
          <Spinner label="Loading your bucket list…" />
        ) : (
          <FoodGrid
            foods={filteredFoods}
            visibleCount={visibleCount}
            hasMore={visibleCount < filteredFoods.length}
            onLoadMore={() => setVisibleCount((c) => c + FOODS_PAGE_SIZE)}
            onOpen={setSelectedFood}
            onStatusChange={handleStatusChange}
            onEdit={handleEdit}
            onDeleteRequest={handleDeleteRequest}
            emptyTitle={foods.length === 0 ? 'The bucket list is empty' : 'No matches'}
            emptyDescription={
              foods.length === 0
                ? 'Tap the + button to add the first dish you all want to try.'
                : 'Try a different search or clear your filters.'
            }
          />
        )}
      </div>

      <FoodDetailModal
        food={selectedFood}
        canEdit={!!selectedFood && (isAdmin || selectedFood.addedBy === user?.uid)}
        onClose={() => setSelectedFood(null)}
        onStatusChange={handleStatusChange}
        onEdit={handleEdit}
        onDeleteRequest={handleDeleteRequest}
      />

      <EditFoodModal food={editingFood} onClose={() => setEditingFood(null)} />

      <ConfirmDialog
        open={!!deletingFood}
        title={`Delete "${deletingFood?.name}"?`}
        description="This can't be undone."
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeletingFood(null)}
      />
    </AppShell>
  )
}
