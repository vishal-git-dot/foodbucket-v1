import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import AppShell from '../components/layout/AppShell'
import AddFoodForm from '../components/food/AddFoodForm'

export default function AddFoodPage() {
  const navigate = useNavigate()

  return (
    <AppShell>
      <div className="mx-auto max-w-lg">
        <button
          onClick={() => navigate(-1)}
          className="mb-4 flex items-center gap-1.5 text-sm font-bold text-ink-soft transition hover:text-ink"
        >
          <ArrowLeft size={16} /> Back
        </button>
        <h1 className="mb-1 font-display text-2xl font-extrabold text-ink">Add a food</h1>
        <p className="mb-5 text-sm text-ink-soft">
          We’ll try to find a photo automatically once you type a name.
        </p>
        <AddFoodForm onCancel={() => navigate(-1)} onSuccess={() => navigate('/')} />
      </div>
    </AppShell>
  )
}
