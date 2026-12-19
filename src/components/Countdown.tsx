import { AnimatePresence, motion } from 'framer-motion'

export function Countdown({ endsAt, now }: { endsAt: number; now: number }) {
  const n = Math.max(1, Math.ceil((endsAt - now) / 1000))
  return (
    <div className="countdown">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={n}
          initial={{ scale: 2.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.3, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        >
          {n}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}
