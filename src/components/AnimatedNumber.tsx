import { animate } from 'framer-motion'
import { useEffect, useState } from 'react'

export function AnimatedNumber({
  from,
  to,
  duration = 1.2,
  delay = 0,
}: {
  from: number
  to: number
  duration?: number
  delay?: number
}) {
  const [v, setV] = useState(from)
  useEffect(() => {
    const c = animate(from, to, { duration, delay, ease: 'easeOut', onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [from, to, duration, delay])
  return <>{v.toLocaleString('pt-BR')}</>
}
