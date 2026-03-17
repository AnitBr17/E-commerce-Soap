import { Star } from 'lucide-react'

export function RatingStars({ value = 0 }) {
  const v = Math.max(0, Math.min(5, Number(value || 0)))
  const full = Math.floor(v)
  const half = v - full >= 0.5
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < full || (i === full && half)
        return (
          <Star
            key={i}
            className={`h-4 w-4 ${filled ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
          />
        )
      })}
    </div>
  )
}

