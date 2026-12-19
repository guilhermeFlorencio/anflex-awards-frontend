import { motion } from 'framer-motion'

export function FinalWarning({ compact = false }: { compact?: boolean }) {
  return (
    <motion.div
      className={`final-warning ${compact ? 'compact' : ''}`}
      initial={{ scale: 0.4, opacity: 0, rotate: -6 }}
      animate={{ scale: [0.4, 1.15, 1], opacity: 1, rotate: [-6, 3, 0] }}
      transition={{ duration: 0.9 }}
    >
      <div className="fw-small">Última pergunta:</div>
      <motion.div className="fw-big" animate={{ scale: [1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 0.9 }}>
        vale o DOBRO!
      </motion.div>
    </motion.div>
  )
}
