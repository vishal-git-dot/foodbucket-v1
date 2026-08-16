import { UtensilsCrossed } from 'lucide-react'

/** A gently spinning fork-and-knife — used for loading states. */
export default function Spinner({ size = 28, label = 'Loading…', className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-2 py-10 ${className}`}>
      <UtensilsCrossed
        size={size}
        className="animate-spin text-tomato"
        style={{ animationDuration: '1.4s' }}
      />
      {label && <p className="font-mono text-xs uppercase tracking-wide text-ink-soft">{label}</p>}
    </div>
  )
}
