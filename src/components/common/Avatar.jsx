const PALETTE = ['#FF5A3C', '#FFB627', '#2D6A4F', '#E8437A']

function hashToIndex(str, mod) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0
  return h % mod
}

export default function Avatar({ name = '?', photoURL, size = 32, className = '' }) {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()

  if (photoURL) {
    return (
      <img
        src={photoURL}
        alt={name}
        width={size}
        height={size}
        loading="lazy"
        referrerPolicy="no-referrer"
        className={`rounded-full object-cover ring-2 ring-white ${className}`}
        style={{ width: size, height: size }}
      />
    )
  }

  const bg = PALETTE[hashToIndex(name || '?', PALETTE.length)]
  return (
    <div
      className={`flex items-center justify-center rounded-full font-display font-bold text-white ring-2 ring-white ${className}`}
      style={{ width: size, height: size, backgroundColor: bg, fontSize: size * 0.4 }}
    >
      {initials || '?'}
    </div>
  )
}
