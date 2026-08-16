import { cn } from '../../utils/cn'

const VARIANTS = {
  default: 'bg-ink/5 text-ink-soft hover:bg-ink/10',
  danger: 'bg-raspberry-light text-raspberry-dark hover:bg-raspberry hover:text-white',
  primary: 'bg-tomato-light text-tomato-dark hover:bg-tomato hover:text-white'
}

export default function IconButton({
  icon: Icon,
  label,
  onClick,
  size = 34,
  iconSize = 16,
  variant = 'default',
  className = '',
  type = 'button'
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        'flex items-center justify-center rounded-full transition active:scale-90',
        VARIANTS[variant],
        className
      )}
      style={{ width: size, height: size }}
    >
      <Icon size={iconSize} strokeWidth={2.4} />
    </button>
  )
}
