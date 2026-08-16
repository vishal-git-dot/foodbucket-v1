import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ImageOff, Loader2, RefreshCcw, Sparkles, X } from 'lucide-react'
import { CATEGORY_OPTIONS, CATEGORIES } from '../../utils/constants'
import { fetchFoodImageCandidates } from '../../services/foodImageService'
import { addFood, updateFood } from '../../firebase/foods'
import { useAuth } from '../../contexts/AuthContext'
import { useToast } from '../common/ToastContext'
import { useDebounce } from '../../hooks/useDebounce'
import { cn } from '../../utils/cn'
import StatusSwitcher from './StatusSwitcher'

const emptyState = { name: '', location: '', category: 'other', notes: '', status: 'to_eat' }

export default function AddFoodForm({ initialFood, onCancel, onSuccess }) {
  const isEditing = !!initialFood
  const { user } = useAuth()
  const { showToast } = useToast()

  const [form, setForm] = useState(() =>
    isEditing
      ? {
          name: initialFood.name,
          location: initialFood.location,
          category: initialFood.category,
          notes: initialFood.notes || '',
          status: initialFood.status
        }
      : emptyState
  )
  const [imageUrl, setImageUrl] = useState(initialFood?.imageUrl || '')
  const [imageSource, setImageSource] = useState(initialFood?.imageSource || 'none')
  const [imageStatus, setImageStatus] = useState('idle') // idle | loading | done | error
  const [candidates, setCandidates] = useState([])
  const [candidateIndex, setCandidateIndex] = useState(0)
  const [manualOverride, setManualOverride] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errors, setErrors] = useState({})

  const didMount = useRef(false)
  const debouncedName = useDebounce(form.name, 700)

  async function runSearch(name) {
    if (!name || name.trim().length < 2) return
    setImageStatus('loading')
    const results = await fetchFoodImageCandidates(name)
    setCandidates(results)
    setCandidateIndex(0)
    if (results.length) {
      setImageUrl(results[0].url)
      setImageSource(results[0].source)
      setImageStatus('done')
    } else {
      setImageStatus('error')
    }
  }

  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true
      return
    }
    if (manualOverride) return
    if (debouncedName.trim().length < 2) return
    runSearch(debouncedName)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedName])

  function cycleImage() {
    if (candidates.length < 2) {
      runSearch(form.name)
      return
    }
    const next = (candidateIndex + 1) % candidates.length
    setCandidateIndex(next)
    setImageUrl(candidates[next].url)
    setImageSource(candidates[next].source)
  }

  function removeImage() {
    setManualOverride(true)
    setImageUrl('')
    setImageSource('none')
    setImageStatus('idle')
    setCandidates([])
  }

  function retryFetch() {
    setManualOverride(false)
    runSearch(form.name)
  }

  function validate() {
    const next = {}
    if (!form.name.trim()) next.name = 'Give this dish a name.'
    if (!form.location.trim()) next.location = 'Where can you get it?'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validate() || submitting) return
    setSubmitting(true)
    try {
      if (isEditing) {
        await updateFood(initialFood.id, {
          name: form.name,
          location: form.location,
          category: form.category,
          notes: form.notes,
          status: form.status,
          imageUrl,
          imageSource
        })
        showToast('Changes saved!', 'success')
      } else {
        await addFood({
          name: form.name,
          location: form.location,
          category: form.category,
          notes: form.notes,
          imageUrl,
          imageSource,
          user
        })
        showToast('Added to the bucket list! 🎉', 'success')
      }
      onSuccess?.()
    } catch (err) {
      console.error('[FoodBucket] Save failed:', err)
      showToast('Could not save — please try again.', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const categoryMeta = CATEGORIES[form.category]
  const CategoryIcon = categoryMeta?.icon || ImageOff

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Image preview */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-card bg-sunset-gradient-soft">
        {imageStatus === 'loading' && (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2">
            <Loader2 size={28} className="animate-spin text-tomato-dark" />
            <p className="font-mono text-[11px] uppercase tracking-wide text-tomato-dark/70">
              Finding a photo…
            </p>
          </div>
        )}
        {imageStatus !== 'loading' && imageUrl && (
          <img src={imageUrl} alt={form.name} className="h-full w-full object-cover" />
        )}
        {imageStatus !== 'loading' && !imageUrl && (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2">
            <CategoryIcon size={36} strokeWidth={1.6} className="text-tomato-dark/40" />
            <p className="font-mono text-[11px] uppercase tracking-wide text-tomato-dark/50">
              No photo yet
            </p>
          </div>
        )}

        {imageStatus !== 'loading' && (
          <div className="absolute bottom-2.5 right-2.5 flex gap-1.5">
            <button
              type="button"
              onClick={cycleImage}
              className="flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-ink shadow-stamp transition active:scale-95"
            >
              <RefreshCcw size={13} /> {imageUrl ? 'Try another' : 'Find photo'}
            </button>
            {imageUrl && (
              <button
                type="button"
                onClick={removeImage}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-ink shadow-stamp transition active:scale-95"
                aria-label="Remove photo"
              >
                <X size={14} />
              </button>
            )}
          </div>
        )}

        {imageStatus === 'done' && imageSource !== 'none' && (
          <span className="absolute left-2.5 top-2.5 flex items-center gap-1 rounded-full bg-ink/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-white backdrop-blur">
            <Sparkles size={10} /> {imageSource === 'themealdb' ? 'TheMealDB' : 'Pixabay'}
          </span>
        )}
      </div>
      {imageStatus === 'error' && (
        <button
          type="button"
          onClick={retryFetch}
          className="-mt-3 flex items-center gap-1 text-xs font-bold text-tomato-dark"
        >
          <RefreshCcw size={12} /> Couldn’t find a photo automatically — retry
        </button>
      )}

      {/* Name */}
      <Field label="What's the dish?" error={errors.name}>
        <input
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          placeholder="e.g. Butter chicken"
          className={inputClass(errors.name)}
          maxLength={80}
        />
      </Field>

      {/* Location */}
      <Field label="Restaurant or location" error={errors.location}>
        <input
          value={form.location}
          onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
          placeholder="e.g. Curry House, Downtown"
          className={inputClass(errors.location)}
          maxLength={100}
        />
      </Field>

      {/* Category */}
      <Field label="Category">
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {CATEGORY_OPTIONS.map((opt) => {
            const Icon = opt.icon
            const active = form.category === opt.value
            return (
              <button
                type="button"
                key={opt.value}
                onClick={() => setForm((f) => ({ ...f, category: opt.value }))}
                className={cn(
                  'flex shrink-0 items-center gap-1.5 rounded-full border-2 px-3 py-2 text-xs font-bold transition active:scale-95',
                  active
                    ? 'border-tomato bg-tomato-light text-tomato-dark'
                    : 'border-transparent bg-white text-ink-soft hover:bg-ink/5'
                )}
              >
                <Icon size={14} /> {opt.label}
              </button>
            )
          })}
        </div>
      </Field>

      {/* Status (edit mode only — new items always start as "To Eat") */}
      {isEditing && (
        <Field label="Status">
          <StatusSwitcher status={form.status} onChange={(s) => setForm((f) => ({ ...f, status: s }))} size="md" />
        </Field>
      )}

      {/* Notes */}
      <Field label="Notes (optional)">
        <textarea
          value={form.notes}
          onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
          placeholder="What's the story? Who recommended it? What should you order?"
          rows={3}
          maxLength={280}
          className="w-full resize-none rounded-chip border-2 border-transparent bg-white p-3 text-sm text-ink outline-none transition focus:border-tomato/40"
        />
      </Field>

      <div className="flex gap-3 pt-1">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-full border-2 border-ink/10 py-3 text-sm font-bold text-ink-soft transition hover:bg-ink/5 active:scale-95"
          >
            Cancel
          </button>
        )}
        <motion.button
          type="submit"
          disabled={submitting}
          whileTap={{ scale: 0.97 }}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-sunset-gradient py-3 text-sm font-bold text-white shadow-pop transition disabled:opacity-60"
        >
          {submitting && <Loader2 size={16} className="animate-spin" />}
          {isEditing ? 'Save changes' : 'Add to bucket list'}
        </motion.button>
      </div>
    </form>
  )
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-widest text-ink-soft">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-xs font-semibold text-raspberry-dark">{error}</p>}
    </div>
  )
}

function inputClass(error) {
  return cn(
    'w-full rounded-chip border-2 bg-white p-3 text-sm text-ink outline-none transition focus:border-tomato/40',
    error ? 'border-raspberry/50' : 'border-transparent'
  )
}
