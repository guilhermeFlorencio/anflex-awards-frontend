export function TimerRing({ endsAt, total, now }: { endsAt: number; total: number; now: number }) {
  const left = Math.max(0, endsAt - now)
  const frac = total > 0 ? left / total : 0
  const secs = Math.ceil(left / 1000)
  const r = 44
  const c = 2 * Math.PI * r
  const urgent = left <= 5000
  return (
    <div className={`timer-ring ${urgent ? 'urgent' : ''}`}>
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={r} className="timer-bg" />
        <circle
          cx="50"
          cy="50"
          r={r}
          className="timer-fg"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - frac)}
          transform="rotate(-90 50 50)"
        />
      </svg>
      <span>{secs}</span>
    </div>
  )
}

export function TimerBar({ endsAt, total, now }: { endsAt: number; total: number; now: number }) {
  const left = Math.max(0, endsAt - now)
  const frac = total > 0 ? left / total : 0
  return (
    <div className={`timer-bar ${left <= 5000 ? 'urgent' : ''}`}>
      <div style={{ width: `${frac * 100}%` }} />
    </div>
  )
}
