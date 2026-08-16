import { Search, X } from 'lucide-react'

export default function SearchBar({ value, onChange, placeholder = 'Search foods or places…' }) {
  return (
    <div className="relative">
      <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-full border-2 border-transparent bg-white py-3 pl-11 pr-10 text-sm text-ink shadow-stamp outline-none transition focus:border-tomato/40"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-ink/10 text-ink-soft transition hover:bg-ink/20 active:scale-90"
        >
          <X size={13} />
        </button>
      )}
    </div>
  )
}
